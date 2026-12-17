import type { ReactNode } from 'react';
import { Container, type Breakpoint } from '@mui/material';
import MiniBarHeading from '@/components/MiniBarHeading';

type ContentPageProps = {
  title: string;
  /** `md` keeps prose near the optimal line length. */
  maxWidth?: Breakpoint;
  children: ReactNode;
};

/** Page shell for hand-authored TSX pages: the `<main>` landmark, a title and a readable-width column. */
export default function ContentPage({ title, maxWidth = 'md', children }: ContentPageProps) {
  return (
    <Container component='main' maxWidth={maxWidth} sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <MiniBarHeading component='h1' variant='h2' sx={{ mb: 4 }}>
        {title}
      </MiniBarHeading>
      {children}
    </Container>
  );
}
