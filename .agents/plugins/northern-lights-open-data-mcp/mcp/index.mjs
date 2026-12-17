import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');

const SERVER_INFO = { name: 'northern-lights-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_northern_lights_open_data',
    description: 'Syncs Northern Lights JV DA (Brreg), Ljøsøyvegen 97 Øygarden site/cadastre/DTM+DOM elevation (Kartverket), and CO2-lagringsforskriften (Lovdata Open Data) into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {}, required: [] },
  },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const lastModified = res.headers.get('last-modified') || undefined;
  return { data: await res.json(), lastModified, url };
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const lastModified = res.headers.get('last-modified') || undefined;
  return { text: await res.text(), lastModified, url };
}

function yamlEscape(s) {
  return JSON.stringify(String(s ?? ''));
}

async function syncEntityAndSite() {
  const now = new Date().toISOString();
  const staleAfter = new Date(Date.now() + 90 * 86400 * 1000).toISOString();

  const parentUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/926655779';
  const subRongUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/935493161';
  const subStavUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/926692283';
  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen+97&kommunenummer=4626';

  const [parentRes, subRongRes, subStavRes, addrRes] = await Promise.all([
    fetchJson(parentUrl),
    fetchJson(subRongUrl),
    fetchJson(subStavUrl),
    fetchJson(addrUrl),
  ]);

  const parent = parentRes.data;
  const subRong = subRongRes.data;
  const subStav = subStavRes.data;
  const addr = addrRes.data?.adresser?.[0];
  if (!addr) throw new Error('Kartverket Adresse API returned 0 matches for Ljøsøyvegen 97');

  const lat = Number(addr.representasjonspunkt.lat);
  const lon = Number(addr.representasjonspunkt.lon);

  // WFS Matrikkelen Bygningspunkt around the terminal site
  const minLon = (lon - 0.004).toFixed(4);
  const minLat = (lat - 0.003).toFixed(4);
  const maxLon = (lon + 0.004).toFixed(4);
  const maxLat = (lat + 0.003).toFixed(4);
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=${minLon},${minLat},${maxLon},${maxLat},CRS:84&count=30`;
  const wfsRes = await fetchText(wfsUrl);

  const buildings = [];
  const memberRegex = /<app:Bygning\b[\s\S]*?<\/app:Bygning>/g;
  for (const m of wfsRes.text.matchAll(memberRegex)) {
    const block = m[0];
    const bnr = block.match(/<app:bygningsnummer>([^<]+)<\/app:bygningsnummer>/)?.[1];
    const btype = block.match(/<app:bygningstype>([^<]+)<\/app:bygningstype>/)?.[1];
    const status = block.match(/<app:bygningsstatus>([^<]+)<\/app:bygningsstatus>/)?.[1];
    const kultur = block.match(/<app:harKulturminne>([^<]+)<\/app:harKulturminne>/)?.[1];
    const pos = block.match(/<gml:pos>([^<]+)<\/gml:pos>/)?.[1]?.trim().split(/\s+/);
    if (bnr && pos && pos.length >= 2) {
      const bLat = Number(pos[0]);
      const bLon = Number(pos[1]);
      const distDeg = Math.hypot(bLat - lat, bLon - lon);
      buildings.push({ bnr, btype: btype || 'ukjent', status: status || 'ukjent', kultur: kultur || 'false', lat: bLat, lon: bLon, distDeg });
    }
  }
  buildings.sort((a, b) => a.distDeg - b.distDeg);
  const samplePt = buildings[0] || { lat, lon, bnr: 'adresse-punkt' };

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=${samplePt.lat}&ost=${samplePt.lon}&koordsys=4258`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${samplePt.lat}&ost=${samplePt.lon}&koordsys=4258`;
  const [dtmRes, domRes] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);

  const dtmPt = dtmRes.data?.punkter?.[0];
  const domPt = domRes.data?.punkter?.[0];
  if (!dtmPt || !domPt) throw new Error('Kartverket Høydedata returned empty punkter');
  if (dtmPt.datakilde === domPt.datakilde && dtmPt.z === domPt.z) {
    throw new Error('DTM and DOM returned identical datakilde and z; verify /datakilder/{layer}/punkt');
  }

  const dtmZ = Number(dtmPt.z);
  const domZ = Number(domPt.z);
  const roofHeight = Math.max(0, domZ - dtmZ);

  const lines = [
    '---',
    'type: Reference',
    `title: ${yamlEscape('Northern Lights JV DA og mottaksanlegget i Øygarden — Offisielle register- og stedsdata')}`,
    `description: ${yamlEscape('Primærdata fra Brønnøysundregistrene (Enhetsregisteret) og Kartverket (Adresse, Matrikkelen bygningspunkt og Høydedata DTM/DOM) for Northern Lights JV DA og Ljøsøyvegen 97, Øygarden.')}`,
    'tags: ["northern-lights", "oygarden", "brreg", "kartverket", "open-data"]',
    'status: stable',
    'x-okstudio-license: "NLOD 2.0 (Brønnøysundregistrene & Kartverket)"',
    'generated:',
    '  by: "northern-lights-open-data-sync/1.0"',
    `  at: ${yamlEscape(now)}`,
    'verified:',
    '  - by: "northern-lights-open-data-sync/1.0"',
    `    at: ${yamlEscape(now)}`,
    `stale_after: ${yamlEscape(staleAfter)}`,
    'sources:',
    '  - id: brreg-northern-lights-jv',
    `    resource: ${yamlEscape(parentUrl)}`,
    `    title: ${yamlEscape('Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)')}`,
    '    mime_type: "application/json"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '  - id: brreg-northern-lights-rong',
    `    resource: ${yamlEscape(subRongUrl)}`,
    `    title: ${yamlEscape('Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)')}`,
    '    mime_type: "application/json"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '  - id: kartverket-adresse-ljosoyvegen97',
    `    resource: ${yamlEscape(addrUrl)}`,
    `    title: ${yamlEscape('Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)')}`,
    '    mime_type: "application/json"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '  - id: kartverket-wfs-bygningspunkt',
    `    resource: ${yamlEscape(wfsUrl)}`,
    `    title: ${yamlEscape('Kartverket Matrikkelen Bygningspunkt WFS — Naturgassparken / Ljøsøyvegen 97, Øygarden')}`,
    '    mime_type: "application/xml"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '  - id: kartverket-hoydedata-dtm1',
    `    resource: ${yamlEscape(dtmUrl)}`,
    `    title: ${yamlEscape('Kartverket Høydedata API (dtm1) — Terrenghøyde ved Ljøsøyvegen 97, Øygarden')}`,
    '    mime_type: "application/json"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '  - id: kartverket-hoydedata-dom1',
    `    resource: ${yamlEscape(domUrl)}`,
    `    title: ${yamlEscape('Kartverket Høydedata API (dom1) — Overflatehøyde ved Ljøsøyvegen 97, Øygarden')}`,
    '    mime_type: "application/json"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '---',
    '',
    '# Northern Lights JV DA og mottaksanlegget i Øygarden — Offisielle register- og stedsdata',
    '',
    '## 1. Foretaks- og underenhetsstruktur (Brønnøysundregistrene)',
    '',
    `- **Hovedenhet:** ${parent.navn} (org.nr. **${parent.organisasjonsnummer}**, organisasjonsform: ${parent.organisasjonsform?.kode} — ${parent.organisasjonsform?.beskrivelse}) [^brreg-northern-lights-jv]`,
    `- **Stiftelsesdato / registrering:** Stiftet ${parent.stiftelsesdato}, registrert i Enhets- og Foretaksregisteret ${parent.registreringsdatoEnhetsregisteret}. [^brreg-northern-lights-jv]`,
    `- **Næringskode:** ${parent.naeringskode1?.kode} — ${parent.naeringskode1?.beskrivelse}. [^brreg-northern-lights-jv]`,
    `- **Vedtektsfestet formål:** ${(parent.vedtektsfestetFormaal || []).join(' ')} [^brreg-northern-lights-jv]`,
    `- **Forretningsadresse (hovedkontor):** ${(parent.forretningsadresse?.adresse || []).join(', ')}, ${parent.forretningsadresse?.postnummer} ${parent.forretningsadresse?.poststed} (${parent.forretningsadresse?.kommune}, kommunenr. ${parent.forretningsadresse?.kommunenummer}). Registrert antall ansatte: ${parent.antallAnsatte ?? 'ikke oppgitt'}. [^brreg-northern-lights-jv]`,
    `- **Underenhet ved mottaksanlegget i Øygarden:** ${subRong.navn} (org.nr. **${subRong.organisasjonsnummer}**, ${subRong.organisasjonsform?.kode}), beliggenhetsadresse **${(subRong.beliggenhetsadresse?.adresse || []).join(', ')}, ${subRong.beliggenhetsadresse?.postnummer} ${subRong.beliggenhetsadresse?.poststed}** (${subRong.beliggenhetsadresse?.kommune}, kommunenr. ${subRong.beliggenhetsadresse?.kommunenummer}), oppstartsdato ${subRong.oppstartsdato}. [^brreg-northern-lights-rong]`,
    `- **Underenhet i Stavanger:** ${subStav.navn} (org.nr. ${subStav.organisasjonsnummer}), ${(subStav.beliggenhetsadresse?.adresse || []).join(', ')}, ${subStav.beliggenhetsadresse?.postnummer} ${subStav.beliggenhetsadresse?.poststed}. [^brreg-northern-lights-jv]`,
    '',
    '## 2. Adresse, matrikkel og fysisk lokalisering (Kartverket)',
    '',
    `- **Offisiell vegadresse:** ${addr.adressetekst}, ${addr.postnummer} ${addr.poststed} (${addr.kommunenavn}, kommunenr. ${addr.kommunenummer}) [^kartverket-adresse-ljosoyvegen97]`,
    `- **Matrikkelidentifikasjon:** Gardsnummer **${addr.gardsnummer}**, bruksnummer **${addr.bruksnummer}** (adresse-ID ${addr.adresseid}). [^kartverket-adresse-ljosoyvegen97]`,
    `- **Koordinater (EPSG:4258):** Breddegrad ${lat.toFixed(6)}° N, lengdegrad ${lon.toFixed(6)}° Ø (kystnært industriområde i Naturgassparken / Energiparken på Rongøyna/Ljøsøya i Øygarden). [^kartverket-adresse-ljosoyvegen97]`,
    `- **Registrerte bygningspunkter i nærområdet (Matrikkelen WFS):** ${buildings.length} registrerte bygningspunkter innenfor søkeområdet rundt terminalen (nærmeste bygningspunkt: bygningsnr. ${samplePt.bnr}, bygningstype ${samplePt.btype}, status ${samplePt.status}, kulturminne: ${samplePt.kultur}). [^kartverket-wfs-bygningspunkt]`,
    `- **Terreng- og overflatehøyde (Kartverket Høydedata, 1 m LiDAR):** Ved nærmeste registrerte bygningspunkt (${samplePt.lat.toFixed(6)}° N, ${samplePt.lon.toFixed(6)}° Ø) er terrenghøyden (**DTM1**) **${dtmZ.toFixed(2)} moh.** (terrengtype: ${dtmPt.terreng || 'land'}) [^kartverket-hoydedata-dtm1] og overflatehøyden (**DOM1**) **${domZ.toFixed(2)} moh.** [^kartverket-hoydedata-dom1], som gir en beregnet bygnings-/konstruksjonshøyde (**DOM − DTM**) på ca. **${roofHeight.toFixed(1)} m** over terreng.`,
    '',
    '[^brreg-northern-lights-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)',
    '[^brreg-northern-lights-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)',
    '[^kartverket-adresse-ljosoyvegen97]: Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)',
    '[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Naturgassparken / Ljøsøyvegen 97, Øygarden',
    '[^kartverket-hoydedata-dtm1]: Kartverket Høydedata API (dtm1) — Terrenghøyde ved Ljøsøyvegen 97, Øygarden',
    '[^kartverket-hoydedata-dom1]: Kartverket Høydedata API (dom1) — Overflatehøyde ved Ljøsøyvegen 97, Øygarden',
    '',
  ];

  fs.mkdirSync(REFS_DIR, { recursive: true });
  const outPath = path.join(REFS_DIR, 'northern-lights-entity-site.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  return outPath;
}

async function syncLovdataCo2() {
  const now = new Date().toISOString();
  const staleAfter = new Date(Date.now() + 90 * 86400 * 1000).toISOString();
  const archiveUrl = 'https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2';

  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, 'gjeldende-sentrale-forskrifter.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'forskrifter');

  if (!fs.existsSync(archivePath) || fs.statSync(archivePath).size < 100000) {
    execFileSync('curl.exe', ['-sLo', archivePath, archiveUrl], { stdio: 'inherit' });
  }

  // List archive and find CO2-lagringsforskriften (FOR-2014-12-05-1517) by scanning candidate 2014-12-05 or searching titles
  const listOut = execFileSync('tar', ['-tjf', archivePath], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const entries = listOut.split(/\r?\n/).filter(Boolean);
  const candidates = entries.filter((e) => /20141205-1517\.xml$/i.test(e));
  if (candidates.length === 0) {
    throw new Error('Could not locate CO2-lagringsforskriften (sf-20141205-1517.xml) in Lovdata archive');
  }
  const entry = candidates[0];
  fs.mkdirSync(extractDir, { recursive: true });
  execFileSync('tar', ['-xjf', archivePath, '-C', extractDir, entry], { stdio: 'inherit' });

  const xmlPath = path.join(extractDir, entry);
  const xml = fs.readFileSync(xmlPath, 'utf8');
  const titleMatch = xml.match(/<title>([^<]+)<\/title>/i);
  const docTitle = titleMatch ? titleMatch[1].trim() : 'Forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2';

  // Extract key sections (§ 1-1, § 1-2, § 1-3, § 4-1, § 5-1, § 5-4, § 5-6) cleanly
  const sectionRegex = /<article\b[^>]*class="[^"]*legalArticle[^"]*"[^>]*>[\s\S]*?<\/article>/g;
  const articles = [...xml.matchAll(sectionRegex)].map((m) => m[0]);
  if (articles.length === 0) throw new Error('0 <article class="legalArticle"> matched in Lovdata XML');

  const stripTags = (html) =>
    html
      .replace(/<tr[^>]*>([\s\S]*?)<\/tr>/gi, (_, row) => {
        const cells = [...row.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) =>
          c[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
        );
        return cells.length ? `\n| ${cells.join(' | ')} |\n` : '';
      })
      .replace(/<\/(p|h2|h3|h4|li|div)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&#xA0;/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

  const targetNums = new Set(['1-1', '1-2', '1-3', '4-1', '4-4', '5-1', '5-4', '5-6', '6-1']);
  const picked = [];
  for (const art of articles) {
    const numMatch = art.match(/§\s*(\d+-\d+)(?![-\d])/);
    if (numMatch && targetNums.has(numMatch[1])) {
      const clean = stripTags(art);
      if (clean.length > 20) picked.push(clean);
    }
  }
  if (picked.length === 0) throw new Error('0 target sections matched in CO2-lagringsforskriften');

  let body = '';
  for (const sec of picked) {
    const candidate = body ? `${body}\n\n${sec}` : sec;
    if (candidate.length > 7500) break;
    body = candidate;
  }

  const resourceUri = `${archiveUrl}#${entry}`;
  const lines = [
    '---',
    'type: Reference',
    `title: ${yamlEscape(docTitle)}`,
    `description: ${yamlEscape('Utvalgte sentrale bestemmelser fra CO2-lagringsforskriften (Lovdata Open Data) om virkeområde, utnyttelsestillatelse, lagringstillatelse, overvåking og tilsyn på norsk kontinentalsokkel.')}`,
    'tags: ["lovdata", "co2-lagringsforskriften", "ccs", "regelverk", "open-data"]',
    'status: stable',
    'x-okstudio-license: "NLOD 2.0 (Lovdata Open Data)"',
    'generated:',
    '  by: "northern-lights-open-data-sync/1.0"',
    `  at: ${yamlEscape(now)}`,
    'verified:',
    '  - by: "northern-lights-open-data-sync/1.0"',
    `    at: ${yamlEscape(now)}`,
    `stale_after: ${yamlEscape(staleAfter)}`,
    'sources:',
    '  - id: lovdata-co2-lagringsforskriften',
    `    resource: ${yamlEscape(resourceUri)}`,
    `    title: ${yamlEscape(docTitle)}`,
    '    mime_type: "application/xml"',
    `    retrieved_at: ${yamlEscape(now)}`,
    '---',
    '',
    `# ${docTitle}`,
    '',
    'Utdrag av sentrale paragrafer fra Lovdatas offentlige åpne data-arkiv [^lovdata-co2-lagringsforskriften]:',
    '',
    body,
    '',
    `[^lovdata-co2-lagringsforskriften]: ${docTitle}`,
    '',
  ];

  const outPath = path.join(REFS_DIR, 'lovdata-co2-lagringsforskriften.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  return outPath;
}

async function syncAll() {
  const f1 = await syncEntityAndSite();
  const f2 = await syncLovdataCo2();
  return [f1, f2];
}

if (process.argv.includes('--sync')) {
  syncAll()
    .then((files) => {
      console.error('Synced Open Data references:', files);
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
} else {
  let useContentLengthFraming = false;
  let rawBuffer = Buffer.alloc(0);
  const sendRpc = (obj) => {
    const json = JSON.stringify(obj);
    process.stdout.write(
      useContentLengthFraming ? `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}` : `${json}\n`
    );
  };
  const dispatchRpc = async (msg) => {
    if (!msg || typeof msg !== 'object' || msg.id == null) return;
    const { id, method, params } = msg;
    try {
      if (method === 'initialize') {
        return sendRpc({
          jsonrpc: '2.0',
          id,
          result: { protocolVersion: String(params?.protocolVersion || '2024-11-05'), capabilities: { tools: {} }, serverInfo: SERVER_INFO },
        });
      }
      if (method === 'ping') return sendRpc({ jsonrpc: '2.0', id, result: {} });
      if (method === 'tools/list') return sendRpc({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      if (method === 'tools/call') {
        if (params?.name === 'sync_northern_lights_open_data') {
          const files = await syncAll();
          return sendRpc({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: `Synced: ${files.join(', ')}` }] } });
        }
        return sendRpc({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${params?.name}` } });
      }
      sendRpc({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    } catch (err) {
      sendRpc({ jsonrpc: '2.0', id, error: { code: -32603, message: err?.message || String(err) } });
    }
  };
  process.stdin.on('data', (chunk) => {
    rawBuffer = Buffer.concat([rawBuffer, Buffer.from(chunk)]);
    while (rawBuffer.length > 0) {
      if (/^Content-Length:/i.test(rawBuffer.subarray(0, 64).toString('utf8'))) {
        useContentLengthFraming = true;
        const hdrEnd = rawBuffer.indexOf('\r\n\r\n');
        if (hdrEnd === -1) break;
        const lenMatch = rawBuffer.subarray(0, hdrEnd).toString('utf8').match(/Content-Length:\s*(\d+)/i);
        if (!lenMatch) {
          rawBuffer = rawBuffer.subarray(hdrEnd + 4);
          continue;
        }
        const total = hdrEnd + 4 + parseInt(lenMatch[1], 10);
        if (rawBuffer.length < total) break;
        const body = rawBuffer.subarray(hdrEnd + 4, total).toString('utf8');
        rawBuffer = rawBuffer.subarray(total);
        try {
          void dispatchRpc(JSON.parse(body));
        } catch {}
      } else {
        const nl = rawBuffer.indexOf('\n');
        if (nl === -1) break;
        const line = rawBuffer.subarray(0, nl).toString('utf8').trim();
        rawBuffer = rawBuffer.subarray(nl + 1);
        if (line) {
          try {
            void dispatchRpc(JSON.parse(line));
          } catch {}
        }
      }
    }
  });
}
