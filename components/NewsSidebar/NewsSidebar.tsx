import ExportedImage from 'next-image-export-optimizer';
import { Box, Button, Divider, Link, Typography } from '@mui/material';
import { articleHref, getSiteArticles } from '@/utils/articles';

const COUNT = 3;

/**
 * A sticky side column: the newest PATh news stories (image and title) and a
 * Contact Us button. For pages with a main column beside it.
 */
export default async function NewsSidebar() {
  const news = (await getSiteArticles('news')).slice(0, COUNT);

  return (
    <Box component='aside' aria-label='Latest news' sx={{ position: 'sticky', top: 96 }}>
      <Typography component='h2' variant='h6' sx={{ mb: 1.5 }}>
        News
      </Typography>
      {news.map((article) => {
        const href = articleHref(article);
        return (
          <Box key={href} sx={{ mb: 2 }}>
            {article.image?.path && (
              <Link href={href} tabIndex={-1} aria-hidden='true' sx={{ display: 'block', mb: 0.5 }}>
                <Box sx={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: 1, overflow: 'hidden' }}>
                  <ExportedImage
                    src={article.image.path}
                    alt={article.image.alt ?? ''}
                    fill
                    sizes='240px'
                    style={{ objectFit: 'cover' }}
                  />
                </Box>
              </Link>
            )}
            <Typography component='h3' sx={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.4 }}>
              <Link href={href} underline='hover'>
                {article.title}
              </Link>
            </Typography>
          </Box>
        );
      })}
      <Divider sx={{ my: 2 }} />
      <Button variant='contained' href='mailto:support@path-cc.io'>
        Contact Us
      </Button>
    </Box>
  );
}
