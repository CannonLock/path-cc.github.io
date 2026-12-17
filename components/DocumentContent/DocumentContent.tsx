import fs from 'node:fs';
import path from 'node:path';
import type { ComponentProps, CSSProperties } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { imageSize } from 'image-size';
import { Box } from '@mui/material';
import Markdown, { type Components } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import {
  preprocessSource,
  remarkKramdownAttributes,
  remarkKramdownHeadingIds,
  remarkSmartTypography,
  remarkVerbatimHtml,
} from './kramdown';

export interface DocumentContentProps {
  /** The document body, front matter already removed. */
  source: string;
  /**
   * `markdown` is parsed as kramdown-flavoured GitHub markdown with raw HTML
   * allowed; `html` is rendered as written.
   */
  format: 'markdown' | 'html';
}

const FALLBACK_WIDTH = 1200;
const FALLBACK_HEIGHT = 800;
const IMAGE_SIZES = '(max-width: 900px) 100vw, 852px';

/** Intrinsic size of an image under `public/`, so the optimizer gets a true aspect ratio. */
function publicImageSize(src: string): { width: number; height: number } | undefined {
  try {
    const file = path.join(process.cwd(), 'public', decodeURIComponent(src));
    const { width, height } = imageSize(fs.readFileSync(file));
    return width && height ? { width, height } : undefined;
  } catch {
    return undefined;
  }
}

const toPixels = (value: unknown): number | undefined => {
  const parsed = typeof value === 'number' ? value : Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
};

type HeadingProps = ComponentProps<'h2'> & { node?: unknown };

/** Body headings start at `h2`: the page title is the document's only `h1`. */
const heading =
  (Tag: 'h2' | 'h3' | 'h4' | 'h5' | 'h6') =>
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function Heading({ node, ...props }: HeadingProps) {
    return <Tag {...props} />;
  };

const components: Components = {
  h1: heading('h2'),
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
  h5: heading('h5'),
  h6: heading('h6'),
  table: ({ children, className, id }) => (
    <Box sx={{ overflowX: 'auto', mb: 3 }}>
      <table className={className} id={id}>
        {children}
      </table>
    </Box>
  ),
  img: ({ src, alt, width, height, className, style, id }) => {
    if (typeof src !== 'string' || src === '') return null;
    const intrinsic = src.startsWith('/') ? publicImageSize(src) : undefined;
    const percentWidth = typeof width === 'string' && width.endsWith('%') ? width : undefined;
    const imageStyle = { ...(style as CSSProperties), ...(percentWidth ? { width: percentWidth } : {}) };
    if (!intrinsic && /^(https?:)?\/\//.test(src)) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={src} alt={alt ?? ''} id={id} className={className} style={imageStyle} />;
    }
    return (
      <ExportedImage
        src={src}
        alt={alt ?? ''}
        id={id}
        width={percentWidth ? (intrinsic?.width ?? FALLBACK_WIDTH) : (toPixels(width) ?? intrinsic?.width ?? FALLBACK_WIDTH)}
        height={percentWidth ? (intrinsic?.height ?? FALLBACK_HEIGHT) : (toPixels(height) ?? intrinsic?.height ?? FALLBACK_HEIGHT)}
        sizes={IMAGE_SIZES}
        className={className}
        style={imageStyle}
      />
    );
  },
};

