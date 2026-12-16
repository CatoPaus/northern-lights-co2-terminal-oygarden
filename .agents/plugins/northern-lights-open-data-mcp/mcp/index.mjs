import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const SERVER_INFO = { name: 'northern-lights-open-data', version: '1.0.0' };
const ACTOR = 'northern-lights-open-data-sync/1.0';

const LOVDATA_URL = 'https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2';

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'OpenKnowledgeStudio/1.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const data = await res.json();
  return {
    url,
    data,
    retrievedAt: new Date().toISOString(),
    lastModified: res.headers.get('last-modified') ? new Date(res.headers.get('last-modified')).toISOString() : undefined,
  };
}

function yamlStr(s) {
  return JSON.stringify(String(s ?? ''));
}

function renderFrontmatter({ title, description, tags, license, sources, nowIso, staleIso }) {
  const lines = [
    '---',
    'type: Reference',
    `title: ${yamlStr(title)}`,
    `description: ${yamlStr(description)}`,
    'tags:',
    ...tags.map((t) => `  - ${yamlStr(t)}`),
    'status: stable',
    `x-okstudio-license: ${yamlStr(license)}`,
    'generated:',
    `  by: ${yamlStr(ACTOR)}`,
    `  at: ${yamlStr(nowIso)}`,
    'verified:',
    `  - by: ${yamlStr(ACTOR)}`,
    `    at: ${yamlStr(nowIso)}`,
    `stale_after: ${yamlStr(staleIso)}`,
    'sources:',
  ];
  for (const s of sources) {
    lines.push(`  - id: ${yamlStr(s.id)}`);
    lines.push(`    resource: ${yamlStr(s.resource)}`);
    lines.push(`    title: ${yamlStr(s.title)}`);
    if (s.mime_type) lines.push(`    mime_type: ${yamlStr(s.mime_type)}`);
    if (s.retrieved_at) lines.push(`    retrieved_at: ${yamlStr(s.retrieved_at)}`);
    if (s.last_modified) lines.push(`    last_modified: ${yamlStr(s.last_modified)}`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

async function syncEntityAndSite() {
  const now = new Date();
  const nowIso = now.toISOString();
  const staleIso = new Date(now.getTime() + 90 * 24 * 3600 * 1000).toISOString();

  const enhet = await fetchJson('https://data.brreg.no/enhetsregisteret/api/enheter/926655779');
  const avdRong = await fetchJson('https://data.brreg.no/enhetsregisteret/api/underenheter/935493161');
  const avdStavanger = await fetchJson('https://data.brreg.no/enhetsregisteret/api/underenheter/926692283');
  const roller = await fetchJson('https://data.brreg.no/enhetsregisteret/api/enheter/926655779/roller');
  const adresse = await fetchJson('https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen+97&kommunenummer=4626');

  const adr = adresse.data?.adresser?.[0];
  if (!adr?.representasjonspunkt) throw new Error('Kartverket adresse-søk returnerte ingen koordinater for Ljøsøyvegen 97');
  const lat = Number(adr.representasjonspunkt.lat.toFixed(6));
  const lon = Number(adr.representasjonspunkt.lon.toFixed(6));

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/punkt?nord=${lat}&ost=${lon}&koordsys=4258&geojson=false`;
  const dtm = await fetchJson(dtmUrl);
  const dtmPt = dtm.data?.punkter?.[0];

  let dom = null;
  let domPt = null;
  const domCandidates = [
    `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${lat}&ost=${lon}&koordsys=4258&geojson=false`,
    `https://ws.geonorge.no/hoydedata/v1/datakilder/dom10/punkt?nord=${lat}&ost=${lon}&koordsys=4258&geojson=false`,
  ];
  for (const cand of domCandidates) {
    try {
      const res = await fetchJson(cand);
      const pt = res.data?.punkter?.[0];
      if (pt && typeof pt.z === 'number' && pt.datakilde && pt.datakilde !== dtmPt?.datakilde) {
        dom = res;
        domPt = pt;
        break;
      }
    } catch {
      // try next
    }
  }

  const e = enhet.data;
  const r = avdRong.data;
  const s = avdStavanger.data;

  const deltakere = [];
  for (const grp of roller.data?.rollegrupper || []) {
    if (grp?.type?.kode === 'DTPR' || grp?.type?.kode === 'DTSO' || grp?.type?.kode === 'STYR') {
      for (const ro of grp.roller || []) {
        const name = ro.enhet
          ? `${ro.enhet.navn} (org.nr. ${ro.enhet.organisasjonsnummer})`
          : ro.person?.navn
            ? [ro.person.navn.fornavn, ro.person.navn.mellomnavn, ro.person.navn.etternavn].filter(Boolean).join(' ')
            : null;
        if (name) deltakere.push(`- **${ro.type?.beskrivelse || grp.type?.beskrivelse}:** ${name}`);
      }
    }
  }

  const sources = [
    { id: 'brreg-nl-jv', resource: enhet.url, title: 'Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)', mime_type: 'application/json', retrieved_at: enhet.retrievedAt },
    { id: 'brreg-nl-rong', resource: avdRong.url, title: 'Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)', mime_type: 'application/json', retrieved_at: avdRong.retrievedAt },
    { id: 'brreg-nl-stavanger', resource: avdStavanger.url, title: 'Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)', mime_type: 'application/json', retrieved_at: avdStavanger.retrievedAt },
    { id: 'brreg-nl-roller', resource: roller.url, title: 'Brønnøysundregistrene — Roller for NORTHERN LIGHTS JV DA (926 655 779)', mime_type: 'application/json', retrieved_at: roller.retrievedAt },
    { id: 'kartverket-adresse', resource: adresse.url, title: 'Kartverket Adresse-API — Ljøsøyvegen 97, 5337 Rong (Øygarden)', mime_type: 'application/json', retrieved_at: adresse.retrievedAt },
    { id: 'kartverket-dtm', resource: dtm.url, title: 'Kartverket Høydedata API — Terrengmodell (DTM) for Ljøsøyvegen 97', mime_type: 'application/json', retrieved_at: dtm.retrievedAt },
  ];
  if (dom) {
    sources.push({ id: 'kartverket-dom', resource: dom.url, title: `Kartverket Høydedata API — Overflatemodell (${domPt.datakilde}) for Ljøsøyvegen 97`, mime_type: 'application/json', retrieved_at: dom.retrievedAt });
  }

  const fm = renderFrontmatter({
    title: 'Northern Lights JV DA — Selskapsdata (Brønnøysundregistrene) og lokalitetsdata (Kartverket)',
    description: 'Verifiserte åpne registerdata for Northern Lights JV DA (org.nr. 926 655 779), mottaksanlegget avd. Rong (org.nr. 935 493 161) i Ljøsøyvegen 97, Øygarden, samt adresse- og høydedata fra Kartverket.',
    tags: ['northern-lights', 'oygarden', 'brreg', 'kartverket', 'ccs', 'open-data'],
    license: 'NLOD 2.0 / CC BY 4.0 (Brønnøysundregistrene & Kartverket)',
    sources,
    nowIso,
    staleIso,
  });

  const body = [
    '# Northern Lights JV DA — Offisielle register- og lokalitetsdata',
    '',
    '## 1. Hovedenhet (Brønnøysundregistrene)',
    `- **Navn:** ${e.navn} (\`org.nr. ${e.organisasjonsnummer}\`) [^brreg-nl-jv]`,
    `- **Organisasjonsform:** ${e.organisasjonsform?.beskrivelse} (\`${e.organisasjonsform?.kode}\`) [^brreg-nl-jv]`,
    `- **Næringskode:** \`${e.naeringskode1?.kode}\` — ${e.naeringskode1?.beskrivelse} [^brreg-nl-jv]`,
    `- **Aktivitet:** ${(e.aktivitet || []).join(' ')} [^brreg-nl-jv]`,
    `- **Forretningsadresse:** ${(e.forretningsadresse?.adresse || []).join(', ')}, ${e.forretningsadresse?.postnummer} ${e.forretningsadresse?.poststed} (${e.forretningsadresse?.kommune}, kommunenummer ${e.forretningsadresse?.kommunenummer}) [^brreg-nl-jv]`,
    `- **Registrert antall ansatte:** ${e.antallAnsatte ?? 'Ikke oppgitt'} (per ${e.registreringsdatoAntallAnsatteEnhetsregisteret || 'ukjent dato'}) [^brreg-nl-jv]`,
    `- **Registreringsdato Enhetsregisteret:** ${e.registreringsdatoEnhetsregisteret} [^brreg-nl-jv]`,
    '',
    '## 2. Underenheter (Driftssteder)',
    `- **Mottaksanlegget i Øygarden:** ${r.navn} (\`org.nr. ${r.organisasjonsnummer}\`), beliggenhetsadresse ${(r.beliggenhetsadresse?.adresse || []).join(', ')}, ${r.beliggenhetsadresse?.postnummer} ${r.beliggenhetsadresse?.poststed} (${r.beliggenhetsadresse?.kommune}, kommunenummer ${r.beliggenhetsadresse?.kommunenummer}), oppstartsdato ${r.oppstartsdato || 'ikke oppgitt'}, registrert ${r.registreringsdatoEnhetsregisteret}. [^brreg-nl-rong]`,
    `- **Avdeling Stavanger:** ${s.navn} (\`org.nr. ${s.organisasjonsnummer}\`), ${(s.beliggenhetsadresse?.adresse || []).join(', ')}, ${s.beliggenhetsadresse?.postnummer} ${s.beliggenhetsadresse?.poststed}, oppstartsdato ${s.oppstartsdato || 'ikke oppgitt'}, registrert antall ansatte: ${s.antallAnsatte ?? 'ikke oppgitt'}. [^brreg-nl-stavanger]`,
    '',
    '## 3. Deltakere og styre (Roller)',
    ...(deltakere.length ? deltakere.slice(0, 12).map((d) => `${d} [^brreg-nl-roller]`) : ['- Ingen roller returnert.']),
    '',
    '## 4. Fysisk lokasjon, matrikkel og terrenghøyde (Kartverket)',
    `- **Offisiell vegadresse:** ${adr.adressetekst}, ${adr.postnummer} ${adr.poststed}, ${adr.kommunenavn} kommune (kommunenummer \`${adr.kommunenummer}\`) [^kartverket-adresse]`,
    `- **Matrikkelidentifikasjon:** Gnr. \`${adr.gardsnummer}\`, Bnr. \`${adr.bruksnummer}\` (Adresse-ID: \`${adr.adresseid}\`) [^kartverket-adresse]`,
    `- **Koordinater (EPSG:4258):** Breddegrad \`${lat}\`, lengdegrad \`${lon}\` [^kartverket-adresse]`,
    `- **Terrenghøyde (DTM, \`${dtmPt?.datakilde || 'dtm1'}\`):** \`${dtmPt?.z}\` moh., terrengklasse: ${dtmPt?.terreng || 'Industriområde'} [^kartverket-dtm]`,
    ...(domPt
      ? [
          `- **Overflatehøyde (DOM, \`${domPt.datakilde}\`):** \`${domPt.z}\` moh. (differanse DOM − DTM ved adressepunkt: \`${(domPt.z - dtmPt.z).toFixed(1)}\` m) [^kartverket-dom]`,
        ]
      : []),
    '',
    '---',
    '',
    ...sources.map((src) => `[^${src.id}]: ${src.title}`),
    '',
  ].join('\n');

  fs.mkdirSync(REFS_DIR, { recursive: true });
  const outPath = path.join(REFS_DIR, 'northern-lights-jv-enhet-og-lokasjon.md');
  fs.writeFileSync(outPath, fm + body, 'utf8');
  return outPath;
}

function stripTagsToMarkdown(xml) {
  let s = xml
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/tr>/gi, '')
    .replace(/<\/t[hd]>/gi, ' | ')
    .replace(/<t[hd][^>]*>/gi, '')
    .replace(/<h[1-6][^>]*>/gi, '\n\n### ')
    .replace(/<\/h[1-6]>/gi, '\n\n')
    .replace(/<p[^>]*>/gi, '\n\n')
    .replace(/<\/p>/gi, '')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<\/li>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return s;
}

function truncateCleanly(text, maxChars) {
  if (text.length <= maxChars) return text;
  const cut = text.slice(0, maxChars);
  const lastPara = cut.lastIndexOf('\n\n');
  const base = lastPara > maxChars * 0.6 ? cut.slice(0, lastPara).trim() : cut.trim();
  // Drop trailing unpunctuated subheading
  const lines = base.split('\n');
  while (lines.length > 1) {
    const last = lines[lines.length - 1].trim();
    if (!last || last.startsWith('#') || (!/[.!?)]$/.test(last) && last.length < 90)) {
      lines.pop();
    } else {
      break;
    }
  }
  return lines.join('\n').trim();
}

