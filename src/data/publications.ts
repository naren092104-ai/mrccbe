export interface PublicationRecord {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
}

export const TOTAL_PUBLICATIONS_COUNT = 409;

/**
 * Institutional publication registry.
 * Detailed publication records are being updated and verified for import.
 * Do not populate with placeholder or fictional records.
 * Supports future drop-in JSON or CSV imports matching PublicationRecord.
 */
export const INITIAL_PUBLICATIONS: PublicationRecord[] = [];

export const PUBLICATION_CSV_HEADERS = [
  'title',
  'authors',
  'journal',
  'year',
  'volume',
  'issue',
  'pages',
  'doi',
  'url',
] as const;

export const PUBLICATION_CSV_TEMPLATE =
  PUBLICATION_CSV_HEADERS.join(',') + '\n';

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function parsePublicationsCsv(csvText: string): PublicationRecord[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().trim());
  const indexOf = (name: string) => headers.indexOf(name);

  const titleIdx = indexOf('title');
  const authorsIdx = indexOf('authors');
  const journalIdx = indexOf('journal');
  const yearIdx = indexOf('year');

  if (titleIdx === -1 || authorsIdx === -1 || journalIdx === -1 || yearIdx === -1) {
    throw new Error(
      'CSV must include required columns: title, authors, journal, year.'
    );
  }

  const volumeIdx = indexOf('volume');
  const issueIdx = indexOf('issue');
  const pagesIdx = indexOf('pages');
  const doiIdx = indexOf('doi');
  const urlIdx = indexOf('url');

  const records: PublicationRecord[] = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    const title = cols[titleIdx] ?? '';
    const authors = cols[authorsIdx] ?? '';
    const journal = cols[journalIdx] ?? '';
    const year = Number.parseInt(cols[yearIdx] ?? '', 10);

    if (!title || !journal || Number.isNaN(year)) {
      continue;
    }

    const doi = doiIdx >= 0 ? cols[doiIdx] || undefined : undefined;
    const rawUrl = urlIdx >= 0 ? cols[urlIdx] || undefined : undefined;
    const safeUrl =
      rawUrl && /^https?:\/\//i.test(rawUrl)
        ? rawUrl
        : doi
          ? `https://doi.org/${doi.replace(/^https?:\/\/doi\.org\//i, '')}`
          : undefined;

    records.push({
      id: `pub-${year}-${i}`,
      title,
      authors,
      journal,
      year,
      volume: volumeIdx >= 0 ? cols[volumeIdx] || undefined : undefined,
      issue: issueIdx >= 0 ? cols[issueIdx] || undefined : undefined,
      pages: pagesIdx >= 0 ? cols[pagesIdx] || undefined : undefined,
      doi,
      url: safeUrl,
    });
  }

  return records;
}

export function parsePublicationsJson(jsonText: string): PublicationRecord[] {
  const parsed: unknown = JSON.parse(jsonText);
  if (!Array.isArray(parsed)) {
    throw new Error('JSON file must contain an array of publication objects.');
  }

  const records: PublicationRecord[] = [];
  parsed.forEach((item, index) => {
    if (!item || typeof item !== 'object') return;
    const obj = item as Record<string, unknown>;
    const title = String(obj.title ?? '').trim();
    const authors = String(obj.authors ?? '').trim();
    const journal = String(obj.journal ?? '').trim();
    const year = Number.parseInt(String(obj.year ?? ''), 10);

    if (!title || !journal || Number.isNaN(year)) return;

    const doi = obj.doi ? String(obj.doi).trim() : undefined;
    const rawUrl = obj.url ? String(obj.url).trim() : undefined;
    const safeUrl =
      rawUrl && /^https?:\/\//i.test(rawUrl)
        ? rawUrl
        : doi
          ? `https://doi.org/${doi.replace(/^https?:\/\/doi\.org\//i, '')}`
          : undefined;

    records.push({
      id: obj.id ? String(obj.id) : `pub-${year}-${index + 1}`,
      title,
      authors,
      journal,
      year,
      volume: obj.volume ? String(obj.volume).trim() : undefined,
      issue: obj.issue ? String(obj.issue).trim() : undefined,
      pages: obj.pages ? String(obj.pages).trim() : undefined,
      doi,
      url: safeUrl,
    });
  });

  return records;
}
