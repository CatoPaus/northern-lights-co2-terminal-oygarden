import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const PRODUCER = 'northern-lights-open-data-sync/1.0';

function isoNow() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function isoStaleAfter(days = 90) {
  return new Date(Date.now() + days * 86400 * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return { data: await res.json(), lastModified: res.headers.get('last-modified') || undefined };
}

async function fetchText(url, accept = 'application/xml, text/xml;q=0.9, */*;q=0.8') {
  const res = await fetch(url, { headers: { Accept: accept } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return { text: await res.text(), lastModified: res.headers.get('last-modified') || undefined };
}

function yamlEscape(s) {
  return JSON.stringify(String(s ?? ''));
}

function stripXmlToMarkdown(xml, maxChars = 9000) {
  // Convert HTML/XML tables to Markdown rows before stripping tags
  let s = xml
    .replace(/<tr[^>]*>([\s\S]*?)<\/tr>/gi, (_, row) => {
      const cells = [...row.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) =>
        m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      );
      return cells.length ? `\n| ${cells.join(' | ')} |\n` : '\n';
    });

  // Extract articles/sections
  const blocks = [];
  const paraRegex = /<(?:article|section|div|p|h[1-6]|li)[^>]*>([\s\S]*?)<\/(?:article|section|div|p|h[1-6]|li)>/gi;
  // Prefer Lovdata <article class="legalArticle"> or <section>
  const articles = [...s.matchAll(/<article[^>]*class="[^"]*legalArticle[^"]*"[^>]*>([\s\S]*?)<\/article>/gi)];
  const units = articles.length > 0 ? articles.map((m) => m[1]) : [...s.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1]);
  if (units.length === 0) throw new Error('0 matching XML content nodes found in Lovdata record');

  let acc = '';
  for (const rawUnit of units) {
    const clean = rawUnit
      .replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi, (_, t) => `\n### ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n`)
      .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    if (!clean) continue;
    if (acc.length + clean.length + 2 > maxChars) break;
    acc += (acc ? '\n\n' : '') + clean;
  }
  // Ensure we end on a cleanly punctuated complete unit
  const parts = acc.split('\n\n');
  while (parts.length > 1 && !/[.!?»)"`]$/.test(parts[parts.length - 1].trim())) {
    parts.pop();
  }
  acc = parts.join('\n\n');
  if (!acc) throw new Error('Extracted Lovdata content is empty after cleaning');
  return acc;
}

