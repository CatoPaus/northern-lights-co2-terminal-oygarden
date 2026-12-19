#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const NOW_ISO = new Date().toISOString();
const STALE_ISO = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();

const SERVER_INFO = { name: 'northern-lights-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_all',
    description: 'Sync Lovdata CO2-lagringsforskriften and Brreg/Kartverket entity & physical-site references into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    data: await res.json(),
    lastModified: res.headers.get('last-modified') || undefined,
  };
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    text: await res.text(),
    lastModified: res.headers.get('last-modified') || undefined,
  };
}

function stripTags(html) {
  return html
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h[1-6]|li|section|article)>/gi, '\n\n')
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
}

async function syncEntityAndSite() {
  const parentUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/926655779';
  const subRongUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/935493161';
  const subStavangerUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/926692283';
  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?sok=Lj%C3%B8s%C3%B8yvegen%2097&kommunenummer=4626&treffPerSide=5';

  const [parent, subRong, subStavanger, addr] = await Promise.all([
    fetchJson(parentUrl),
    fetchJson(subRongUrl),
    fetchJson(subStavangerUrl),
    fetchJson(addrUrl),
  ]);

  const p = parent.data;
  const r = subRong.data;
  const s = subStavanger.data;
  const a = addr.data.adresser?.[0];
  if (!a?.representasjonspunkt) throw new Error('Kartverket address not found for Ljøsøyvegen 97');

  const lat = a.representasjonspunkt.lat;
  const lon = a.representasjonspunkt.lon;

  // WFS building sweep around parcel
  const bbox = `${(lon - 0.003).toFixed(4)},${(lat - 0.002).toFixed(4)},${(lon + 0.004).toFixed(4)},${(lat + 0.002).toFixed(4)},CRS:84`;
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=${bbox}&count=25`;
  const wfs = await fetchText(wfsUrl);

  const members = [...wfs.text.matchAll(/<wfs:member>([\s\S]*?)<\/wfs:member>/g)].map((m) => {
    const block = m[1];
    const get = (tag) => block.match(new RegExp(`<app:${tag}>([^<]+)</app:${tag}>`))?.[1] || null;
    const pos = block.match(/<gml:pos>([^<]+)<\/gml:pos>/)?.[1]?.trim().split(/\s+/).map(Number) || null;
    return {
      bygningsnummer: get('bygningsnummer'),
      bygningstype: get('bygningstype'),
      bygningsstatus: get('bygningsstatus'),
      naringsgruppe: get('naringsgruppe'),
      harKulturminne: get('harKulturminne'),
      lat: pos ? pos[0] : null,
      lon: pos ? pos[1] : null,
    };
  }).filter((b) => b.bygningsnummer && b.lat && b.lon);

  if (members.length === 0) throw new Error('WFS returned 0 building features near Ljøsøyvegen 97');

  // Pick nearest building to address point for DTM + DOM elevation
  members.sort((x, y) => {
    const dx = Math.hypot(x.lat - lat, x.lon - lon);
    const dy = Math.hypot(y.lat - lat, y.lon - lon);
    return dx - dy;
  });
  const targetBldg = members[0];

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${targetBldg.lat}&ost=${targetBldg.lon}`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${targetBldg.lat}&ost=${targetBldg.lon}`;
  const [dtm, dom] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);

  const dtmPt = dtm.data.punkter?.[0];
  const domPt = dom.data.punkter?.[0];
  if (!dtmPt || !domPt) throw new Error('Kartverket DTM/DOM elevation returned empty punkter');
  if (dtmPt.z === domPt.z) {
    throw new Error(`DTM (${dtmPt.z}) and DOM (${domPt.z}) did not differ`);
  }
  const roofHeight = (domPt.z - dtmPt.z).toFixed(2);

  const md = `---
type: Reference
title: "Northern Lights JV DA og CO2-terminalen i Øygarden — Foretaks- og stedsdata"
description: "Offisielle foretaks-, underenhets-, matrikkel-, bygnings- og høydedata for Northern Lights JV DA og mottaksterminalen ved Ljøsøyvegen 97 i Øygarden."
tags: [northern-lights, oygarden, brreg, kartverket, matrikkel, ccs]
status: stable
x-okstudio-license: "NLOD 2.0 (Brønnøysundregistrene & Kartverket)"
generated:
  by: northern-lights-open-data-sync/1.0
  at: "${NOW_ISO}"
verified:
  - by: northern-lights-open-data-sync/1.0
    at: "${NOW_ISO}"
stale_after: "${STALE_ISO}"
sources:
  - id: brreg-northern-lights-jv
    resource: "${parentUrl}"
    title: "Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: application/json
    retrieved_at: "${NOW_ISO}"
  - id: brreg-northern-lights-rong
    resource: "${subRongUrl}"
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: application/json
    retrieved_at: "${NOW_ISO}"
  - id: brreg-northern-lights-stavanger
    resource: "${subStavangerUrl}"
    title: "Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)"
    mime_type: application/json
    retrieved_at: "${NOW_ISO}"
  - id: kartverket-adresse-oygarden
    resource: "${addrUrl}"
    title: "Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden"
    mime_type: application/json
    retrieved_at: "${NOW_ISO}"
  - id: kartverket-wfs-bygning-oygarden
    resource: "${wfsUrl}"
    title: "Kartverket Matrikkelen Bygningspunkt WFS — Industriområde Ljøsøyvegen 97"
    mime_type: application/xml
    retrieved_at: "${NOW_ISO}"
  - id: kartverket-dtm1-oygarden
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata DTM1 — Terrenghøyde ved bygningspunkt ${targetBldg.bygningsnummer}"
    mime_type: application/json
    retrieved_at: "${NOW_ISO}"
  - id: kartverket-dom1-oygarden
    resource: "${domUrl}"
    title: "Kartverket Høydedata DOM1 — Overflatehøyde ved bygningspunkt ${targetBldg.bygningsnummer}"
    mime_type: application/json
    retrieved_at: "${NOW_ISO}"
---

# Northern Lights JV DA — Foretaks- og stedsdata (Øygarden)

## Foretaksstruktur (Brønnøysundregistrene)
- **Hovedenhet:** ${p.navn} (org.nr. **${p.organisasjonsnummer}**, organisasjonsform: ${p.organisasjonsform?.beskrivelse} / ${p.organisasjonsform?.kode})[^brreg-northern-lights-jv].
- **Stiftelsesdato:** ${p.stiftelsesdato}, registrert i Enhetsregisteret og Foretaksregisteret ${p.registreringsdatoEnhetsregisteret}[^brreg-northern-lights-jv].
- **Forretningsadresse:** ${p.forretningsadresse?.adresse?.join(', ')}, ${p.forretningsadresse?.postnummer} ${p.forretningsadresse?.poststed} (${p.forretningsadresse?.kommune}, kommunenr. ${p.forretningsadresse?.kommunenummer})[^brreg-northern-lights-jv].
- **Næringskode:** ${p.naeringskode1?.kode} — ${p.naeringskode1?.beskrivelse}[^brreg-northern-lights-jv].
- **Registrerte ansatte (hovedenhet / avd. Stavanger):** ${p.antallAnsatte ?? 'ikke oppgitt'} ansatte (registrert ${p.registreringsdatoAntallAnsatteEnhetsregisteret ?? 'ukjent'})[^brreg-northern-lights-jv][^brreg-northern-lights-stavanger].
- **Vedtektsfestet formål:** ${(p.vedtektsfestetFormaal || []).join(' ')}[^brreg-northern-lights-jv].
- **Driftsavdeling i Øygarden (underenhet):** **${r.navn}** (org.nr. **${r.organisasjonsnummer}**), oppstartsdato **${r.oppstartsdato}**, beliggenhetsadresse **${r.beliggenhetsadresse?.adresse?.join(', ')}, ${r.beliggenhetsadresse?.postnummer} ${r.beliggenhetsadresse?.poststed}** (${r.beliggenhetsadresse?.kommune}, kommunenr. ${r.beliggenhetsadresse?.kommunenummer})[^brreg-northern-lights-rong].
- **Avdeling i Stavanger (underenhet):** **${s.navn}** (org.nr. **${s.organisasjonsnummer}**), oppstartsdato **${s.oppstartsdato}**, beliggenhetsadresse ${s.beliggenhetsadresse?.adresse?.join(', ')}, ${s.beliggenhetsadresse?.postnummer} ${s.beliggenhetsadresse?.poststed}[^brreg-northern-lights-stavanger].

## Fysisk lokalisering, matrikkel og terrengdata (Kartverket)
- **Vegadresse og matrikkel:** **${a.adressetekst}**, ${a.postnummer} ${a.poststed}, ${a.kommunenavn} (kommunenr. ${a.kommunenummer}), **gårdsnummer ${a.gardsnummer} / bruksnummer ${a.bruksnummer}**[^kartverket-adresse-oygarden].
- **Koordinater (EPSG:4258):** ${lat.toFixed(6)}° N, ${lon.toFixed(6)}° Ø[^kartverket-adresse-oygarden].
- **Registrerte bygninger i nærområdet (Matrikkelen WFS):** ${members.length} bygningspunkter innenfor søkeutsnittet; nærmeste registrerte bygning har bygningsnummer **${targetBldg.bygningsnummer}** (bygningstype **${targetBldg.bygningstype}**, status **${targetBldg.bygningsstatus}**, næringsgruppe **${targetBldg.naringsgruppe ?? 'ikke oppgitt'}**, kulturminne: ${targetBldg.harKulturminne}, koordinater ${targetBldg.lat.toFixed(6)}° N, ${targetBldg.lon.toFixed(6)}° Ø)[^kartverket-wfs-bygning-oygarden].
- **Høyde- og terrengdata (Kartverket LiDAR 1 m):** Ved bygningspunkt ${targetBldg.bygningsnummer} er terrenghøyden (**DTM1**) **${dtmPt.z.toFixed(2)} moh.** (terrengtype: ${dtmPt.terreng ?? 'land'})[^kartverket-dtm1-oygarden] og overflatehøyden (**DOM1**) **${domPt.z.toFixed(2)} moh.**[^kartverket-dom1-oygarden], som gir en estimert bygnings-/konstruksjonshøyde (**DOM1 − DTM1**) på omtrent **${roofHeight} m** over terreng[^kartverket-dtm1-oygarden][^kartverket-dom1-oygarden].

[^brreg-northern-lights-jv]: Brønnøysundregistrene — Enhetsregisteret: NORTHERN LIGHTS JV DA (926 655 779)
[^brreg-northern-lights-rong]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^brreg-northern-lights-stavanger]: Brønnøysundregistrene — Underenhet: NORTHERN LIGHTS JV DA AVD STAVANGER (926 692 283)
[^kartverket-adresse-oygarden]: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden
[^kartverket-wfs-bygning-oygarden]: Kartverket Matrikkelen Bygningspunkt WFS — Industriområde Ljøsøyvegen 97
[^kartverket-dtm1-oygarden]: Kartverket Høydedata DTM1 — Terrenghøyde ved bygningspunkt ${targetBldg.bygningsnummer}
[^kartverket-dom1-oygarden]: Kartverket Høydedata DOM1 — Overflatehøyde ved bygningspunkt ${targetBldg.bygningsnummer}
`;

  fs.mkdirSync(REFS_DIR, { recursive: true });
  const outPath = path.join(REFS_DIR, 'northern-lights-entity-site.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return outPath;
}

async function syncLovdataCo2() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const archiveName = 'gjeldende-sentrale-forskrifter.tar.bz2';
  const archiveUrl = `https://api.lovdata.no/v1/publicData/get/${archiveName}`;
  const archivePath = path.join(CACHE_DIR, archiveName);

  if (!fs.existsSync(archivePath) || fs.statSync(archivePath).size < 100000) {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${archiveUrl}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(archivePath, buf);
  }

  // List archive entries and search for CO2-lagringsforskriften (2014-12-05-1517) by listing and inspecting title
  const listOut = execFileSync('tar', ['-tjf', archivePath], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const entries = listOut.split(/\r?\n/).filter((e) => e.endsWith('.xml'));

  // Extract candidate 2014 regulations or search directly by title
  const extractDir = path.join(CACHE_DIR, 'lovdata-co2');
  fs.mkdirSync(extractDir, { recursive: true });

  // Narrow by 20141205 first if present, else scan 2014
  let candidates = entries.filter((e) => e.includes('20141205'));
  if (candidates.length === 0) candidates = entries.filter((e) => e.includes('2014'));

  let matchedEntry = null;
  let matchedXml = null;
  let matchedTitle = null;

  for (const entry of candidates) {
    execFileSync('tar', ['-xjf', archivePath, '-C', extractDir, entry]);
    const xml = fs.readFileSync(path.join(extractDir, entry), 'utf8');
    const titleMatch = xml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? stripTags(titleMatch[1]) : '';
    if (/lagring av CO2|CO2-lagringsforskriften/i.test(title)) {
      matchedEntry = entry;
      matchedXml = xml;
      matchedTitle = title;
      break;
    }
  }

  if (!matchedEntry || !matchedXml) {
    throw new Error('Could not locate CO2-lagringsforskriften by <title> in Lovdata archive');
  }

  // Extract key sections (Kapittel 1, 4, 5, 6, 7 - formål, utnyttelsestillatelse, transport, lagring, overvåking)
  const articles = [...matchedXml.matchAll(/<article[^>]*class="legalArticle"[^>]*>([\s\S]*?)<\/article>/gi)]
    .map((m) => stripTags(m[1]))
    .filter((t) => t.length > 20);

  if (articles.length === 0) {
    throw new Error('0 <article class="legalArticle"> elements matched in CO2-lagringsforskriften XML');
  }

  // Keep concise high-signal excerpt within ~9,500 chars on complete article boundaries
  const selected = [];
  let totalChars = 0;
  const maxChars = 9500;
  for (const art of articles) {
    if (totalChars + art.length + 4 > maxChars) break;
    selected.push(art);
    totalChars += art.length + 4;
  }

  const sourceUrl = `${archiveUrl}#${matchedEntry}`;
  const md = `---
type: Reference
title: "${matchedTitle.replace(/"/g, '\\"')}"
description: "Gjeldende norsk forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen (Lovdata åpne data)."
tags: [co2-lagringsforskriften, lovdata, ccs, kontinentalsokkelen, regulering]
status: stable
x-okstudio-license: "NLOD 2.0 (Lovdata åpne data)"
generated:
  by: northern-lights-open-data-sync/1.0
  at: "${NOW_ISO}"
verified:
  - by: northern-lights-open-data-sync/1.0
    at: "${NOW_ISO}"
stale_after: "${STALE_ISO}"
sources:
  - id: lovdata-co2-lagringsforskriften
    resource: "${sourceUrl}"
    title: "${matchedTitle.replace(/"/g, '\\"')}"
    mime_type: application/xml
    retrieved_at: "${NOW_ISO}"
---

# ${matchedTitle}

Utdrag av gjeldende bestemmelser hentet fra Lovdatas åpne offentlige datasett (\`${matchedEntry}\`)[^lovdata-co2-lagringsforskriften].

## Authoritative Content

${selected.join('\n\n')}

[^lovdata-co2-lagringsforskriften]: ${matchedTitle}
`;

  fs.mkdirSync(REFS_DIR, { recursive: true });
  const outPath = path.join(REFS_DIR, 'co2-lagringsforskriften.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return outPath;
}

async function syncAll() {
  const results = [];
  results.push(await syncEntityAndSite());
  results.push(await syncLovdataCo2());
  return results;
}

async function handleToolCall(name) {
  if (name === 'sync_all') {
    const files = await syncAll();
    return `Synced ${files.length} reference files:\n${files.join('\n')}`;
  }
  throw new Error(`Unknown tool: ${name}`);
}

if (process.argv.includes('--sync')) {
  const files = await syncAll();
  console.log(`Synced:\n${files.join('\n')}`);
  process.exit(0);
}

let useContentLengthFraming = false, rawBuffer = Buffer.alloc(0);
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
