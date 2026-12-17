import Link from 'next/link';
import { Box, Container, Stack, Typography } from '@mui/material';

import MiniBarHeading from '@/components/MiniBarHeading';
import { articleHref, getSiteArticles } from '@/utils/articles';
import { siteConfig } from '@/site.config';

/** The home page: the site's name and description, and the latest news. */
export default async function Home() {
  const latest = (await getSiteArticles()).slice(0, 5);

  return (
    <Container component='main' maxWidth='md' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <MiniBarHeading component='h1' variant='h2'>
        {siteConfig.name}
      </MiniBarHeading>
      <Typography sx={{ mb: 6 }}>{siteConfig.description}</Typography>

      <MiniBarHeading>Latest News</MiniBarHeading>
      <Stack component='ul' spacing={1} sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {latest.map((article) => (
          <Box component='li' key={article.slug.join('/')}>
            <Link href={articleHref(article)}>{article.title}</Link>
          </Box>
        ))}
      </Stack>
    </Container>
  );
}
