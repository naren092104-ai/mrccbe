import { useMemo, useRef, useState } from 'react';
import {
  ArrowDownUp,
  BookOpen,
  Download,
  ExternalLink,
  Search,
  Upload,
  X,
} from 'lucide-react';
import {
  INITIAL_PUBLICATIONS,
  PUBLICATION_CSV_TEMPLATE,
  TOTAL_PUBLICATIONS_COUNT,
  parsePublicationsCsv,
  parsePublicationsJson,
  type PublicationRecord,
} from '../data/publications';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

interface PublicationsProps {
  compact?: boolean;
  onViewAll?: () => void;
}

const ITEMS_PER_PAGE = 10;

export function Publications({ compact = false, onViewAll }: PublicationsProps) {
  const [records, setRecords] = useState<PublicationRecord[]>(INITIAL_PUBLICATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedJournal, setSelectedJournal] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(records.map((r) => r.year)));
    return years.sort((a, b) => b - a);
  }, [records]);

  const availableJournals = useMemo(() => {
    const journals = Array.from(new Set(records.map((r) => r.journal)));
    return journals.sort((a, b) => a.localeCompare(b));
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return records
      .filter((pub) => {
        if (selectedYear !== 'all' && String(pub.year) !== selectedYear) {
          return false;
        }
        if (selectedJournal !== 'all' && pub.journal !== selectedJournal) {
          return false;
        }
        if (!q) return true;
        return (
          pub.title.toLowerCase().includes(q) ||
          pub.authors.toLowerCase().includes(q) ||
          pub.journal.toLowerCase().includes(q) ||
          (pub.doi && pub.doi.toLowerCase().includes(q)) ||
          String(pub.year).includes(q)
        );
      })
      .sort((a, b) => (sortOrder === 'desc' ? b.year - a.year : a.year - b.year));
  }, [records, searchQuery, selectedYear, selectedJournal, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageRecords = filteredRecords.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const imported = file.name.toLowerCase().endsWith('.json')
        ? parsePublicationsJson(text)
        : parsePublicationsCsv(text);

      if (imported.length === 0) {
        setImportFeedback({
          type: 'error',
          message:
            'No valid publication rows were found. Confirm required fields: title, authors, journal, year.',
        });
      } else {
        setRecords(imported);
        setSelectedYear('all');
        setSelectedJournal('all');
        setSearchQuery('');
        setCurrentPage(1);
        setImportFeedback({
          type: 'success',
          message: `Loaded ${imported.length} verified publication record${imported.length === 1 ? '' : 's'} from ${file.name}.`,
        });
      }
    } catch (err) {
      setImportFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to parse the selected publication file.',
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([PUBLICATION_CSV_TEMPLATE], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mrc-publications-template.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedYear('all');
    setSelectedJournal('all');
    setSortOrder('desc');
    setCurrentPage(1);
  };

  return (
    <section
      id="publications"
      className="bg-white border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Editorial Journal Monograph Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#D8E2EC] mb-10 overflow-hidden">
            {/* Left Prominent 409 Publication Index Plate */}
            <div className="lg:col-span-5 bg-[#041326] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-scientific-grid-dark opacity-70 pointer-events-none"
              />
              <div className="relative">
                <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#22D3EE] mb-4">
                  Institutional Bibliography · MRC Coimbatore
                </p>
                <p className="font-mono text-6xl sm:text-7xl font-bold tracking-tight text-white leading-none">
                  <AnimatedCounter target={TOTAL_PUBLICATIONS_COUNT} />
                </p>
                <p className="mt-3 font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-[#93C5FD] font-semibold">
                  {TOTAL_PUBLICATIONS_COUNT} RESEARCH PUBLICATIONS
                </p>
              </div>

              <div className="relative mt-8 pt-5 border-t border-white/15 text-xs text-[#CBD5E1] leading-relaxed">
                Peer-reviewed scientific contributions authored by Prof. S. Selvasekarapandian and research scholars in solid-state ionics, functional polymers, and energy storage physics.
              </div>
            </div>

            {/* Right Journal-Inspired Editorial Overview + Physical Lab Archive Photo */}
            <div className="lg:col-span-7 bg-[#F8FAFC] p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-4">
                <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#0A66C2]">
                  Academic Research Registry
                </p>
                <h2 className="font-serif font-bold text-[#072A54] text-2xl sm:text-3xl leading-tight">
                  Peer-Reviewed Scientific Output
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Material Research Center maintains an institutional publication registry cataloging verified bibliography entries across our core research domains.
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {FOUNDER_PROFILE.fieldsOfResearch.map((domain) => (
                    <span
                      key={domain}
                      className="px-2.5 py-1 text-[11px] bg-white border border-[#D8E2EC] text-[#072A54]"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-5">
                <div className="border border-[#D8E2EC] bg-white p-2">
                  <div className="aspect-[3/4] overflow-hidden bg-[#041326]">
                    <ScientificImage
                      src={MRC_ASSETS.labPublicationsBoard}
                      alt="Physical Recent Publications display board inside Material Research Center, Coimbatore"
                      className="w-full h-full object-cover object-[center_45%]"
                    />
                  </div>
                  <p className="mt-2 px-1 text-[11px] font-serif italic text-[#475569]">
                    Recent Publications showcase board at MRC, Coimbatore.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Search, Filter & Import Database Toolbar */}
          <div className="py-5 px-5 bg-[#F8FAFC] border border-[#D8E2EC] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Search */}
              <div className="md:col-span-5 relative">
                <label htmlFor="pub-search" className="sr-only">
                  Search publications by title, author, journal, or DOI
                </label>
                <Search
                  className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="pub-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search verified records by title, author, journal, or DOI..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D8E2EC] text-[#0F1D2E] placeholder:text-[#64748B] focus:border-[#0A66C2]"
                />
              </div>

              {/* Filter by Year */}
              <div className="md:col-span-2">
                <label htmlFor="pub-year" className="sr-only">
                  Filter by publication year
                </label>
                <select
                  id="pub-year"
                  value={selectedYear}
                  onChange={(e) => {
                    setSelectedYear(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D8E2EC] text-[#0F1D2E] focus:border-[#0A66C2]"
                >
                  <option value="all">All Years</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={String(yr)}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter by Journal */}
              <div className="md:col-span-3">
                <label htmlFor="pub-journal" className="sr-only">
                  Filter by journal name
                </label>
                <select
                  id="pub-journal"
                  value={selectedJournal}
                  onChange={(e) => {
                    setSelectedJournal(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D8E2EC] text-[#0F1D2E] focus:border-[#0A66C2]"
                >
                  <option value="all">All Journals</option>
                  {availableJournals.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort by Year */}
              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={() =>
                    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-[#072A54] bg-white border border-[#D8E2EC] hover:bg-[#EAF6FF] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ArrowDownUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}</span>
                </button>
              </div>
            </div>

            {!compact && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#475569]">
                <p>
                  Registry supports verified CSV / JSON bibliography import (Title, Authors, Journal, Year, Volume, Issue, Pages, DOI, URL).
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.json"
                    onChange={handleImportFile}
                    className="hidden"
                    aria-label="Import publications CSV or JSON file"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-[#072A54] bg-white border border-[#D8E2EC] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Import CSV / JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-[#475569] bg-white border border-[#D8E2EC] hover:text-[#072A54] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>CSV Template</span>
                  </button>
                </div>
              </div>
            )}

            {importFeedback && (
              <div
                role="status"
                className={`p-3.5 text-sm flex items-center justify-between gap-3 border ${
                  importFeedback.type === 'success'
                    ? 'bg-[#ECFDF3] border-[#1E8E43]/30 text-[#14532D]'
                    : 'bg-[#FEF2F2] border-[#DC2626]/30 text-[#991B1B]'
                }`}
              >
                <span>{importFeedback.message}</span>
                <button
                  type="button"
                  onClick={() => setImportFeedback(null)}
                  aria-label="Dismiss message"
                  className="p-1 hover:opacity-75 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Authentic Registry Status When Detailed Citations Are Not Yet Imported */}
          {records.length === 0 ? (
            <div className="mt-6 border border-[#D8E2EC] bg-white p-8 sm:p-12">
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-[#EAF6FF] text-[#072A54] border border-[#0A66C2]/25">
                  <BookOpen className="w-6 h-6 stroke-[1.6]" aria-hidden="true" />
                </div>

                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#0A66C2]">
                  Verified Publication Registry
                </p>
                <p className="mt-2 font-serif font-bold text-2xl sm:text-3xl text-[#072A54]">
                  {TOTAL_PUBLICATIONS_COUNT} Research Publications
                </p>

                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Individual bibliographic records—including verified article titles, co-authors, journal metadata, and DOI links—are compiled strictly from authenticated institutional archives without unverified entries.
                </p>

                {compact && onViewAll && (
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={onViewAll}
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#072A54] hover:bg-[#0A66C2] transition-colors cursor-pointer"
                    >
                      Open Publications Page
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="mt-6 border border-[#D8E2EC] bg-[#F8FAFC] p-8 text-center">
              <p className="font-serif text-lg text-[#072A54]">
                No publications match your current filter criteria.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 text-sm font-medium text-[#072A54] bg-white border border-[#D8E2EC] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-[#475569] mb-4">
                <span className="tabular-nums">
                  Showing {(safePage - 1) * ITEMS_PER_PAGE + 1}–
                  {Math.min(safePage * ITEMS_PER_PAGE, filteredRecords.length)} of{' '}
                  {filteredRecords.length} loaded records
                </span>
                {(searchQuery || selectedYear !== 'all' || selectedJournal !== 'all') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[#0A66C2] hover:text-[#072A54] font-medium cursor-pointer"
                  >
                    Clear Filters
                  </button>
                )}
              </div>

              <div className="divide-y divide-[#D8E2EC] border border-[#D8E2EC]">
                {pageRecords.map((pub) => (
                  <article
                    key={pub.id}
                    className="p-5 sm:p-6 bg-white hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                          <span className="font-mono font-medium text-[#072A54] tabular-nums">
                            {pub.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#0A66C2]">
                            {pub.journal}
                          </span>
                          {pub.volume && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                Vol. {pub.volume}
                                {pub.issue ? `(${pub.issue})` : ''}
                              </span>
                            </>
                          )}
                          {pub.pages && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">pp. {pub.pages}</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#072A54] leading-snug">
                          {pub.title}
                        </h3>

                        <p className="text-sm text-[#475569]">{pub.authors}</p>

                        {pub.doi && (
                          <p className="text-xs font-mono text-[#475569]">
                            DOI: {pub.doi}
                          </p>
                        )}
                      </div>

                      {pub.url && (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#072A54] border border-[#D8E2EC] hover:bg-[#EAF6FF] whitespace-nowrap shrink-0 self-start"
                        >
                          <span>View Paper</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-4 py-2 text-sm font-medium border border-[#D8E2EC] text-[#072A54] disabled:opacity-40 hover:bg-[#EAF6FF] transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="text-sm font-mono tabular-nums text-[#475569]">
                    Page {safePage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="px-4 py-2 text-sm font-medium border border-[#D8E2EC] text-[#072A54] disabled:opacity-40 hover:bg-[#EAF6FF] transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