async function syncEntityAndSite() {
  const now = isoNow();
  const stale = isoStaleAfter(90);

  const subUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/935493161';
  const parentUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/926655779';
  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?kommunenummer=4626&adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97';

  const [{ data: sub }, { data: parent }, { data: addrRes }] = await Promise.all([
    fetchJson(subUrl),
    fetchJson(parentUrl),
    fetchJson(addrUrl),
  ]);

  const addr = addrRes?.adresser?.[0];
  if (!addr) throw new Error('Kartverket address lookup returned 0 hits for Ljøsøyvegen 97');
  const lat = addr.representasjonspunkt.lat;
  const lon = addr.representasjonspunkt.lon;

  // Query Kartverket Matrikkel WFS for building points around Ljøsøyvegen 97 (bbox in lon,lat,CRS:84)
  const dLon = 0.003;
  const dLat = 0.002;
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=${(lon - dLon).toFixed(6)},${(lat - dLat).toFixed(6)},${(lon + dLon).toFixed(6)},${(lat + dLat).toFixed(6)},CRS:84`;
  let buildings = [];
  let wfsOk = false;
  try {
    const { text: wfsXml } = await fetchText(wfsUrl);
    wfsOk = true;
    const members = [...wfsXml.matchAll(/<wfs:member>([\s\S]*?)<\/wfs:member>/gi)];
    for (const m of members) {
      const body = m[1];
      const bygningsnummer = body.match(/<app:bygningsnummer>([^<]+)<\/app:bygningsnummer>/i)?.[1];
      const bygningstype = body.match(/<app:bygningstype>([^<]+)<\/app:bygningstype>/i)?.[1];
      const bygningsstatus = body.match(/<app:bygningsstatus>([^<]+)<\/app:bygningsstatus>/i)?.[1];
      const pos = body.match(/<gml:pos>([^<]+)<\/gml:pos>/i)?.[1];
      if (bygningsnummer && pos) {
        const [bLat, bLon] = pos.trim().split(/\s+/).map(Number);
        buildings.push({ bygningsnummer, bygningstype, bygningsstatus, lat: bLat, lon: bLon });
      }
    }
  } catch (err) {
    console.error('WFS warning:', err.message);
  }

  // Pick sample coordinate: first building point if available, else address representation point
  const sampleLat = buildings[0]?.lat ?? lat;
  const sampleLon = buildings[0]?.lon ?? lon;

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=${sampleLat}&ost=${sampleLon}&koordsys=4258`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${sampleLat}&ost=${sampleLon}&koordsys=4258`;
  const [{ data: dtmRes }, { data: domRes }] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);

  const dtmPt = dtmRes?.punkter?.[0];
  const domPt = domRes?.punkter?.[0];
  if (!dtmPt || !domPt) throw new Error('Kartverket Høydedata returned empty punkter');
  if (dtmPt.datakilde === domPt.datakilde && dtmPt.z === domPt.z) {
    throw new Error(`Expected distinct DTM vs DOM layers, got identical ${dtmPt.datakilde} z=${dtmPt.z}`);
  }
  const roofHeight = typeof domPt.z === 'number' && typeof dtmPt.z === 'number' ? (domPt.z - dtmPt.z).toFixed(1) : 'N/A';

  const sources = [
    { id: 'brreg-underenhet-rong', resource: subUrl, title: `Brønnøysundregistrene — ${sub.navn} (${sub.organisasjonsnummer})`, mime_type: 'application/json', retrieved_at: now },
    { id: 'brreg-enhet-nl-jv', resource: parentUrl, title: `Brønnøysundregistrene — ${parent.navn} (${parent.organisasjonsnummer})`, mime_type: 'application/json', retrieved_at: now },
    { id: 'kartverket-adresse-ljosoyvegen-97', resource: addrUrl, title: 'Kartverket Adressesøk — Ljøsøyvegen 97, Øygarden (4626)', mime_type: 'application/json', retrieved_at: now },
    { id: 'kartverket-hoydedata-dtm1', resource: dtmUrl, title: 'Kartverket Høydedata (DTM1) — Ljøsøyvegen 97, Øygarden', mime_type: 'application/json', retrieved_at: now },
    { id: 'kartverket-hoydedata-dom1', resource: domUrl, title: 'Kartverket Høydedata (DOM1) — Ljøsøyvegen 97, Øygarden', mime_type: 'application/json', retrieved_at: now },
  ];
  if (wfsOk) {
    sources.push({ id: 'kartverket-matrikkel-wfs', resource: wfsUrl, title: 'Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97, Øygarden', mime_type: 'application/xml', retrieved_at: now });
  }

  const buildingLines = buildings.length > 0
    ? buildings.slice(0, 12).map((b) => `- Bygningsnr. **${b.bygningsnummer}**: type \`${b.bygningstype || 'ukjent'}\`, status \`${b.bygningsstatus || 'ukjent'}\` (${b.lat.toFixed(5)}°N, ${b.lon.toFixed(5)}°Ø)`).join('\n')
    : '- Ingen registrerte bygningspunkter i WFS-utsnittet rundt representasjonspunktet.';

  const md = `---
type: Reference
title: "Northern Lights JV DA og CO2-mottaksterminalen i Øygarden — Offentlige register- og stedsdata"
description: "Verifiserte foretaksdata fra Brønnøysundregistrene og matrikkel-, adresse- og høydedata fra Kartverket for Northern Lights JV DA avd. Rong (Ljøsøyvegen 97, Øygarden)."
tags: [northern-lights, oygarden, bronnoysundregistrene, kartverket, matrikkel, hoydedata]
status: stable
x-license: "NLOD 2.0 (Brønnøysundregistrene / Kartverket)"
generated:
  by: ${yamlEscape(PRODUCER)}
  at: ${yamlEscape(now)}
verified:
  - by: ${yamlEscape(PRODUCER)}
    at: ${yamlEscape(now)}
stale_after: ${yamlEscape(stale)}
sources:
${sources.map((s) => `  - id: ${s.id}\n    resource: ${yamlEscape(s.resource)}\n    title: ${yamlEscape(s.title)}\n    mime_type: ${yamlEscape(s.mime_type)}\n    retrieved_at: ${yamlEscape(s.retrieved_at)}`).join('\n')}
---

# Northern Lights JV DA og mottaksterminalen i Øygarden — Offentlige registerdata

## 1. Virksomhets- og foretakshierarki (Brønnøysundregistrene)
- **Driftssted / Underenhet**: **${sub.navn}** (org.nr. **${sub.organisasjonsnummer}**, organisasjonsform \`${sub.organisasjonsform?.kode || 'BEDR'}\`)[^brreg-underenhet-rong].
  - **Beliggenhetsadresse**: ${(sub.beliggenhetsadresse?.adresse || []).join(', ')}, ${sub.beliggenhetsadresse?.postnummer} ${sub.beliggenhetsadresse?.poststed}, ${sub.beliggenhetsadresse?.kommune} (kommunenummer \`${sub.beliggenhetsadresse?.kommunenummer}\`)[^brreg-underenhet-rong].
  - **Oppstartsdato**: ${sub.oppstartsdato || 'Ikke oppgitt'} (registrert i Enhetsregisteret ${sub.registreringsdatoEnhetsregisteret || 'ukjent'})[^brreg-underenhet-rong].
  - **Næringskode**: \`${sub.naeringskode1?.kode || 'ukjent'}\` — ${sub.naeringskode1?.beskrivelse || 'ukjent'}[^brreg-underenhet-rong].
- **Overordnet juridisk enhet**: **${parent.navn}** (org.nr. **${parent.organisasjonsnummer}**, organisasjonsform \`${parent.organisasjonsform?.kode || 'DA'}\` — ${parent.organisasjonsform?.beskrivelse || 'Selskap med delt ansvar'})[^brreg-enhet-nl-jv].
  - **Forretningsadresse**: ${(parent.forretningsadresse?.adresse || []).join(', ')}, ${parent.forretningsadresse?.postnummer} ${parent.forretningsadresse?.poststed}, ${parent.forretningsadresse?.kommune}[^brreg-enhet-nl-jv].
  - **Stiftelsesdato**: ${parent.stiftelsesdato || 'Ikke oppgitt'}; **Antall ansatte**: ${parent.antallAnsatte ?? 'Ikke oppgitt'}[^brreg-enhet-nl-jv].
  - **Næringskode**: \`${parent.naeringskode1?.kode || 'ukjent'}\` — ${parent.naeringskode1?.beskrivelse || 'ukjent'}[^brreg-enhet-nl-jv].

## 2. Adresse, matrikkel og terreng-/overflatehøyde (Kartverket)
- **Offisiell vegadresse**: **${addr.adressetekst}**, ${addr.postnummer} ${addr.poststed}, ${addr.kommunenavn} (kommunenummer \`${addr.kommunenummer}\`)[^kartverket-adresse-ljosoyvegen-97].
- **Matrikkelidentifikasjon**: Gårdsnummer **${addr.gardsnummer}**, bruksnummer **${addr.bruksnummer}** (festenummer ${addr.festenummer})[^kartverket-adresse-ljosoyvegen-97].
- **Representasjonspunkt (EPSG:4258)**: ${lat.toFixed(6)}°N, ${lon.toFixed(6)}°Ø[^kartverket-adresse-ljosoyvegen-97].
- **Høydedata (LiDAR 1 m ved ${sampleLat.toFixed(5)}°N, ${sampleLon.toFixed(5)}°Ø)**:
  - **Terrenghøyde (\`dtm1\`)**: **${dtmPt.z} m o.h.** (terrengtype: \`${dtmPt.terreng || 'ukjent'}\`)[^kartverket-hoydedata-dtm1].
  - **Overflatehøyde (\`dom1\`)**: **${domPt.z} m o.h.**[^kartverket-hoydedata-dom1].
  - **Beregnet lokal bygnings-/konstruksjonshøyde (\`DOM − DTM\`)**: **${roofHeight} m**[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

## 3. Registrerte bygningspunkter i nærområdet (Matrikkelen WFS)
${buildingLines}

[^brreg-underenhet-rong]: Brønnøysundregistrene — ${sub.navn} (${sub.organisasjonsnummer})
[^brreg-enhet-nl-jv]: Brønnøysundregistrene — ${parent.navn} (${parent.organisasjonsnummer})
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Adressesøk — Ljøsøyvegen 97, Øygarden (4626)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1) — Ljøsøyvegen 97, Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1) — Ljøsøyvegen 97, Øygarden
${wfsOk ? '[^kartverket-matrikkel-wfs]: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97, Øygarden' : ''}
`;

  await fs.mkdir(REFS_DIR, { recursive: true });
  await fs.writeFile(path.join(REFS_DIR, 'northern-lights-entity-and-site.md'), md, 'utf8');
  return { file: 'northern-lights-entity-and-site.md', buildings: buildings.length, dtm: dtmPt.z, dom: domPt.z, roofHeight };
}

