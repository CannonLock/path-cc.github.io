// Computes the dynamic legacy → new redirects for the content collections
// (articles, events, presentations) from the live GitHub sources. This imports
// the app's TypeScript data utilities, so it only runs under a TS loader (tsx):
// it is used by generate-redirects.mjs (postbuild) and, opportunistically, by
// compare-migration.mjs.

// Runs under tsx (see package.json `postbuild`), which resolves the
// library's ESM `content` entry with its named exports intact.
import { getArticles, getEvents, getPresentations } from '@chtc/web-components/content';
import { articleHref } from '../utils/articles';

/** @typedef {{ source: string, destination: string, text?: string }} Redirect */

const SITE = 'path';

/** The sibling sites, in the order a visitor is sent to them. */
const SIBLINGS = [
  { key: 'osg', origin: 'https://osg-htc.org' },
  { key: 'chtc', origin: 'https://chtc.cs.wisc.edu' },
];

const publishedOn = (item, site) =>
  Array.isArray(item.publish_on) && item.publish_on.includes(site);

/** The first sibling site that publishes this item, if any. */
const sibling = (item) => SIBLINGS.find(({ key }) => publishedOn(item, key));

/**
 * Legacy article URLs → their new paths.
 *
 * The Jekyll site published every article in the shared CHTC/Articles
 * repository, PATh's or not, at `/news/<file name>/` (`permalink: pretty`),
 * where the file name is `<y>-<m>-<d>-<name>`. PATh's articles go to their
 * page here (see `articleHref`); the rest go to the sibling site that
 * publishes them, or to the news listing.
 * @returns {Promise<Redirect[]>}
 */
export async function articleRedirects() {
  const articles = await getArticles('CHTC', 'Articles', 'main');
  return articles.flatMap((article) => {
    const source = `/news/${article.slug.join('-')}/`;
    let destination;
    if (publishedOn(article, SITE)) {
      destination = articleHref(article);
    } else {
      const other = sibling(article);
      const section = article.type === 'news' ? 'news' : 'spotlights';
      destination = other ? `${other.origin}/${section}/${article.slug.join('/')}/` : '/news/';
    }
    if (destination === source) return [];
    return [{ source, destination, text: article.title }];
  });
}

/**
 * Legacy event URLs. The Jekyll site built every event in CHTC/events at
 * `/events/<y>/<m>/<d>/<name>/`; PATh's own keep that address here, so only
 * the others need a rule: to the sibling site that publishes them, or to the
 * events listing.
 * @returns {Promise<Redirect[]>}
 */
export async function eventRedirects() {
  const events = await getEvents('CHTC', 'events', 'main');
  return events
    .filter((event) => !publishedOn(event, SITE))
    .map((event) => {
      const other = sibling(event);
      const path = `/events/${event.slug.join('/')}/`;
      return {
        source: path,
        destination: other ? `${other.origin}${path}` : '/events/',
        text: event.title,
      };
    });
}

/**
 * Legacy presentation URLs (`/presentations/<y>/<m>/<d>/<name>/`), handled
 * the same way as events.
 * @returns {Promise<Redirect[]>}
 */
export async function presentationRedirects() {
  const presentations = await getPresentations('CHTC', 'Presentations', 'main');
  return presentations
    .filter((presentation) => !publishedOn(presentation, SITE))
    .map((presentation) => {
      const other = sibling(presentation);
      const path = `/presentations/${presentation.slug.join('/')}/`;
      return {
        source: path,
        destination: other ? `${other.origin}${path}` : '/presentations/',
        text: presentation.title,
      };
    });
}
