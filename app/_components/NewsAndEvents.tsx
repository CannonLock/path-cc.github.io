import ExportedImage from 'next-image-export-optimizer';
import { Box, Card, Grid, Link, Typography } from '@mui/material';
import {
  formatEventDate,
  formatLongDate,
  type BackendArticle,
  type BackendEvent,
} from '@chtc/web-components/content';
import { articleHref } from '@/utils/articles';
import { plainText } from './homeContent';

/** A column is a third of the `lg` container on desktop, half on tablets. */
const COLUMN_SIZES = '(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 384px';

const HOVER_LIFT = {
  borderRadius: '6px',
  transition: 'box-shadow .15s ease-in-out',
  '&:hover, &:focus-visible': { boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)' },
} as const;

/** A story: title, date and excerpt, the whole block linking to the article. */
function StoryCard({ article }: { article: BackendArticle }) {
  return (
    <Link
      href={articleHref(article)}
      underline='none'
      sx={{ display: 'block', color: 'inherit', p: 1.5, mt: 1, ...HOVER_LIFT }}
    >
      <Typography variant='h5' component='h3' sx={{ fontWeight: 500, color: 'primary.main' }}>
        {article.title}
      </Typography>
      <Typography
        component='p'
        variant='overline'
        sx={{ color: 'text.secondary', fontWeight: 600, lineHeight: 1.6, mb: 1 }}
      >
        {formatLongDate(article.date)}
      </Typography>
      <Typography sx={{ color: 'text.primary' }}>{plainText(article.excerpt)}</Typography>
    </Link>
  );
}

/** An upcoming event: date and location, card art, then the short title. */
function EventCard({ event }: { event: BackendEvent }) {
  const location = (event as BackendEvent & { location?: string }).location;
  return (
    <Card sx={{ mb: 2 }}>
      <Link
        href={`/events/${event.slug.join('/')}/`}
        underline='none'
        sx={{ display: 'block', color: 'inherit' }}
      >
        <Typography
          component='p'
          sx={{ px: 1.5, py: 1, fontWeight: 600, textTransform: 'uppercase', bgcolor: 'grey.100' }}
        >
          {formatEventDate(event.start_date, event.end_date)}
          {location && ` | ${location}`}
        </Typography>
        {event.image?.path && (
          <ExportedImage
            src={event.image.path}
            alt={event.image.alt ?? ''}
            width={1200}
            height={600}
            sizes={COLUMN_SIZES}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        )}
        <Typography variant='h6' component='h3' sx={{ px: 1.5, py: 1 }}>
          {event.short_title ?? event.title}
        </Typography>
      </Link>
    </Card>
  );
}

/** A compact story link: title and date over the excerpt. */
function StoryLink({ article }: { article: BackendArticle }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant='h6' component='h3' sx={{ lineHeight: 1.25 }}>
        <Link href={articleHref(article)}>{article.title}</Link>
      </Typography>
      <Typography
        component='p'
        variant='overline'
        sx={{ color: 'text.secondary', fontWeight: 600, lineHeight: 1.6, mb: 0.5 }}
      >
        {formatLongDate(article.date)}
      </Typography>
      <Typography variant='body2'>{plainText(article.excerpt)}</Typography>
    </Box>
  );
}

/**
 * The newest story, then up to two upcoming events (or, with none
 * scheduled, two more stories), then the next story on wide screens.
 */
export default function NewsAndEvents({
  articles,
  events,
}: {
  articles: BackendArticle[];
  events: BackendEvent[];
}) {
  const [lead, ...rest] = articles;
  const upcoming = events.slice(0, 2);
  const middle = upcoming.length ? [] : rest.slice(0, 2);
  const last = rest[middle.length];

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6, lg: 4 }}>{lead && <StoryCard article={lead} />}</Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4 }}>
        {upcoming.length > 0 ? (
          <>
            <Typography variant='h4' component='h3' sx={{ color: 'primary.main', mb: 2, mt: 1 }}>
              Upcoming Events
            </Typography>
            {upcoming.map((event) => (
              <EventCard key={event.slug.join('/')} event={event} />
            ))}
          </>
        ) : (
          <Box sx={{ pt: 2 }}>
            {middle.map((article) => (
              <StoryLink key={article.slug.join('/')} article={article} />
            ))}
          </Box>
        )}
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4 }} sx={{ display: { xs: 'none', lg: 'block' } }}>
        {last && <StoryCard article={last} />}
      </Grid>
    </Grid>
  );
}
