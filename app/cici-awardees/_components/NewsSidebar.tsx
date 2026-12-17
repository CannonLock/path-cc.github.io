import ExportedImage from 'next-image-export-optimizer';
import { Box, Button, Divider, Link, Typography } from '@mui/material';
import { articleHref } from '@/utils/articles';
import { getAllNews } from '@/utils/localNews';

/** The three newest news items and a contact button, pinned beside the page content. */
export default async function NewsSidebar() {
  const latest = (await getAllNews()).slice(0, 3);

  return (
    <Box component='aside' aria-label='Latest news' sx={{ position: 'sticky', top: 16 }}>
      <Typography variant='h6' component='h2' gutterBottom>
        News
      </Typography>
      {latest.map((article) => (
        <Box key={article.slug.join('/')} sx={{ mb: 2 }}>
          <Link href={articleHref(article)} underline='none' color='inherit'>
            <ExportedImage
              src={article.image.path}
              alt={article.image.alt}
              width={300}
              height={150}
              sizes='200px'
              style={{ width: '100%', height: 'auto', borderRadius: 8 }}
            />
            <Typography variant='body2' sx={{ fontWeight: 600, mt: 0.5 }}>
              {article.title}
            </Typography>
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
