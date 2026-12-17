/*
 * The browser side of Pagefind (https://pagefind.app). `postbuild` runs the
 * Pagefind CLI over `out/`, which writes a static index and this script to
 * `out/pagefind/`; the site loads them on first use, so search costs nothing
 * until someone types. In `next dev` there is no index and `loadPagefind`
 * rejects, which the search box reports.
 */

export interface PagefindResultData {
  url: string;
  /** Excerpt of the matching passage, with `<mark>` around the hits. */
  excerpt: string;
  meta: { title?: string; image?: string };
}

export interface PagefindResult {
  id: string;
  data: () => Promise<PagefindResultData>;
}

export interface Pagefind {
  init: () => Promise<void>;
  /** Resolves to `null` when a later call superseded this one. */
  debouncedSearch: (term: string, options?: object, debounceMs?: number) => Promise<{ results: PagefindResult[] } | null>;
}

const SCRIPT = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/pagefind/pagefind.js`;

let instance: Promise<Pagefind> | undefined;

export function loadPagefind(): Promise<Pagefind> {
  instance ??= (async () => {
    // The script is not a module the bundler knows about: it exists only in
    // the export, so both bundlers are told to leave the import alone.
    const pagefind = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ SCRIPT)) as Pagefind;
    await pagefind.init();
    return pagefind;
  })();
  instance.catch(() => {
    instance = undefined;
  });
  return instance;
}

/** A page title without the site name Pagefind may have read from `<title>`. */
export function cleanTitle(data: PagefindResultData): string {
  return (data.meta.title || data.url).replace(/\s+[—–-]\s+Partnership to Advance Throughput Computing$/, '');
}

/** "News", "Services", … from a result's path, for the result list. */
export function sectionOf(url: string): string {
  const path = url.replace(process.env.NEXT_PUBLIC_BASE_PATH ?? '', '');
  const [first] = path.split('/').filter(Boolean);
  if (!first) return 'Home';
  const names: Record<string, string> = {
    news: 'News',
    spotlights: 'Spotlights',
    events: 'Events',
    presentations: 'Presentations',
    team: 'Team',
    services: 'Services',
    facility: 'PATh Facility',
    GIL: 'GIL',
    nairr: 'NAIRR',
  };
  return names[first] ?? first.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
}
