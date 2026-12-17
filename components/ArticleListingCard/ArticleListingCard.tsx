import ExportedImage from 'next-image-export-optimizer';
import { Box, Link, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { ArticleCard, formatLongDate, type BackendArticle } from '@chtc/web-components/content';
import { articleHref } from '@/utils/articles';

const CARD_SHADOW = 'grey 1px 1px 3px';
const CARD_HOVER_SHADOW = 'grey 1px 1px 5px';

/**
 * The library's `ArticleCard` with the publish date and a "Read more" link
 * along its foot, for the news and spotlights listings.
 *
 * The frame (shadow and rounded corners) is drawn here so it wraps the card
 * and the footer together; the card's own frame is turned off.
 */
export default function ArticleListingCard({
  article,
  hideDate = false,
}: {
  article: BackendArticle;
  hideDate?: boolean;
}) {
  const href = articleHref(article);
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: CARD_SHADOW,
        transition: 'box-shadow .2s',
        '&:hover': { boxShadow: CARD_HOVER_SHADOW },
        '&:hover .read-more-arrow': { transform: 'translateX(3px)' },
        '& > :first-of-type, & > :first-of-type:hover': { boxShadow: 'none', borderRadius: 0 },
      }}
    >
      <ArticleCard href={href} article={article} imageComponent={ExportedImage} />
      <Box
        sx={{
          mt: 'auto',
          px: 2,
          pb: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {hideDate ? (
          <span />
        ) : (
          <Typography
            component='time'
            dateTime={article.date.toISOString().slice(0, 10)}
            variant='overline'
            sx={{ color: 'text.secondary', fontWeight: 700, lineHeight: 1.6 }}
          >
            {formatLongDate(article.date)}
          </Typography>
        )}
        {/* The card above links to the same article, so this copy is skipped by keyboard and screen readers. */}
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden='true'
          underline='none'
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 600, fontSize: '0.9rem' }}
        >
          Read more
          <ArrowForwardIcon
            className='read-more-arrow'
            fontSize='inherit'
            sx={{ transition: 'transform .15s ease-in-out' }}
          />
        </Link>
      </Box>
    </Box>
  );
}
