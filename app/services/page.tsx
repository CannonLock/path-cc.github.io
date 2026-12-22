import type { Metadata } from 'next';
import { Grid } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import FeatureCard from '@/components/FeatureCard';
import { listingMetadata } from '@/utils/metadata';
import { SERVICES } from './_data/services';

export const metadata: Metadata = listingMetadata(
  'Services',
  'The partnership delivers state-of-the-art technologies to campuses across the nation, enabling researchers and collaborations to use throughput computing to tackle a range of open science problems.',
  '/services/'
);

export default function ServicesPage() {
  return (
    <ContentPage title='Services' maxWidth='lg'>
      <Grid container spacing={3} component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {SERVICES.map((service) => (
          <Grid key={service.href} size={{ xs: 12, md: 6 }} component='li'>
            <FeatureCard title={service.title} href={service.href}>
              {service.excerpt}
            </FeatureCard>
          </Grid>
        ))}
      </Grid>
    </ContentPage>
  );
}
