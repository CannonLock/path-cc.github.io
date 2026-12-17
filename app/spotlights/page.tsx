import ExportedImage from 'next-image-export-optimizer';
import { Container, Grid } from '@mui/material';
import { ArticleCard } from '@chtc/web-components/content';
import MiniBarHeading from '@/components/MiniBarHeading';
import { articleHref, getSiteArticles } from '@/utils/articles';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'User Spotlights',
  'Stories from the researchers using PATh and the OSG to advance their science.',
  '/spotlights'
);

export default async function Page() {
  const stories = await getSiteArticles('user');

  return (
    <Container maxWidth='xl' sx={{ py: 5 }}>
      <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4 }}>
        User Spotlights
      </MiniBarHeading>
      <Grid container spacing={2}>
        {stories.map((article) => (
          <Grid key={article.slug.join('/')} size={{ xs: 12, sm: 6, lg: 4 }}>
            <ArticleCard
              href={articleHref(article)}
              article={article}
              imageComponent={ExportedImage}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
