import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Typography } from '@mui/material';
import { pageTitle } from '@chtc/web-components/content';
import { PATH_SITE } from '@/site.config';

export const metadata: Metadata = {
  title: pageTitle('404 Not Found', PATH_SITE),
  description:
    'The page you were looking for was not found on the PATh website.',
  // Nothing here is worth a search result, and it has no canonical URL of its
  // own: the same page answers for every address that does not exist.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container component='main' maxWidth='md' sx={{ flexGrow: 1, py: 5 }}>
      <Typography variant='h2' component='h1' gutterBottom>
        404 Page Not Found
      </Typography>
      <Typography paragraph>
        The page you were looking for was not found. If you believe this was in
        error, please contact{' '}
        <Link href='mailto:support@path-cc.io'>support@path-cc.io</Link>.
      </Typography>
      <Typography paragraph>
        For other ways to get in touch, see{' '}
        <Link href='/contact/'>Contact PATh</Link>.
      </Typography>
    </Container>
  );
}