/** The Bootstrap utility classes the documents use, and the document typography. */
const documentSx = {
  color: 'text.primary',
  fontSize: '1.0625rem',
  lineHeight: 1.7,
  // Long words wrap only when they would overflow the line, so table columns
  // keep whole words; links and code inside cells may still wrap anywhere.
  overflowWrap: 'break-word',
  '& h2, & h3, & h4, & h5, & h6': { fontWeight: 600, lineHeight: 1.25, mt: 4, mb: 1.5, scrollMarginTop: '5rem' },
  '& h2': { fontSize: '1.75rem' },
  '& h3': { fontSize: '1.4rem' },
  '& h4': { fontSize: '1.2rem' },
  '& h5, & h6': { fontSize: '1.05rem' },
  '& p, & ul, & ol, & pre, & figure, & blockquote': { mt: 0, mb: 2 },
  '& ul, & ol': { pl: 4 },
  '& li > p': { mb: 1 },
  '& a': { color: 'primary.main', fontWeight: 600, textUnderlineOffset: '0.15em' },
  '& a:hover': { color: 'primary.dark' },
  '& img': { maxWidth: '100%', height: 'auto' },
  '& figure': { mx: 0, py: 3 },
  '& figcaption, & .figure-caption': { fontSize: '0.875rem', color: 'text.secondary', mt: 1 },
  '& blockquote': { borderLeft: '4px solid', borderColor: 'divider', pl: 2, color: 'text.secondary' },
  '& hr': { my: 3, border: 0, borderTop: '1px solid', borderColor: 'divider' },
  '& pre': {
    bgcolor: '#f3f3f3',
    borderRadius: '5px',
    p: '0.75rem 1rem',
    overflowX: 'auto',
    fontSize: '0.875rem',
    lineHeight: 1.5,
  },
  '& code': { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: '0.9em' },
  '& pre code': { fontSize: 'inherit' },
  '& table': { borderCollapse: 'collapse', width: '100%', fontSize: '0.95rem', lineHeight: 1.5 },
  '& th, & td': { p: '0.5rem', textAlign: 'left', verticalAlign: 'top', borderBottom: '1px solid', borderColor: 'divider' },
  '& th': { fontWeight: 600 },
  '& th a, & td a, & th code, & td code': { overflowWrap: 'anywhere' },
  '& .table-striped tbody tr:nth-of-type(odd) > *': { bgcolor: 'rgba(0, 0, 0, 0.04)' },
  '& .table-border, & .table-border th, & .table-border td': { border: '1px solid', borderColor: 'divider' },
  '& .table-light, & .table-light > * > *': { bgcolor: '#f8f9fa' },
  '& .sr-only': {
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    whiteSpace: 'nowrap',
  },
  '& [data-footnotes]': { mt: 4, fontSize: '0.9rem' },
  '& [data-footnotes] > h2': { fontSize: '1.2rem' },
  '& .row, & [class*="col-"]': { display: 'block', width: '100%' },
  '& .text-center': { textAlign: 'center' },
  '& .text-end': { textAlign: 'right' },
  '& .text-danger': { color: '#dc3545' },
  '& .text-info': { color: '#087990' },
  '& .text-success': { color: '#198754' },
  '& .text-primary': { color: 'primary.main' },
  '& .fst-italic, & .fst-italics': { fontStyle: 'italic' },
  '& .text-decoration-underline': { textDecoration: 'underline' },
  '& .bg-light': { bgcolor: '#f8f9fa' },
  '& .rounded': { borderRadius: '0.375rem' },
  '& .border': { border: '1px solid', borderColor: 'divider' },
  '& .fs-6': { fontSize: '1rem' },
  '& .d-flex': { display: 'flex' },
  '& .d-none': { display: 'none' },
  '& .d-inline': { display: 'inline' },
  '& .mx-auto': { mx: 'auto' },
  '& .m-0': { m: 0 },
  '& .mb-0': { mb: 0 },
  '& .mb-4': { mb: 3 },
  '& .mt-4': { mt: 3 },
  '& .p-2': { p: 1 },
  '& .p-3': { p: 2 },
  '& .px-5': { px: 6 },
  '& .px-0': { px: 0 },
  '& .pt-3': { pt: 2 },
  '& .pt-4': { pt: 3 },
  '& .pb-2': { pb: 1 },
  '& .pb-5': { pb: 6 },
  '& .py-3': { py: 2 },
  '& .py-4': { py: 3 },
} as const;

/**
 * A long-form document — a report or technical write-up — rendered from
 * markdown or HTML source on the server.
 */
export default function DocumentContent({ source, format }: DocumentContentProps) {
  const prepared = preprocessSource(source);
  const remarkPlugins =
    format === 'html'
      ? [remarkVerbatimHtml(prepared)]
      : [
          remarkGfm,
          remarkKramdownAttributes,
          remarkKramdownHeadingIds,
          remarkSmartTypography,
        ];

  return (
    <Box sx={documentSx}>
      <Markdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {format === 'html' ? '' : prepared}
      </Markdown>
    </Box>
  );
}
