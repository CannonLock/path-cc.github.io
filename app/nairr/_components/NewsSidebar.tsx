import ExportedImage from 'next-image-export-optimizer';
import { Box, Button, Divider, Link, Typography } from '@mui/material';
import { articleHref, getSiteArticles } from '@/utils/articles';

const LATEST_COUNT = 3;
const IMAGE_WIDTH = 384;
const IMAGE_HEIGHT = 216;

/** The latest news, and a way to contact PATh, beside the NAIRR page. */
export default async function NewsSidebar() {
  const latest = (await getSiteArticles('news')).slice(0, LATEST_COUNT);

  return (
    <Box component='aside' aria-label='Latest news' sx={{ position: 'sticky', top: '1.5rem' }}>
      <Typography variant='h6' component='h2' sx={{ mb: 2 }}>
        News
      </Typography>
      {latest.map((article) => (
        <Box key={article.slug.join('/')} sx={{ mb: 2 }}>
          {article.image?.path ? (
            <Link href={articleHref(article)} sx={{ display: 'block', mb: 0.5 }}>
              <ExportedImage
                src={article.image.path}
                alt={article.image.alt ?? ''}
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                sizes='(max-width: 900px) 0px, 180px'
                style={{ width: '100%', height: 'auto', borderRadius: 8, objectFit: 'cover' }}
              />
            </Link>
          ) : null}
          <Link href={articleHref(article)} sx={{ fontSize: '0.8rem', fontWeight: 600 }}>
            {article.title}
          </Link>
        </Box>
      ))}
      <Divider sx={{ my: 2 }} />
      <Button variant='contained' href='mailto:support@path-cc.io'>
        Contact Us
      </Button>
    </Box>
  );
}
