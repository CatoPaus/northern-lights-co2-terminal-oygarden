#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REF_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');

const SERVER_INFO = { name: 'northern-lights-open-data-mcp', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_all_references',
    description: 'Sync Lovdata (CO2-lagringsforskriften, Storulykkeforskriften) and Brreg + Kartverket Geonorge (Northern Lights JV DA & Øygarden site) into workspace/bundle/references/*.md.',
    inputSchema: { type: 'object', properties: {} },
  },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    data: await res.json(),
    lastModified: res.headers.get('last-modified') || undefined,
    url,
  };
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    text: await res.text(),
    lastModified: res.headers.get('last-modified') || undefined,
    url,
  };
}

function htmlToCleanMarkdown(html, maxChars = 6000) {
  // Convert HTML tables to Markdown pipe rows first
  let s = html.replace(/<table[\s\S]*?<\/table>/gi, (tbl) => {
    const rows = [...tbl.matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => {
      const cells = [...m[0].matchAll(/<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((c) =>
        c[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      );
      return cells.length ? `| ${cells.join(' | ')} |` : '';
    }).filter(Boolean);
    if (rows.length > 1) {
      const colCount = (rows[0].match(/\|/g) || []).length - 1;
      rows.splice(1, 0, `| ${Array(Math.max(1, colCount)).fill('---').join(' | ')} |`);
    }
    return `\n${rows.join('\n')}\n`;
  });

  // Preserve headings and paragraphs
  s = s
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, lvl, txt) => `\n\n${'#'.repeat(Math.min(4, Number(lvl) + 1))} ${txt.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, txt) => `\n- ${txt.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`)
    .replace(/<\/(?:p|div|section|article|tr)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Truncate at complete paragraph boundary
  if (s.length <= maxChars) return s;
  const paragraphs = s.split('\n\n');
  let out = '';
  for (const p of paragraphs) {
    const candidate = out ? `${out}\n\n${p}` : p;
    if (candidate.length > maxChars) break;
    out = candidate;
  }
  // Drop trailing unpunctuated heading
  const lines = out.split('\n');
  while (lines.length > 1 && /^#{1,6}\s+/.test(lines[lines.length - 1].trim())) {
    lines.pop();
  }
  return lines.join('\n').trim();
}

async function ensureLovdataArchive(filename) {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, filename);
  const extractDir = path.join(CACHE_DIR, filename.replace(/\.tar\.bz2$/, ''));
  const url = `https://api.lovdata.no/v1/publicData/get/${filename}`;
  let exists = false;
  try {
    const st = await fs.stat(archivePath);
    exists = st.size > 10000;
  } catch {}
  if (!exists) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }
  let hasExtracted = false;
  try {
    const entries = await fs.readdir(extractDir);
    hasExtracted = entries.length > 10;
  } catch {}
  if (!hasExtracted) {
    await fs.mkdir(extractDir, { recursive: true });
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }
  return { url, extractDir };
}

async function findLovdataRecordByTitle(extractDir, titleRegex) {
  const entries = await fs.readdir(extractDir, { recursive: true });
  for (const rel of entries) {
    const relStr = String(rel).replace(/\\/g, '/');
    if (!relStr.endsWith('.xml')) continue;
    const full = path.join(extractDir, relStr);
    const content = await fs.readFile(full, 'utf8');
    const titleMatch = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
    if (title && titleRegex.test(title)) {
      return { entryName: relStr, title, content };
    }
  }
  throw new Error(`No Lovdata XML record matched ${titleRegex} in ${extractDir}`);
}

function extractLovdataSections(xml, sectionNumbers, maxChars = 6000) {
  // Match <article class="legalArticle" ...> blocks
  const articles = [...xml.matchAll(/<article[^>]*class="[^"]*legalArticle[^"]*"[^>]*>[\s\S]*?<\/article>/gi)].map((m) => m[0]);
  if (articles.length === 0) {
    throw new Error('Zero <article class="legalArticle"> elements found in Lovdata XML');
  }
  const picked = [];
  for (const art of articles) {
    const hdr = art.match(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>/i);
    const hdrText = hdr ? hdr[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
    const matched = sectionNumbers.some((sec) => {
      const re = new RegExp(`§\\s*${sec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![-\\d])`, 'i');
      return re.test(hdrText);
    });
    if (matched) picked.push(art);
  }
  if (picked.length === 0) {
    throw new Error(`Zero Lovdata sections matched [${sectionNumbers.join(', ')}]`);
  }
  let out = '';
  for (const art of picked) {
    const md = htmlToCleanMarkdown(art, maxChars);
    const candidate = out ? `${out}\n\n${md}` : md;
    if (candidate.length > maxChars && out) break;
    out = candidate;
  }
  return out;
}

async function syncLovdataReferences() {
  const now = new Date().toISOString();
  const staleAfter = new Date(Date.now() + 90 * 24 * 3600 * 1000).toISOString();
  const { url: archiveUrl, extractDir } = await ensureLovdataArchive('gjeldende-sentrale-forskrifter.tar.bz2');

  // 1. CO2-lagringsforskriften
  const co2Rec = await findLovdataRecordByTitle(
    extractDir,
    /utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2/i
  );
  const co2Body = extractLovdataSections(
    co2Rec.content,
    ['1-1', '1-2', '1-3', '1-5', '1-6', '4-1', '4-4', '5-1', '5-4', '5-5', '8-1', '9-1'],
    6200
  );
  const co2Md = `---
type: Reference
title: "${co2Rec.title.replace(/"/g, '\\"')}"
description: "Konsolidert norsk forskrift om utnyttelse av undersjøiske reservoarer på kontinentalsokkelen til lagring av CO2 og om transport av CO2 på kontinentalsokkelen (utvalgte kjerneparagrafer fra Lovdata Åpne Data)."
tags:
  - co2-lagringsforskriften
  - lovdata
  - ccs
  - norsk-regelverk
status: stable
x-okstudio-license: "NLOD 2.0"
generated:
  by: northern-lights-open-data-sync/1.0
  at: "${now}"
verified:
  - by: northern-lights-open-data-sync/1.0
    at: "${now}"
stale_after: "${staleAfter}"
sources:
  - id: lovdata-co2-lagringsforskriften
    resource: "${archiveUrl}#${co2Rec.entryName}"
    title: "${co2Rec.title.replace(/"/g, '\\"')} (Lovdata Åpne Data, NLOD 2.0)"
    mime_type: application/xml
    retrieved_at: "${now}"
---

# ${co2Rec.title}

Kilde: Lovdata Åpne Data (\`${co2Rec.entryName}\`, NLOD 2.0) [^lovdata-co2-lagringsforskriften].

${co2Body}

[^lovdata-co2-lagringsforskriften]: ${co2Rec.title} (Lovdata Åpne Data, NLOD 2.0)
`;
  await fs.writeFile(path.join(REF_DIR, 'co2-lagringsforskriften.md'), co2Md, 'utf8');

  // 2. Storulykkeforskriften
  const storRec = await findLovdataRecordByTitle(
    extractDir,
    /forebygge og begrense konsekvensene av storulykker i virksomheter der farlige kjemikalier forekommer/i
  );
  const storBody = extractLovdataSections(
    storRec.content,
    ['1', '2', '3', '5', '7', '10'],
    5500
  );
  const storMd = `---
type: Reference
title: "${storRec.title.replace(/"/g, '\\"')}"
description: "Konsolidert norsk storulykkeforskrift (utvalgte kjerneparagrafer om virkeområde, meldeplikt, sikkerhetsrapport og beredskap fra Lovdata Åpne Data)."
tags:
  - storulykkeforskriften
  - lovdata
  - sikkerhet
  - dsb
status: stable
x-okstudio-license: "NLOD 2.0"
generated:
  by: northern-lights-open-data-sync/1.0
  at: "${now}"
verified:
  - by: northern-lights-open-data-sync/1.0
    at: "${now}"
stale_after: "${staleAfter}"
sources:
  - id: lovdata-storulykkeforskriften
    resource: "${archiveUrl}#${storRec.entryName}"
    title: "${storRec.title.replace(/"/g, '\\"')} (Lovdata Åpne Data, NLOD 2.0)"
    mime_type: application/xml
    retrieved_at: "${now}"
---

# ${storRec.title}

Kilde: Lovdata Åpne Data (\`${storRec.entryName}\`, NLOD 2.0) [^lovdata-storulykkeforskriften].

${storBody}

[^lovdata-storulykkeforskriften]: ${storRec.title} (Lovdata Åpne Data, NLOD 2.0)
`;
  await fs.writeFile(path.join(REF_DIR, 'storulykkeforskriften.md'), storMd, 'utf8');
  return [co2Rec.entryName, storRec.entryName];
}

async function syncEntityAndSiteReference() {
  const now = new Date().toISOString();
  const staleAfter = new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString();

  // 1. Brreg Enhetsregisteret: Parent + Sub-unit (Avd Rong)
  const parentUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/926655779';
  const subUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/935493161';
  const [parentRes, subRes] = await Promise.all([fetchJson(parentUrl), fetchJson(subUrl)]);
  const parent = parentRes.data;
  const sub = subRes.data;

  // 2. Geonorge Adresse API
  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97&kommunenummer=4626';
  const addrRes = await fetchJson(addrUrl);
  const addr = addrRes.data?.adresser?.[0];
  if (!addr) throw new Error('No Geonorge address returned for Ljøsøyvegen 97, Øygarden');
  const addrLat = addr.representasjonspunkt.lat;
  const addrLon = addr.representasjonspunkt.lon;

  // 3. Matrikkelen Bygningspunkt WFS around Ljøsøyvegen 97
  const padLon = 0.004;
  const padLat = 0.0025;
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=${(addrLon - padLon).toFixed(5)},${(addrLat - padLat).toFixed(5)},${(addrLon + padLon).toFixed(5)},${(addrLat + padLat).toFixed(5)},CRS:84&count=25`;
  const wfsRes = await fetchText(wfsUrl);
  const members = [...wfsRes.text.matchAll(/<wfs:member>([\s\S]*?)<\/wfs:member>/gi)].map((m) => m[1]);
  const buildings = members.map((xml) => {
    const get = (tag) => {
      const m = xml.match(new RegExp(`<app:${tag}>([^<]+)</app:${tag}>`, 'i'));
      return m ? m[1].trim() : null;
    };
    const posM = xml.match(/<gml:pos>([^<]+)<\/gml:pos>/i);
    const [lat, lon] = posM ? posM[1].trim().split(/\s+/).map(Number) : [null, null];
    return {
      bygningsnummer: get('bygningsnummer'),
      bygningstype: get('bygningstype'),
      bygningsstatus: get('bygningsstatus'),
      naringsgruppe: get('naringsgruppe'),
      harKulturminne: get('harKulturminne'),
      lat,
      lon,
      dist: lat != null && lon != null ? Math.hypot(lat - addrLat, (lon - addrLon) * Math.cos(addrLat * Math.PI / 180)) : 999,
    };
  }).filter((b) => b.bygningsnummer && b.lat != null).sort((a, b) => a.dist - b.dist);

  // Pick closest building point with distinct DOM > DTM, falling back to closest building
  let sampleLat = buildings[0]?.lat ?? addrLat;
  let sampleLon = buildings[0]?.lon ?? addrLon;
  let dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${sampleLat}&ost=${sampleLon}`;
  let domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${sampleLat}&ost=${sampleLon}`;
  let [dtmRes, domRes] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);
  let dtmPt = dtmRes.data?.punkter?.[0];
  let domPt = domRes.data?.punkter?.[0];

  // If DOM == DTM on closest point, test up to 5 closest buildings for a roof height > 1m
  if (dtmPt && domPt && Math.abs((domPt.z ?? 0) - (dtmPt.z ?? 0)) < 0.5) {
    for (const b of buildings.slice(1, 6)) {
      const tDtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${b.lat}&ost=${b.lon}`;
      const tDomUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${b.lat}&ost=${b.lon}`;
      const [r1, r2] = await Promise.all([fetchJson(tDtmUrl), fetchJson(tDomUrl)]);
      const p1 = r1.data?.punkter?.[0];
      const p2 = r2.data?.punkter?.[0];
      if (p1?.z != null && p2?.z != null && (p2.z - p1.z) >= 1.0) {
        sampleLat = b.lat;
        sampleLon = b.lon;
        dtmUrl = tDtmUrl;
        domUrl = tDomUrl;
        dtmPt = p1;
        domPt = p2;
        break;
      }
    }
  }

  if (!dtmPt || !domPt || dtmPt.z == null || domPt.z == null || dtmPt.z === domPt.z) {
    throw new Error(`DTM1 (${dtmPt?.z}) and DOM1 (${domPt?.z}) elevation responses did not return distinct elevations`);
  }
  const roofHeightM = (domPt.z - dtmPt.z).toFixed(2);

  const md = `---
type: Reference
title: "Northern Lights JV DA og landanlegget i Øygarden (Brreg og Kartverket)"
description: "Offisielle enhetsdata fra Brønnøysundregistrene for Northern Lights JV DA (org.nr. 926655779) og underenheten på Rong (org.nr. 935493161), samt matrikkel-, bygnings- og høydedata (DTM1/DOM1) fra Kartverket for Ljøsøyvegen 97, Øygarden."
tags:
  - northern-lights-jv-da
  - brreg
  - kartverket
  - oygarden
  - matrikkel
status: stable
x-okstudio-license: "NLOD 2.0 / CC BY 4.0 (Kartverket)"
generated:
  by: northern-lights-open-data-sync/1.0
  at: "${now}"
verified:
  - by: northern-lights-open-data-sync/1.0
    at: "${now}"
stale_after: "${staleAfter}"
sources:
  - id: brreg-northern-lights-jv-da
    resource: "${parentUrl}"
    title: "Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA (926655779)"
    mime_type: application/json
    retrieved_at: "${now}"
  - id: brreg-northern-lights-avd-rong
    resource: "${subUrl}"
    title: "Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA AVD RONG (935493161)"
    mime_type: application/json
    retrieved_at: "${now}"
  - id: kartverket-adresse-ljosoyvegen-97
    resource: "${addrUrl}"
    title: "Kartverket Geonorge Adresse-API: Ljøsøyvegen 97, 5337 Rong (Øygarden 4626)"
    mime_type: application/json
    retrieved_at: "${now}"
  - id: kartverket-wfs-bygningspunkt
    resource: "${wfsUrl}"
    title: "Kartverket Matrikkelen Bygningspunkt WFS 2.0 (Ljøsøyvegen 97 / Naturgassparken)"
    mime_type: application/xml
    retrieved_at: "${now}"
  - id: kartverket-hoydedata-dtm1
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata DTM1 (Digital terrengmodell 1 m)"
    mime_type: application/json
    retrieved_at: "${now}"
  - id: kartverket-hoydedata-dom1
    resource: "${domUrl}"
    title: "Kartverket Høydedata DOM1 (Digital overflatemodell 1 m)"
    mime_type: application/json
    retrieved_at: "${now}"
---

# Northern Lights JV DA og landanlegget i Øygarden

## 1. Foretaks- og underenhetsdata (Brønnøysundregistrene)

- **Hovedenhet:** ${parent.navn} (org.nr. \`${parent.organisasjonsnummer}\`), organisasjonsform \`${parent.organisasjonsform?.kode}\` (${parent.organisasjonsform?.beskrivelse}) [^brreg-northern-lights-jv-da].
- **Stiftelsesdato:** ${parent.stiftelsesdato}, registrert i Enhetsregisteret ${parent.registreringsdatoEnhetsregisteret} [^brreg-northern-lights-jv-da].
- **Næringskode:** \`${parent.naeringskode1?.kode}\` — ${parent.naeringskode1?.beskrivelse} [^brreg-northern-lights-jv-da].
- **Antall ansatte (hovedenhet):** ${parent.antallAnsatte ?? 'Ikke oppgitt'} [^brreg-northern-lights-jv-da].
- **Forretningsadresse:** ${(parent.forretningsadresse?.adresse || []).join(', ')}, ${parent.forretningsadresse?.postnummer} ${parent.forretningsadresse?.poststed} (${parent.forretningsadresse?.kommune}, kommunenr. ${parent.forretningsadresse?.kommunenummer}) [^brreg-northern-lights-jv-da].
- **Vedtektsfestet formål:** ${(parent.vedtektsfestetFormaal || []).join(' ')} [^brreg-northern-lights-jv-da].
- **Underenhet på landanlegget (Øygarden):** ${sub.navn} (org.nr. \`${sub.organisasjonsnummer}\`, oppstartsdato ${sub.oppstartsdato}), beliggenhetsadresse **${(sub.beliggenhetsadresse?.adresse || []).join(', ')}, ${sub.beliggenhetsadresse?.postnummer} ${sub.beliggenhetsadresse?.poststed}** (${sub.beliggenhetsadresse?.kommune}, kommunenr. ${sub.beliggenhetsadresse?.kommunenummer}) [^brreg-northern-lights-avd-rong].

## 2. Fysisk lokalisering, matrikkel, bygninger og terreng (Kartverket)

- **Offisiell vegadresse:** ${addr.adressetekst}, ${addr.postnummer} ${addr.poststed} (${addr.kommunenavn}, kommunenr. ${addr.kommunenummer}) [^kartverket-adresse-ljosoyvegen-97].
- **Matrikkelidentifikasjon:** Gnr. ${addr.gardsnummer}, Bnr. ${addr.bruksnummer} (adresse-ID \`${addr.adresseid}\`) [^kartverket-adresse-ljosoyvegen-97].
- **Representasjonspunkt (EPSG:4258):** Breddegrad \`${addrLat.toFixed(6)}° N\`, lengdegrad \`${addrLon.toFixed(6)}° Ø\` [^kartverket-adresse-ljosoyvegen-97].
- **Registrerte bygningspunkter i nærområdet (Matrikkelen WFS):** ${buildings.length} registrerte bygninger i søkevinduet rundt Ljøsøyvegen 97 (nærmeste bygningsnr. \`${buildings[0]?.bygningsnummer ?? 'ukjent'}\`, bygningstype \`${buildings[0]?.bygningstype ?? 'ukjent'}\`, næringsgruppe \`${buildings[0]?.naringsgruppe ?? 'ukjent'}\`, kulturminne: ${buildings[0]?.harKulturminne ?? 'false'}) [^kartverket-wfs-bygningspunkt].
- **Høyde- og bygningsmassedata (LiDAR 1 m ved \`${sampleLat.toFixed(6)}° N, ${sampleLon.toFixed(6)}° Ø\`):**
  - Terrenghøyde (**DTM1**): **${dtmPt.z.toFixed(2)} moh.** (datakilde \`${dtmPt.datakilde || 'dtm1'}\`) [^kartverket-hoydedata-dtm1].
  - Overflatehøyde (**DOM1**): **${domPt.z.toFixed(2)} moh.** (datakilde \`${domPt.datakilde || 'dom1'}\`) [^kartverket-hoydedata-dom1].
  - Beregnet bygnings-/konstruksjonshøyde (**DOM1 − DTM1**): **${roofHeightM} m** over terreng [^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1].

[^brreg-northern-lights-jv-da]: Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA (926655779)
[^brreg-northern-lights-avd-rong]: Brønnøysundregistrene Enhetsregisteret: NORTHERN LIGHTS JV DA AVD RONG (935493161)
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Geonorge Adresse-API: Ljøsøyvegen 97, 5337 Rong (Øygarden 4626)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS 2.0 (Ljøsøyvegen 97 / Naturgassparken)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (Digital terrengmodell 1 m)
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (Digital overflatemodell 1 m)
`;
  await fs.writeFile(path.join(REF_DIR, 'northern-lights-jv-da-oygarden.md'), md, 'utf8');
  return { buildings: buildings.length, dtmZ: dtmPt.z, domZ: domPt.z, roofHeightM };
}

async function syncAll() {
  await fs.mkdir(REF_DIR, { recursive: true });
  const lovdata = await syncLovdataReferences();
  const site = await syncEntityAndSiteReference();
  console.error(`[northern-lights-open-data-mcp] Synced Lovdata (${lovdata.join(', ')}) + Brreg/Kartverket (buildings=${site.buildings}, DTM=${site.dtmZ}m, DOM=${site.domZ}m, roof=${site.roofHeightM}m)`);
  return { lovdata, site };
}

async function handleToolCall(name) {
  if (name === 'sync_all_references') {
    const res = await syncAll();
    return JSON.stringify(res, null, 2);
  }
  throw new Error(`Unknown tool: ${name}`);
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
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
