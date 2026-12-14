#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REF_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');

const SERVER_INFO = { name: 'norway-ccs-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_norway_ccs_references',
    description: 'Sync Norwegian CCS regulatory references (Lovdata) and Northern Lights Øygarden entity/site records (Brreg + Kartverket) into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function htmlTableToMarkdown(html) {
  return html.replace(/<table[\s\S]*?<\/table>/gi, (tableHtml) => {
    const rows = [];
    const trMatches = tableHtml.match(/<tr[\s\S]*?<\/tr>/gi) || [];
    for (const tr of trMatches) {
      const cells = [];
      const cellMatches = tr.match(/<(?:th|td)[\s\S]*?<\/(?:th|td)>/gi) || [];
      for (const cell of cellMatches) {
        const text = decodeHtmlEntities(cell.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
        cells.push(text.replace(/\|/g, '\\|'));
      }
      if (cells.length > 0) rows.push(cells);
    }
    if (rows.length === 0) return '';
    const colCount = Math.max(...rows.map((r) => r.length));
    const pad = (r) => [...r, ...Array(Math.max(0, colCount - r.length)).fill('')];
    const header = pad(rows[0]);
    const sep = Array(colCount).fill('---');
    const body = rows.slice(1).map((r) => `| ${pad(r).join(' | ')} |`);
    return `\n| ${header.join(' | ')} |\n| ${sep.join(' | ')} |\n${body.join('\n')}\n`;
  });
}

function stripTags(html) {
  return decodeHtmlEntities(
    htmlTableToMarkdown(html)
      .replace(/<(?:br|\/p|\/div|\/li|\/h[1-6])[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  );
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const lastMod = res.headers.get('last-modified');
  return { data: await res.json(), url: res.url || url, lastMod };
}

async function downloadAndExtractLovdata(archiveName, archiveUrl) {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, archiveName);
  const extractDir = path.join(CACHE_DIR, archiveName.replace(/\.tar\.bz2$/, ''));
  let lastMod = null;

  try {
    await fs.access(extractDir);
  } catch {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${archiveUrl}`);
    lastMod = res.headers.get('last-modified');
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
    await fs.mkdir(extractDir, { recursive: true });
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }
  return { extractDir, lastMod };
}

async function findXmlByTitle(dir, titleRegex) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = await findXmlByTitle(full, titleRegex);
      if (found) return found;
    } else if (entry.name.endsWith('.xml')) {
      const head = (await fs.readFile(full, 'utf8')).slice(0, 4000);
      const m = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (m) {
        const title = decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '').trim());
        if (titleRegex.test(title)) {
          return { fullPath: full, relPath: path.relative(dir, full).replace(/\\/g, '/'), title };
        }
      }
    }
  }
  return null;
}

function extractSections(xml, maxChars = 6000) {
  const articles = xml.match(/<article[^>]*class="[^"]*legalArticle[^"]*"[\s\S]*?<\/article>/gi) || [];
  if (articles.length === 0) {
    throw new Error('Zero <article class="legalArticle"> nodes matched in Lovdata XML');
  }
  const chunks = [];
  let total = 0;
  for (const art of articles) {
    const hMatch = art.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/i);
    const heading = hMatch ? stripTags(hMatch[1]) : '';
    const body = stripTags(art.replace(/<h[2-4][^>]*>[\s\S]*?<\/h[2-4]>/i, ''));
    const block = heading ? `### ${heading}\n\n${body}` : body;
    if (!block.trim()) continue;
    if (total + block.length + 2 > maxChars && chunks.length > 0) break;
    chunks.push(block);
    total += block.length + 2;
  }
  return chunks.join('\n\n');
}

async function syncEntityAndSite(nowIso, staleIso) {
  const subUrl = 'https://data.brreg.no/enhetsregisteret/api/underenheter/935493161';
  const mainUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/926655779';
  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?adressenavn=Lj%C3%B8s%C3%B8yvegen&nummer=97&kommunenummer=4626';

  const [subRes, mainRes, addrRes] = await Promise.all([
    fetchJson(subUrl),
    fetchJson(mainUrl),
    fetchJson(addrUrl),
  ]);

  const sub = subRes.data;
  const main = mainRes.data;
  const addr = addrRes.data?.adresser?.[0];
  if (!addr) throw new Error('Kartverket address lookup returned 0 results for Ljøsøyvegen 97');

  const lat = addr.representasjonspunkt.lat;
  const lon = addr.representasjonspunkt.lon;

  // Parcel building sweep via Kartverket Matrikkel Bygningspunkt WFS 2.0 (lon,lat CRS:84)
  const dLon = 0.004;
  const dLat = 0.0025;
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=${(lon - dLon).toFixed(6)},${(lat - dLat).toFixed(6)},${(lon + dLon).toFixed(6)},${(lat + dLat).toFixed(6)},CRS:84&count=20`;
  const wfsResp = await fetch(wfsUrl);
  if (!wfsResp.ok) throw new Error(`HTTP ${wfsResp.status} for Kartverket WFS`);
  const wfsXml = await wfsResp.text();

  const members = wfsXml.match(/<wfs:member>[\s\S]*?<\/wfs:member>/g) || [];
  const buildings = [];
  for (const m of members) {
    const idM = m.match(/<app:bygningsnummer>(\d+)<\/app:bygningsnummer>/);
    const typeM = m.match(/<app:bygningstype>(\d+)<\/app:bygningstype>/);
    const statusM = m.match(/<app:bygningsstatus>([^<]+)<\/app:bygningsstatus>/);
    const posM = m.match(/<gml:pos>([^<]+)<\/gml:pos>/);
    if (idM && posM) {
      const [bLat, bLon] = posM[1].trim().split(/\s+/).map(Number);
      buildings.push({
        bygningsnummer: idM[1],
        bygningstype: typeM ? typeM[1] : 'ukjent',
        bygningsstatus: statusM ? statusM[1] : 'ukjent',
        lat: bLat,
        lon: bLon,
      });
    }
  }

  // Pick a building point if available, else address coordinate
  const sampleLat = buildings[0]?.lat ?? lat;
  const sampleLon = buildings[0]?.lon ?? lon;

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${sampleLat}&ost=${sampleLon}`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${sampleLat}&ost=${sampleLon}`;
  const [dtmRes, domRes] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);

  const dtmPt = dtmRes.data?.punkter?.[0];
  const domPt = domRes.data?.punkter?.[0];
  if (!dtmPt || !domPt) throw new Error('Kartverket Hoydedata DTM/DOM returned empty punkter');
  if (dtmPt.datakilde === domPt.datakilde && dtmPt.z === domPt.z) {
    throw new Error('DTM and DOM responses were identical — verify datakilde path');
  }
  const roofHeight = (domPt.z != null && dtmPt.z != null) ? (domPt.z - dtmPt.z).toFixed(2) : null;

  const md = `---
type: Reference
title: "Northern Lights JV DA (Øygarden) — Enhetsregisteret, Matrikkel og Høydedata"
description: "Offisielle registerdata for Northern Lights JV DA (org.nr 926 655 779), underenhet avd. Rong (org.nr 935 493 161), matrikkeladresse Ljøsøyvegen 97 og terreng-/overflatehøyde (DTM/DOM) fra Brønnøysundregistrene og Kartverket."
tags:
  - northern-lights
  - brreg
  - kartverket
  - oygarden
  - ccs
status: stable
x-license: NLOD-2.0
generated:
  by: norway-ccs-open-data-sync/1.0
  at: "${nowIso}"
verified:
  - by: norway-ccs-open-data-sync/1.0
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: brreg-northern-lights-sub
    resource: "${subUrl}"
    title: "Brønnøysundregistrene — Underenhet NORTHERN LIGHTS JV DA AVD RONG (935 493 161)"
    mime_type: "application/json"
    retrieved_at: "${nowIso}"
  - id: brreg-northern-lights-main
    resource: "${mainUrl}"
    title: "Brønnøysundregistrene — Hovedenhet NORTHERN LIGHTS JV DA (926 655 779)"
    mime_type: "application/json"
    retrieved_at: "${nowIso}"
  - id: kartverket-adresse-ljosoyvegen-97
    resource: "${addrUrl}"
    title: "Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)"
    mime_type: "application/json"
    retrieved_at: "${nowIso}"
  - id: kartverket-wfs-bygningspunkt
    resource: "${wfsUrl}"
    title: "Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97-området"
    mime_type: "application/xml"
    retrieved_at: "${nowIso}"
  - id: kartverket-hoydedata-dtm1
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata DTM1 (terrenghøyde) — Northern Lights Øygarden"
    mime_type: "application/json"
    retrieved_at: "${nowIso}"
  - id: kartverket-hoydedata-dom1
    resource: "${domUrl}"
    title: "Kartverket Høydedata DOM1 (overflatehøyde) — Northern Lights Øygarden"
    mime_type: "application/json"
    retrieved_at: "${nowIso}"
---

# Northern Lights JV DA (Øygarden) — Offisielle register- og stedsdata

## 1. Juridisk enhet og underenhet (Brønnøysundregistrene)

- **Underenhet (anlegg i Øygarden):** ${sub.navn} (org.nr \`${sub.organisasjonsnummer}\`, form \`${sub.organisasjonsform?.kode}\`)[^brreg-northern-lights-sub].
  - **Beliggenhetsadresse:** ${sub.beliggenhetsadresse?.adresse?.join(', ')}, ${sub.beliggenhetsadresse?.postnummer} ${sub.beliggenhetsadresse?.poststed}, ${sub.beliggenhetsadresse?.kommune} (kommunenummer \`${sub.beliggenhetsadresse?.kommunenummer}\`)[^brreg-northern-lights-sub].
  - **Næringskode:** \`${sub.naeringskode1?.kode}\` — ${sub.naeringskode1?.beskrivelse}[^brreg-northern-lights-sub].
  - **Oppstartsdato (underenhet):** ${sub.oppstartsdato} (registrert i Enhetsregisteret ${sub.registreringsdatoEnhetsregisteret})[^brreg-northern-lights-sub].
- **Hovedenhet (eier/operatør):** ${main.navn} (org.nr \`${main.organisasjonsnummer}\`, form \`${main.organisasjonsform?.kode}\` — ${main.organisasjonsform?.beskrivelse})[^brreg-northern-lights-main].
  - **Forretningsadresse:** ${main.forretningsadresse?.adresse?.join(', ')}, ${main.forretningsadresse?.postnummer} ${main.forretningsadresse?.poststed}[^brreg-northern-lights-main].
  - **Stiftelsesdato:** ${main.stiftelsesdato} | **Registrert antall ansatte:** ${main.antallAnsatte} (oppdatert ${main.registreringsdatoAntallAnsatteEnhetsregisteret})[^brreg-northern-lights-main].
  - **Vedtektsfestet formål:** ${(main.vedtektsfestetFormaal || []).join(' ')}[^brreg-northern-lights-main].

## 2. Matrikkeladresse, bygninger og terreng-/overflatehøyde (Kartverket)

- **Vegadresse og matrikkel:** ${addr.adressetekst}, ${addr.postnummer} ${addr.poststed}, ${addr.kommunenavn} (gnr \`${addr.gardsnummer}\`, bnr \`${addr.bruksnummer}\`, representasjonspunkt \`${lat.toFixed(6)}° N, ${lon.toFixed(6)}° Ø\` i \`EPSG:4258\`)[^kartverket-adresse-ljosoyvegen-97].
- **Registrerte bygningspunkter i nærområdet (WFS):** ${buildings.length} registrerte bygningspunkter returnert i søkevinduet rundt Ljøsøyvegen 97 (eksempelpunkt bygningsnummer \`${buildings[0]?.bygningsnummer ?? 'ingen'}\`, bygningstype \`${buildings[0]?.bygningstype ?? 'ukjent'}\`, status \`${buildings[0]?.bygningsstatus ?? 'ukjent'}\`)[^kartverket-wfs-bygningspunkt].
- **Høydedata (LiDAR DTM1 vs. DOM1 ved \`${sampleLat.toFixed(6)}° N, ${sampleLon.toFixed(6)}° Ø\`):**
  - **Terrenghøyde (DTM1):** \`${dtmPt.z} moh.\` (datakilde \`${dtmPt.datakilde}\`, terrengtype \`${dtmPt.terreng}\`)[^kartverket-hoydedata-dtm1].
  - **Overflatehøyde (DOM1):** \`${domPt.z} moh.\` (datakilde \`${domPt.datakilde}\`)[^kartverket-hoydedata-dom1].
  - **Beregnet bygnings-/objekthøyde (DOM1 − DTM1):** \`${roofHeight} m\` over terreng[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

[^brreg-northern-lights-sub]: Brønnøysundregistrene — Underenhet NORTHERN LIGHTS JV DA AVD RONG (935 493 161)
[^brreg-northern-lights-main]: Brønnøysundregistrene — Hovedenhet NORTHERN LIGHTS JV DA (926 655 779)
[^kartverket-adresse-ljosoyvegen-97]: Kartverket Adressesøk — Ljøsøyvegen 97, 5337 Rong, Øygarden (gnr 241 / bnr 194)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Ljøsøyvegen 97-området
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (terrenghøyde) — Northern Lights Øygarden
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (overflatehøyde) — Northern Lights Øygarden
`;

  await fs.writeFile(path.join(REF_DIR, 'northern-lights-oygarden-site.md'), md, 'utf8');
  return 'northern-lights-oygarden-site.md';
}

async function syncLovdataRegulation(archiveName, archiveUrl, titleRegex, slug, sourceId, tags, nowIso, staleIso) {
  const { extractDir } = await downloadAndExtractLovdata(archiveName, archiveUrl);
  const found = await findXmlByTitle(extractDir, titleRegex);
  if (!found) throw new Error(`Could not find Lovdata XML matching ${titleRegex} in ${archiveName}`);
  const xml = await fs.readFile(found.fullPath, 'utf8');
  const excerpt = extractSections(xml, 5500);
  const resourceUrl = `${archiveUrl}#${found.relPath}`;

  const md = `---
type: Reference
title: "${found.title.replace(/"/g, '\\"')}"
description: "Utdrag av gjeldende norsk regelverk hentet fra Lovdatas åpne offentlige datasett (NLOD 2.0)."
tags:
${tags.map((t) => `  - ${t}`).join('\n')}
status: stable
x-license: NLOD-2.0
generated:
  by: norway-ccs-open-data-sync/1.0
  at: "${nowIso}"
verified:
  - by: norway-ccs-open-data-sync/1.0
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: ${sourceId}
    resource: "${resourceUrl}"
    title: "${found.title.replace(/"/g, '\\"')} (Lovdata offentlige data)"
    mime_type: "application/xml"
    retrieved_at: "${nowIso}"
---

# ${found.title}

Kilde: Lovdata offentlige data (\`${found.relPath}\`)[^${sourceId}].

${excerpt}

[^${sourceId}]: ${found.title} (Lovdata offentlige data)
`;

  await fs.writeFile(path.join(REF_DIR, `${slug}.md`), md, 'utf8');
  return `${slug}.md`;
}

async function syncAll() {
  await fs.mkdir(REF_DIR, { recursive: true });
  const now = new Date();
  const nowIso = now.toISOString();
  const stale = new Date(now.getTime() + 180 * 24 * 3600 * 1000);
  const staleIso = stale.toISOString();

  const results = [];
  results.push(await syncEntityAndSite(nowIso, staleIso));

  const forskriftUrl = 'https://api.lovdata.no/v1/publicData/get/gjeldende-sentrale-forskrifter.tar.bz2';
  results.push(
    await syncLovdataRegulation(
      'gjeldende-sentrale-forskrifter.tar.bz2',
      forskriftUrl,
      /lagring av CO2/i,
      'co2-lagringsforskriften',
      'lovdata-co2-lagringsforskriften',
      ['lovdata', 'co2-lagring', 'kontinentalsokkelen', 'regelverk'],
      nowIso,
      staleIso
    )
  );
  results.push(
    await syncLovdataRegulation(
      'gjeldende-sentrale-forskrifter.tar.bz2',
      forskriftUrl,
      /storulykkeforskriften/i,
      'storulykkeforskriften',
      'lovdata-storulykkeforskriften',
      ['lovdata', 'storulykkeforskriften', 'hms', 'sikkerhet'],
      nowIso,
      staleIso
    )
  );
  return results;
}

if (process.argv.includes('--sync')) {
  const files = await syncAll();
  console.log('Synced references:', files.join(', '));
  process.exit(0);
}

let useContentLengthFraming = false;
let rawBuffer = Buffer.alloc(0);
const sendRpc = (obj) => {
  const json = JSON.stringify(obj);
  process.stdout.write(
    useContentLengthFraming
      ? `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`
      : `${json}\n`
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
        result: {
          protocolVersion: String(params?.protocolVersion || '2024-11-05'),
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      });
    }
    if (method === 'ping') return sendRpc({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return sendRpc({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    if (method === 'tools/call') {
      const files = await syncAll();
      return sendRpc({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: `Synced: ${files.join(', ')}` }] },
      });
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
