import { Container, Grid } from '@mui/material';
import ArticleListingCard from '@/components/ArticleListingCard';
import MiniBarHeading from '@/components/MiniBarHeading';
import { getAllNews } from '@/utils/localNews';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'News',
  'News and announcements from the Partnership to Advance Throughput Computing (PATh).',
  '/news'
);

export default async function Page() {
  const articles = await getAllNews();

  return (
    <Container maxWidth='xl' sx={{ py: 5 }}>
      <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4 }}>
        News Articles
      </MiniBarHeading>
      <Grid container spacing={2}>
        {articles.map((article) => (
          <Grid key={article.slug.join('/')} size={{ xs: 12, sm: 6, lg: 4 }}>
            <ArticleListingCard
              article={article}
              hideDate={'hideDate' in article && article.hideDate === true}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
