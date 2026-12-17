'use client';

import { Grid } from '@mui/material';
import {
  PresentationCard,
  type BackendPresentation,
} from '@chtc/web-components/content';

/** Cards for a set of presentations, two per row. */
export default function PresentationCards({
  presentations,
}: {
  presentations: BackendPresentation[];
}) {
  return (
    <Grid container spacing={2}>
      {presentations.map((presentation) => (
        <Grid key={presentation.slug.join('/')} size={{ xs: 12, md: 6 }}>
          <PresentationCard
            href={`/presentations/${presentation.slug.join('/')}/`}
            presentation={presentation}
            cardSx={{ width: '100%', height: '100%' }}
            maxDescriptionHeight='4.5em'
          />
        </Grid>
      ))}
    </Grid>
  );
}
