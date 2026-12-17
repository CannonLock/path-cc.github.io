import { Box, Container, Grid, Typography } from '@mui/material';
import ExportedImage from 'next-image-export-optimizer';
import {
  EventCard,
  splitEvents,
  type BackendEvent,
  type SiteImageProps,
} from '@chtc/web-components/content';
import MiniBarHeading from '@/components/MiniBarHeading';
import { getSiteEvents } from '@/utils/events';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'Events',
  'Upcoming and past workshops, trainings, webinars and conferences hosted by or involving the Partnership to Advance Throughput Computing (PATh).',
  '/events'
);

/**
 * Card art at its own shape, so wide logos and banners show whole; art taller
 * than 2:1 is cropped to 2:1. `50cqi` is half the width of the grid cell.
 */
function EventCardImage({ style, ...props }: SiteImageProps) {
  return <ExportedImage {...props} style={{ ...style, aspectRatio: 'auto', maxHeight: '50cqi' }} />;
}

function EventGrid({ events }: { events: BackendEvent[] }) {
  return (
    <Grid container spacing={2}>
      {events.map((event) => (
        <Grid key={event.slug.join('/')} size={{ xs: 12, md: 6 }} sx={{ containerType: 'inline-size' }}>
          <EventCard
            href={`/events/${event.slug.join('/')}/`}
            event={event}
            imageComponent={EventCardImage}
          />
        </Grid>
      ))}
    </Grid>
  );
}

export default async function Page() {
  const { upcoming, past } = splitEvents(await getSiteEvents());

  return (
    <Container maxWidth='xl' sx={{ py: 5 }}>
      <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4 }}>
        Events
      </MiniBarHeading>
      {upcoming.length > 0 && (
        <Box mb={5}>
          <Typography variant='h4' component='h2' mb={2}>
            Upcoming Events
          </Typography>
          <EventGrid events={upcoming} />
        </Box>
      )}

      {past.length > 0 && (
        <>
          <Typography variant='h4' component='h2' color='text.secondary' mb={2}>
            Past Events
          </Typography>
          <EventGrid events={past} />
        </>
      )}
    </Container>
  );
}
