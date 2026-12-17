import type { ReactNode } from 'react';
import { Box, Container, Typography } from '@mui/material';
import MiniBarHeading from '@/components/MiniBarHeading';
import TocNav from './TocNav';
import type { TocEntry, TocItem } from './TocLayout.types';

/** Height of the sticky site header plus breathing room, in px. */
const HEADER_OFFSET = 96;

/** Lower-case words joined by hyphens, the anchor a heading named `name` gets. */
function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolve(items: TocItem[]): TocEntry[] {
  return items.map((item) => ({
    id: (item.href ?? `#${slugify(item.name)}`).replace(/^#/, ''),
    name: item.name,
    children: item.children ? resolve(item.children) : undefined,
  }));
}

type TocLayoutProps = {
  title: string;
  toc: TocItem[];
  /** Shown under the contents list, e.g. call-to-action buttons. */
  belowToc?: ReactNode;
  children: ReactNode;
};

/**
 * A long page with a sticky "Contents" list beside the body on wide screens.
 * Renders the page's `<main>` landmark and its `h1`.
 */
export default function TocLayout({ title, toc, belowToc, children }: TocLayoutProps) {
  const entries = resolve(toc);

  return (
    <Container component='main' maxWidth='lg' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 16rem' },
          columnGap: 6,
        }}
      >
        <Box
          sx={{
            minWidth: 0,
            maxWidth: 852,
            '& [id]': { scrollMarginTop: HEADER_OFFSET },
          }}
        >
          <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4 }}>
            {title}
          </MiniBarHeading>
          {children}
        </Box>
        {entries.length > 0 && (
          <Box component='aside' sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box sx={{ position: 'sticky', top: HEADER_OFFSET }}>
              <Typography component='h2' variant='h6' sx={{ mb: 1.5 }}>
                Contents
              </Typography>
              <TocNav entries={entries} label='Contents' />
              {belowToc && <Box sx={{ mt: 4 }}>{belowToc}</Box>}
            </Box>
          </Box>
        )}
      </Box>
    </Container>
  );
}
