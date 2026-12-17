import { Container } from '@mui/material';
import MiniBarHeading from '@/components/MiniBarHeading';
import { PresentationGrid } from '@/components/PresentationGrid';
import { getSitePresentations } from '@/utils/presentations';
import { listingMetadata } from '@/utils/metadata';
import { siteConfig } from '@/site.config';

export const metadata = listingMetadata(
  'Presentations',
  'Slides, recordings and talks from the Partnership to Advance Throughput Computing (PATh) and the wider high throughput computing community.',
  '/presentations'
);

export default async function Page() {
  // The card falls back to a YouTube thumbnail, which for a talk with no
  // recording is a broken image; give those the site's share image instead.
  const presentations = (await getSitePresentations()).map((presentation) =>
    presentation.thumbnail || presentation.youtubeId
      ? presentation
      : {
          ...presentation,
          thumbnail: {
            src: siteConfig.shareImage.url,
            alt: siteConfig.shareImage.alt,
          },
        }
  );

  return (
    <Container maxWidth='xl' sx={{ py: 5 }}>
      <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4 }}>
        Presentations
      </MiniBarHeading>
      <PresentationGrid presentations={presentations} />
    </Container>
  );
}
