import type { ReactNode } from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import MiniBarHeading from '@/components/MiniBarHeading';

type SidebarGroup = {
  audience: string;
  actions: { lead: string; label: string; href: string }[];
};

const SIDEBAR: SidebarGroup[] = [
  {
    audience: 'Researchers',
    actions: [
      { lead: 'Apply for', label: 'Compute Credits', href: '/facility/#accessing-the-path-facility' },
      { lead: 'Sign up for access on the', label: 'OSG Portal', href: 'https://portal.osg-htc.org' },
    ],
  },
  {
    audience: 'Organizations',
    actions: [{ lead: 'Join us', label: 'PATh for Organizations', href: '/#path-for-organizations' }],
  },
  {
    audience: 'Everyone',
    actions: [{ lead: 'Download our', label: 'Software', href: '/software/' }],
  },
];

type ServiceLayoutProps = {
  title: string;
  children: ReactNode;
};

/**
 * A service page: the title and body in a reading column, with calls to
 * action for researchers, organizations and everyone beside it on wide
 * screens. Renders the page's `<main>` landmark and its `h1`.
 */
export default function ServiceLayout({ title, children }: ServiceLayoutProps) {
  return (
    <Container component='main' maxWidth='xl' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4, maxWidth: 1000 }}>
        {title}
      </MiniBarHeading>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'minmax(0, 2.75fr) minmax(0, 1fr)' },
          columnGap: 8,
          alignItems: 'start',
        }}
      >
        <Box sx={{ minWidth: 0, maxWidth: 900, fontSize: '1.125rem', '& p, & li': { fontSize: 'inherit' } }}>
          {children}
        </Box>
        <Box
          component='aside'
          aria-label='Get started'
          sx={{ display: { xs: 'none', xl: 'block' }, bgcolor: 'grey.100', borderRadius: 2, p: 3 }}
        >
          <Stack spacing={4}>
            {SIDEBAR.map((group) => (
              <Box key={group.audience} sx={{ textAlign: 'center' }}>
                <Typography component='h2' variant='h6' sx={{ fontWeight: 700, mb: 2 }}>
                  {group.audience}
                </Typography>
                <Stack spacing={2} alignItems='center'>
                  {group.actions.map((action) => (
                    <Typography key={action.label} component='p' sx={{ fontSize: '1.05rem', fontWeight: 500 }}>
                      {action.lead}{' '}
                      <Button variant='outlined' size='small' href={action.href} sx={{ ml: 0.5, verticalAlign: 'baseline' }}>
                        {action.label}
                      </Button>
                    </Typography>
                  ))}
                </Stack>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}