async function syncLovdataRegulations() {
  const now = isoNow();
  const stale = isoStaleAfter(90);
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archiveName = 'gjeldende-sentrale-forskrifter.tar.bz2';
  const archiveUrl = `https://api.lovdata.no/v1/publicData/get/${archiveName}`;
  const archivePath = path.join(CACHE_DIR, archiveName);
  const extractDir = path.join(CACHE_DIR, 'forskrifter');

  try {
    await fs.access(archivePath);
  } catch {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${archiveUrl}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }

  await fs.mkdir(extractDir, { recursive: true });
  const existing = await fs.readdir(extractDir);
  if (existing.length === 0) {
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }

  // Locate target regulations by <title> metadata inside extracted XML files (recursively)
  const targets = [
    { slug: 'co2-lagringsforskriften', matchTitle: /utnyttelse av undersjøiske reservoarer/i, sourceId: 'lovdata-co2-lagringsforskriften', tags: ['lovdata', 'co2-lagring', 'kontinentalsokkelen', 'forskrift'] },
    { slug: 'storulykkeforskriften', matchTitle: /storulykkeforskriften|forebygge og begrense konsekvensene av storulykker/i, sourceId: 'lovdata-storulykkeforskriften', tags: ['lovdata', 'storulykke', 'seveso', 'sikkerhet', 'forskrift'] },
  ];

  const files = await fs.readdir(extractDir, { recursive: true });
  const results = [];

  for (const target of targets) {
    let matchedFile = null;
    let matchedXml = null;
    let docTitle = null;

    for (const f of files) {
      if (!String(f).endsWith('.xml')) continue;
      const relPath = String(f).replace(/\\/g, '/');
      const full = path.join(extractDir, relPath);
      // Read first 4KB to check <title>
      const fh = await fs.open(full, 'r');
      const headBuf = Buffer.alloc(4096);
      const { bytesRead } = await fh.read(headBuf, 0, 4096, 0);
      await fh.close();
      const head = headBuf.subarray(0, bytesRead).toString('utf8');
      const titleMatch = head.match(/<title>([\s\S]*?)<\/title>/i);
      const cleanTitle = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
      if (cleanTitle && target.matchTitle.test(cleanTitle)) {
        matchedFile = relPath;
        docTitle = cleanTitle;
        matchedXml = await fs.readFile(full, 'utf8');
        break;
      }
    }

    if (!matchedFile || !matchedXml) {
      throw new Error(`Could not locate Lovdata XML matching ${target.matchTitle}`);
    }

    const excerpt = stripXmlToMarkdown(matchedXml, 8500);
    const resourceUrl = `${archiveUrl}#${matchedFile}`;
    const md = `---
type: Reference
title: ${yamlEscape(docTitle)}
description: ${yamlEscape(`Gjeldende norsk sentral forskrift hentet direkte fra Lovdata Open Data (${matchedFile}).`)}
tags: [${target.tags.join(', ')}]
status: stable
x-license: "NLOD 2.0 (Lovdata Open Data)"
generated:
  by: ${yamlEscape(PRODUCER)}
  at: ${yamlEscape(now)}
verified:
  - by: ${yamlEscape(PRODUCER)}
    at: ${yamlEscape(now)}
stale_after: ${yamlEscape(stale)}
sources:
  - id: ${target.sourceId}
    resource: ${yamlEscape(resourceUrl)}
    title: ${yamlEscape(docTitle)}
    mime_type: "application/xml"
    retrieved_at: ${yamlEscape(now)}
---

# ${docTitle}

> Utdrag fra gjeldende konsolidert forskrift i Lovdata Open Data (\`${matchedFile}\`)[^${target.sourceId}].

${excerpt}

[^${target.sourceId}]: ${docTitle}
`;
    await fs.writeFile(path.join(REFS_DIR, `${target.slug}.md`), md, 'utf8');
    results.push({ slug: target.slug, matchedFile, docTitle, bytes: Buffer.byteLength(md, 'utf8') });
  }

  return results;
}

