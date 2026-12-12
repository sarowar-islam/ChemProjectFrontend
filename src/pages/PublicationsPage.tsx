import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ExternalLink, BookOpen, GraduationCap, Quote, Award, RefreshCw } from 'lucide-react';
import { GoogleScholarIcon } from '@/components/PlatformIcons';
import { scholarService, ScholarPublication, ScholarProfile } from '@/services';
import { settingsService } from '@/services/settings.service';
import { useQuery } from '@tanstack/react-query';

export default function PublicationsPage() {
  const navigate = useNavigate();
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'citations'>('recent');

  const createSlug = (title: string) => {
    if (!title) return '';
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  };

  const { data: pubData, isLoading: loading, error: queryError, refetch: fetchPublications } = useQuery({
    queryKey: ['publications-page'],
    queryFn: async () => {
      let url = '';
      const settingsRes = await settingsService.getSettings();
      if (settingsRes.success && settingsRes.data?.googleScholarUrl) {
        url = settingsRes.data.googleScholarUrl;
      }

      const res = await scholarService.getMainPublications();
      if (res.success && res.data) {
        if (res.data.success) {
          return {
            scholarUrl: url,
            publications: res.data.publications || [],
            profile: res.data.profile || null,
            error: null,
          };
        } else {
          return {
            scholarUrl: url,
            publications: [],
            profile: null,
            error: res.data.error || 'Failed to fetch publications',
          };
        }
      }
      return {
        scholarUrl: url,
        publications: [],
        profile: null,
        error: 'Failed to fetch publications',
      };
    },
  });

  const publications = pubData?.publications || [];
  const profile = pubData?.profile || null;
  const scholarUrl = pubData?.scholarUrl || '';
  const error = pubData?.error || (queryError ? 'Failed to connect to server' : null);

  const years = [...new Set(publications.map((p) => p.year).filter(Boolean))].sort((a, b) =>
    parseInt(b) - parseInt(a)
  );

  const filteredPublications = selectedYear
    ? publications.filter((p) => p.year === selectedYear)
    : publications;

  const sortedPublications = [...filteredPublications].sort((a, b) => {
    if (sortBy === 'citations') {
      const citeA = parseInt(a.citedBy) || 0;
      const citeB = parseInt(b.citedBy) || 0;
      if (citeB !== citeA) return citeB - citeA;
      return (parseInt(b.year) || 0) - (parseInt(a.year) || 0);
    } else {
      const yearA = parseInt(a.year) || 0;
      const yearB = parseInt(b.year) || 0;
      if (yearB !== yearA) return yearB - yearA;
      return (parseInt(b.citedBy) || 0) - (parseInt(a.citedBy) || 0);
    }
  });

  const groupedByYear = sortedPublications.reduce((acc, pub) => {
    const year = pub.year || 'Unknown';
    if (!acc[year]) acc[year] = [];
    acc[year].push(pub);
    return acc;
  }, {} as Record<string, ScholarPublication[]>);

  const totalCitations = profile?.totalCitations ||
    publications.reduce((sum, p) => sum + (parseInt(p.citedBy) || 0), 0);

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-8 sm:py-10 md:py-16 overflow-hidden bg-gradient-to-br from-secondary/70 dark:from-secondary/25 via-secondary/45 dark:via-secondary/15 to-background">
        <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-48 sm:w-72 h-48 sm:h-72 bg-secondary/70 rounded-full blur-3xl" />

        <div className="container-wide relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-secondary/80 text-secondary-foreground text-xs sm:text-sm font-medium mb-4 sm:mb-6 animate-fade-in border border-secondary-foreground/20">
              <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Research Publications</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#166534] dark:text-foreground mb-4 sm:mb-6 animate-fade-in-up" style={{ letterSpacing: '-0.02em' }}>
              Publications
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Our research contributions to the scientific community through peer-reviewed publications.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container-wide -mt-4 sm:-mt-10 relative z-10 mb-4 sm:mb-6">
        <div className="bg-card rounded-xl sm:rounded-xl shadow-card border border-border p-4 sm:p-6 md:p-8">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-8 flex-wrap">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary text-secondary-foreground">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="font-heading text-xl sm:text-2xl font-bold text-accent">{publications.length}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Publications</div>
                </div>
              </div>
              <div className="w-px h-10 sm:h-12 bg-border" />
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary text-secondary-foreground">
                  <Quote className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="font-heading text-xl sm:text-2xl font-bold text-accent">{totalCitations}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Citations</div>
                </div>
              </div>
              {profile && (
                <>
                  <div className="w-px h-10 sm:h-12 bg-border hidden sm:block" />
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary text-secondary-foreground">
                      <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="font-heading text-xl sm:text-2xl font-bold text-accent">{profile.hIndex}</div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">h-index</div>
                    </div>
                  </div>
                  <div className="w-px h-10 sm:h-12 bg-border hidden sm:block" />
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary text-secondary-foreground">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="font-heading text-xl sm:text-2xl font-bold text-accent">{profile.i10Index}</div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">i10-index</div>
                    </div>
                  </div>
                </>
              )}

              <button
                onClick={fetchPublications}
                disabled={loading}
                className="ml-auto p-2 rounded-lg bg-secondary hover:bg-secondary/80 text-accent transition-colors disabled:opacity-50"
                title="Refresh publications"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Controls Section: Sort by on Left, Year Filter on Right */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-3 border-t border-border">
              {/* Left Side: Sort By */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                  Sort by:
                </span>
                <div className="inline-flex p-0.5 bg-secondary/80 rounded-md border border-border">
                  <button
                    type="button"
                    onClick={() => setSortBy('recent')}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                      sortBy === 'recent'
                        ? 'bg-accent text-primary-foreground shadow-2xs'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Recent
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortBy('citations')}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                      sortBy === 'citations'
                        ? 'bg-accent text-primary-foreground shadow-2xs'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Citations
                  </button>
                </div>
              </div>

              {/* Right Side: Year Filter - 3 Recent Years + Dropdown */}
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedYear(null)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    selectedYear === null
                      ? 'bg-accent text-primary-foreground shadow-xs'
                      : 'bg-card text-muted-foreground border border-border hover:bg-secondary'
                  }`}
                >
                  All
                </button>
                {years.slice(0, 3).map((year) => (
                  <button
                    key={year}
                    type="button"
                    onClick={() => setSelectedYear(year)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                      selectedYear === year
                        ? 'bg-accent text-primary-foreground shadow-xs'
                        : 'bg-card text-muted-foreground border border-border hover:bg-secondary'
                    }`}
                  >
                    {year}
                  </button>
                ))}
                {years.length > 3 && (
                  <select
                    value={years.slice(3).includes(selectedYear || '') ? (selectedYear || '') : ''}
                    onChange={(e) => setSelectedYear(e.target.value || null)}
                    className={`px-2 py-1 rounded-md text-xs font-medium transition-all border cursor-pointer focus:outline-none ${
                      years.slice(3).includes(selectedYear || '')
                        ? 'bg-accent text-primary-foreground border-accent'
                        : 'bg-card text-muted-foreground border-border hover:bg-secondary'
                    }`}
                  >
                    <option value="" className="bg-card text-foreground">
                      {years.slice(3).includes(selectedYear || '') ? selectedYear : 'More Years...'}
                    </option>
                    {years.slice(3).map((year) => (
                      <option key={year} value={year} className="bg-card text-foreground">
                        {year}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications List */}
      <section className="container-wide pb-10 md:pb-16 bg-background">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 animate-pulse">
                <div className="h-5 w-3/4 bg-secondary rounded mb-3" />
                <div className="h-4 w-1/2 bg-secondary rounded mb-2" />
                <div className="h-4 w-1/3 bg-secondary rounded" />
              </div>
            ))}
            <p className="text-sm text-muted-foreground text-center mt-4">
              Fetching publications from Google Scholar...
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-10 bg-secondary rounded-3xl border border-border">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-heading text-xl text-foreground mb-2">Could not load publications</h3>
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <button
              onClick={fetchPublications}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-primary-foreground rounded-lg hover:bg-accent/90 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        ) : filteredPublications.length === 0 ? (
          <div className="text-center py-10 bg-secondary rounded-3xl border border-border">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-heading text-xl text-foreground mb-2">No publications found</h3>
            <p className="text-muted-foreground">Publications will appear here once the Google Scholar profile is configured.</p>
          </div>
        ) : sortBy === 'citations' ? (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                <Quote className="w-5 h-5" />
              </div>
              <h2 className="font-heading text-2xl text-[#166534] dark:text-foreground">
                {selectedYear ? `${selectedYear} Publications` : 'Publications Sorted by Citations'}
              </h2>
              <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
                {sortedPublications.length} {sortedPublications.length === 1 ? 'paper' : 'papers'}
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
            </div>
            <div className="space-y-4">
              {sortedPublications.map((publication, index) => {
                const slug = createSlug(publication.title) || publication.scholarId || String(index);
                return (
                  <PublicationCard
                    key={publication.scholarId || index}
                    publication={publication}
                    rank={index + 1}
                    delay={`${Math.min(index * 0.03, 1)}s`}
                    onClick={() => navigate(`/publications/${slug}`)}
                  />
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedByYear)
              .sort(([a], [b]) => {
                const numA = parseInt(a) || 0;
                const numB = parseInt(b) || 0;
                return numB - numA;
              })
              .map(([year, pubs]) => (
                <div key={year}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <h2 className="font-heading text-2xl text-[#166534] dark:text-foreground">{year}</h2>
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
                      {pubs.length} {pubs.length === 1 ? 'paper' : 'papers'}
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
                  </div>
                  <div className="space-y-4">
                    {pubs.map((publication, index) => {
                      const slug = createSlug(publication.title) || publication.scholarId || String(index);
                      return (
                        <PublicationCard
                          key={publication.scholarId || index}
                          publication={publication}
                          delay={`${index * 0.05}s`}
                          onClick={() => navigate(`/publications/${slug}`)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Google Scholar Link */}
        <div className="mt-6 sm:mt-8 relative rounded-xl sm:rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-[hsl(var(--cyan))] to-primary" />
          <div className="relative p-6 sm:p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-card/15">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-lg sm:text-xl text-primary-foreground mb-1">View Complete Publication List</h3>
                <p className="text-primary-foreground/80 text-xs sm:text-sm">
                  For the full list of publications with detailed metrics, visit Google Scholar.
                </p>
              </div>
            </div>
            <a
              href={scholarUrl || "https://scholar.google.com/citations?user=5oILmB0AAAAJ&hl=en"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-card text-accent rounded-lg sm:rounded-xl font-semibold hover:bg-secondary transition-colors shrink-0 text-sm sm:text-base"
            >
              <GoogleScholarIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              Google Scholar
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function PublicationCard({
  publication,
  delay,
  rank,
  onClick,
}: {
  publication: ScholarPublication;
  delay: string;
  rank?: number;
  onClick: () => void;
}) {
  const citations = parseInt(publication.citedBy) || 0;

  return (
    <article
      onClick={onClick}
      className="group bg-card rounded-lg sm:rounded-xl border border-border p-4 sm:p-6 hover:shadow-lg hover:border-accent/30 transition-all duration-300 animate-fade-in-up cursor-pointer"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {rank !== undefined ? (
          <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/15 text-accent font-bold text-xs sm:text-sm shrink-0 group-hover:bg-accent group-hover:text-primary-foreground transition-colors">
            {rank}
          </div>
        ) : (
          <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary text-secondary-foreground shrink-0 group-hover:bg-accent group-hover:text-primary-foreground transition-colors">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-heading text-sm sm:text-lg font-medium text-foreground mb-1.5 sm:mb-2 leading-snug group-hover:text-accent transition-colors">
            {publication.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 line-clamp-2 sm:line-clamp-none">
            {publication.authors?.join(', ') || 'Authors not available'}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
            <span className="text-xs sm:text-sm text-muted-foreground italic line-clamp-1">
              {publication.journal || 'Journal not specified'} {publication.year && `• ${publication.year}`}
            </span>
            <div className="flex items-center gap-3 sm:gap-4">
              {citations > 0 && (
                <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-accent/15 text-accent text-[10px] sm:text-xs font-medium">
                  <Quote className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  {citations} citations
                </span>
              )}
              {publication.articleUrl && (
                <a
                  href={publication.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm text-accent hover:text-accent/80 font-medium transition-colors"
                >
                  View
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
