import type { Metadata } from 'next';
import { Box, Card, CardContent, Link, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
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
      <Box
        component='ul'
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          gap: 3,
        }}
      >
        {SERVICES.map((service) => (
          <Box component='li' key={service.href}>
            <Card
              variant='outlined'
              sx={{
                height: '100%',
                borderTop: 4,
                borderTopColor: 'primary.main',
                transition: 'box-shadow .15s ease',
                '&:hover': { boxShadow: 3 },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography component='h2' variant='h5' sx={{ mb: 1.5 }}>
                  <Link href={service.href} underline='hover'>
                    {service.title}
                  </Link>
                </Typography>
                <Typography color='text.secondary' sx={{ lineHeight: 1.7 }}>
                  {service.excerpt}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>
    </ContentPage>
  );
}