async function syncAll() {
  const site = await syncEntityAndSite();
  const regs = await syncLovdataRegulations();
  console.log(JSON.stringify({ ok: true, site, regs }, null, 2));
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
}

const SERVER_INFO = { name: 'northern-lights-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_northern_lights_open_data',
    description: 'Sync Northern Lights JV DA (Brreg), Øygarden site/elevation/cadastral data (Kartverket), and CO2/Seveso regulations (Lovdata Open Data) into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

async function handleToolCall(name) {
  if (name === 'sync_northern_lights_open_data') {
    const site = await syncEntityAndSite();
    const regs = await syncLovdataRegulations();
    return JSON.stringify({ ok: true, site, regs }, null, 2);
  }
  throw new Error(`Unknown tool: ${name}`);
}

let useContentLengthFraming = false;
let rawBuffer = Buffer.alloc(0);
const sendRpc = (obj) => {
  const json = JSON.stringify(obj);
  process.stdout.write(useContentLengthFraming ? `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}` : `${json}\n`);
};
const dispatchRpc = async (msg) => {
  if (!msg || typeof msg !== 'object' || msg.id == null) return;
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') return sendRpc({ jsonrpc: '2.0', id, result: { protocolVersion: String(params?.protocolVersion || '2024-11-05'), capabilities: { tools: {} }, serverInfo: SERVER_INFO } });
    if (method === 'ping') return sendRpc({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return sendRpc({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    if (method === 'tools/call') return sendRpc({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: await handleToolCall(String(params?.name || ''), params?.arguments || {}) }] } });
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
      if (!lenMatch) { rawBuffer = rawBuffer.subarray(hdrEnd + 4); continue; }
      const total = hdrEnd + 4 + parseInt(lenMatch[1], 10);
      if (rawBuffer.length < total) break;
      const body = rawBuffer.subarray(hdrEnd + 4, total).toString('utf8');
      rawBuffer = rawBuffer.subarray(total);
      try { void dispatchRpc(JSON.parse(body)); } catch {}
    } else {
      const nl = rawBuffer.indexOf('\n');
      if (nl === -1) break;
      const line = rawBuffer.subarray(0, nl).toString('utf8').trim();
      rawBuffer = rawBuffer.subarray(nl + 1);
      if (line) { try { void dispatchRpc(JSON.parse(line)); } catch {} }
    }
  }
});