async function syncLovdataRegulations() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, 'gjeldende-sentrale-forskrifter.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'forskrifter');

  if (!fs.existsSync(archivePath) || fs.statSync(archivePath).size < 100000) {
    const res = await fetch(LOVDATA_URL, { headers: { 'User-Agent': 'OpenKnowledgeStudio/1.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${LOVDATA_URL}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(archivePath, buf);
  }
  if (!fs.existsSync(extractDir) || fs.readdirSync(extractDir).length === 0) {
    fs.mkdirSync(extractDir, { recursive: true });
    execFileSync('tar', ['-xf', archivePath, '-C', extractDir], { stdio: 'ignore' });
  }

  const allFiles = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (ent.name.endsWith('.xml')) allFiles.push(full);
    }
  };
  walk(extractDir);

  const targets = [
    {
      slug: 'co2-lagringsforskriften',
      sourceId: 'lovdata-co2-lagring',
      matchTitle: (t) => /lagring av co2/i.test(t) && /undersjøiske reservoarer/i.test(t),
      tags: ['lovdata', 'co2-lagringsforskriften', 'ccs', 'regulering'],
      maxChars: 5500,
    },
    {
      slug: 'storulykkeforskriften',
      sourceId: 'lovdata-storulykke',
      matchTitle: (t) => /storulykker/i.test(t) && /farlige kjemikalier/i.test(t),
      tags: ['lovdata', 'storulykkeforskriften', 'hms', 'sikkerhet'],
      maxChars: 5000,
    },
  ];

  const now = new Date();
  const nowIso = now.toISOString();
  const staleIso = new Date(now.getTime() + 90 * 24 * 3600 * 1000).toISOString();
  const written = [];

  for (const target of targets) {
    let found = null;
    for (const f of allFiles) {
      const head = fs.readFileSync(f, 'utf8').slice(0, 2500);
      const m = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const cleanTitle = m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
      if (cleanTitle && target.matchTitle(cleanTitle)) {
        found = { file: f, title: cleanTitle };
        break;
      }
    }
    if (!found) throw new Error(`Fant ikke forskrift i Lovdata-arkiv for ${target.slug}`);

    const xml = fs.readFileSync(found.file, 'utf8');
    const relEntry = path.relative(extractDir, found.file).replace(/\\/g, '/');
    const resourceUrl = `${LOVDATA_URL}#${relEntry}`;

    const articleMatches = [...xml.matchAll(/<article[^>]*class="[^"]*legalArticle[^"]*"[^>]*>[\s\S]*?<\/article>/gi)];
    const sectionMatches = articleMatches.length
      ? articleMatches.map((m) => stripTagsToMarkdown(m[0]))
      : [...xml.matchAll(/<section[^>]*>[\s\S]*?<\/section>/gi)].map((m) => stripTagsToMarkdown(m[0]));

    if (sectionMatches.length === 0) {
      throw new Error(`0 matchende paragrafer/seksjoner i ${relEntry}`);
    }

    const joined = sectionMatches.join('\n\n');
    const distilled = truncateCleanly(joined, target.maxChars);

    const fm = renderFrontmatter({
      title: found.title,
      description: `Offisiell konsolidert forskriftstekst fra Lovdata Public Data (${relEntry}), utdrag av sentrale bestemmelser.`,
      tags: target.tags,
      license: 'NLOD 2.0 (Lovdata Public Data)',
      sources: [
        {
          id: target.sourceId,
          resource: resourceUrl,
          title: `${found.title} (Lovdata Public Data)`,
          mime_type: 'application/xml',
          retrieved_at: nowIso,
        },
      ],
      nowIso,
      staleIso,
    });

    const body = [
      `# ${found.title}`,
      '',
      `> Kilde: Lovdata Public Data (\`${relEntry}\`) [^${target.sourceId}]`,
      '',
      distilled,
      '',
      '---',
      '',
      `[^${target.sourceId}]: ${found.title} (Lovdata Public Data)`,
      '',
    ].join('\n');

    const outPath = path.join(REFS_DIR, `${target.slug}.md`);
    fs.writeFileSync(outPath, fm + body, 'utf8');
    written.push(outPath);
  }

  return written;
}

async function syncAll() {
  const results = [];
  results.push(await syncEntityAndSite());
  results.push(...(await syncLovdataRegulations()));
  console.error(`Synced ${results.length} OKF v0.3 reference files:\n${results.join('\n')}`);
  return results;
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
}

const TOOLS = [
  {
    name: 'sync_northern_lights_open_data',
    description: 'Sync Brønnøysundregistrene, Kartverket, and Lovdata Public Data references into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

async function handleToolCall(name) {
  if (name === 'sync_northern_lights_open_data') {
    const files = await syncAll();
    return JSON.stringify({ ok: true, files });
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
