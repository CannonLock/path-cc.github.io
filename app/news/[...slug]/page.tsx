import type { Metadata } from 'next';
import ExportedImage from 'next-image-export-optimizer';
import {
  Article,
  articleMetadata,
  type BackendArticle,
} from '@chtc/web-components/content';
import { articleHref, getSiteArticle, getSiteArticles } from '@/utils/articles';
import { getLocalNews, getLocalNewsPost } from '@/utils/localNews';
import { PATH_SITE } from '@/site.config';
import LocalArticle from '../_components/LocalArticle';

/** News lives here; user stories have their own section at `/spotlights`. */
const PAGE_TYPES: BackendArticle['type'][] = ['news'];

/** Marks where a post lists the published user stories. */
const USER_STORIES_MARKER = '<!-- user-stories -->';

/** Hosts that are this site; a canonical naming one of them means "this page". */
const OWN_HOSTS = new Set(['path-cc.io', 'www.path-cc.io']);

/**
 * The article's `canonical_url`, unless it names this site: a canonical
 * pointing at the legacy address of the page itself would name a redirect as
 * the authoritative copy. Syndicated articles keep their off-site canonical;
 * values wrapped in parentheses or padded with whitespace are cleaned up, and
 * anything still unparseable is dropped.
 */
function offSiteCanonical(raw: string | undefined): string | undefined {
  const cleaned = raw?.trim().replace(/^\((.*)\)$/, '$1').trim();
  if (!cleaned) return undefined;
  try {
    const url = new URL(cleaned);
    return OWN_HOSTS.has(url.hostname) ? undefined : url.href;
  } catch {
    return undefined;
  }
}

export async function generateStaticParams() {
  const articles = await getSiteArticles();
  return [
    ...articles.filter((article) => PAGE_TYPES.includes(article.type)),
    ...getLocalNews(),
  ].map((article) => ({ slug: article.slug }));
}

type Params = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const slug = (await params).slug;
  const article = getLocalNewsPost(slug) ?? (await getSiteArticle(slug));
  return articleMetadata(
    { ...article, canonical_url: offSiteCanonical(article.canonical_url) },
    {
      // Explicit trailing slash: a dotted last segment would otherwise be
      // treated as a file name and skip `trailingSlash`.
      path: `/news/${slug.join('/')}/`,
      site: PATH_SITE,
    }
  );
}

/** The user stories as a markdown list: title, link and year. */
async function userStoriesList(): Promise<string> {
  const stories = await getSiteArticles('user');
  return stories
    .map(
      (story) =>
        `- **[${story.title}](${articleHref(story)})** (${story.date.getUTCFullYear()})`
    )
    .join('\n\n');
}

export default async function Page({ params }: Params) {
  const slug = (await params).slug;
  const local = getLocalNewsPost(slug);

  if (local) {
    const content = local.content.includes(USER_STORIES_MARKER)
      ? local.content.replace(USER_STORIES_MARKER, await userStoriesList())
      : local.content;
    return (
      <LocalArticle
        title={local.title}
        author={local.author}
        date={local.date}
        hideDate={local.hideDate}
        content={content}
      />
    );
  }

  const article = await getSiteArticle(slug);
  return <Article article={article} imageComponent={ExportedImage} />;
}
