import type { Metadata } from 'next';
import { Card, CardContent, Grid, Link, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import DocumentContent from '@/components/DocumentContent';
import { listingMetadata } from '@/utils/metadata';
import { formatGilDate, getGilDocuments } from './_lib/documents';

export const metadata: Metadata = listingMetadata(
  'GIL Reporting',
  'GIL reports: tests, proposals and assessments of the OSG and OSPool infrastructure.',
  '/GIL/'
);

export default function GilPage() {
  const documents = getGilDocuments();

  return (
    <ContentPage title='GIL Reporting' maxWidth='lg'>
      <Grid container spacing={3} component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {documents.map((document) => (
          <Grid key={document.slug} size={{ xs: 12, md: 6 }} component='li'>
            <Card variant='outlined' sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant='h5' component='h2' sx={{ mb: 0.5 }}>
                  <Link href={`/GIL/${document.slug}/`} underline='hover'>
                    {document.title}
                  </Link>
                </Typography>
                <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1.5 }}>
                  {formatGilDate(document.date)}
                </Typography>
                <DocumentContent source={document.excerpt} format={document.format} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </ContentPage>
  );
}
