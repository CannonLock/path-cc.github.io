import { Box, Container, Divider, Grid, Link, Stack, Typography } from '@mui/material';
import MiniBarHeading from '@/components/MiniBarHeading';
import Portrait from '@/components/Portrait';
import { listingMetadata } from '@/utils/metadata';
import { recordStaffImages } from '@/utils/remoteImages';
import { getFacilitators, type TeamMember } from '../team/_lib/team';

export const metadata = listingMetadata(
  'We want to hear from you',
  'Contact the PATh Research Computing Facilitation team about using the PATh Facility, the OSPool and the OSDF, or contributing resources.',
  '/contact/'
);

function Facilitator({ member }: { member: TeamMember }) {
  return (
    <Stack direction='row' spacing={2} sx={{ alignItems: 'center', bgcolor: 'grey.100', borderRadius: 2, p: 2 }}>
      <Box sx={{ width: 90, flexShrink: 0, borderRadius: '50%', overflow: 'hidden' }}>
        <Portrait name={member.name} image={member.image} sizes='96px' initialsSize='1.75rem' />
      </Box>
      <Box>
        <Typography variant='h6' component='p' sx={{ lineHeight: 1.25 }}>
          {member.website ? (
            <Link href={member.website} color='inherit' underline='always'>
              {member.name}
            </Link>
          ) : (
            member.name
          )}
        </Typography>
        {member.institution && (
          <Typography variant='body2' color='text.secondary' sx={{ mt: 0.5 }}>
            {member.institution}
          </Typography>
        )}
      </Box>
    </Stack>
  );
}

export default async function Page() {
  const facilitators = await getFacilitators();
  // Declare the portraits for the export image optimizer; see remoteImages.ts.
  recordStaffImages(facilitators);

  return (
    <Container component='main' maxWidth='lg' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <MiniBarHeading component='h1' variant='h2' sx={{ mb: 4 }}>
        We want to hear from you
      </MiniBarHeading>
      <Grid container spacing={5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Typography paragraph sx={{ lineHeight: 1.7 }}>
            Get in touch via this form or <Link href='mailto:support@path-cc.io'>email us</Link> and a member of our{' '}
            <Link href='/services/facilitation/'>Research Computing Facilitation team</Link> will do their best to
            reach out to you within 1 business day.
          </Typography>
          <Typography paragraph sx={{ lineHeight: 1.7, mb: 1 }}>
            We would love to help you bring the power of computing to your research or your classroom. Our
            Facilitators can guide you on topics like:
          </Typography>
          <Box component='ol' sx={{ pl: 3, mt: 0, mb: 3, lineHeight: 1.7 }}>
            <li>
              Using HTC resources such as the <Link href='/facility/'>PATh Facility</Link> and{' '}
              <Link href='https://osg-htc.org/ospool'>OSPool</Link>;
            </li>
            <li>
              Serving your data via the <Link href='https://osg-htc.org/osdf'>OSDF</Link>;
            </li>
            <li>Contributing storage and compute resources;</li>
            <li>Or answer any other questions you might have about PATh services and technologies!</li>
          </Box>

          <Box
            component='iframe'
            id='portal-frame'
            title='Contact form'
            src='https://portal.osg-htc.org/contact'
            sx={{ display: 'block', width: '100%', border: 0, height: { xs: 546, lg: 580, xl: 620 }, mb: 4 }}
          />

          <Typography variant='h4' component='h2' gutterBottom>
            Specific Questions?
          </Typography>
          <Typography paragraph sx={{ lineHeight: 1.7 }}>
            PATh is a unique partnership between the Center for High Throughput Computing (CHTC) and the OSG
            Consortium.
          </Typography>
          <Box component='ul' sx={{ pl: 3, mt: 0, lineHeight: 1.7 }}>
            <li>
              For enquiries about the <em>PATh project</em>, please contact the{' '}
              <Link href='mailto:leadership@path-cc.io'>PATh leadership</Link>.
            </li>
            <li>
              For help with <em>CHTC technologies</em> such as the HTCondor Software Suite (HTCSS), contact{' '}
              <Link href='mailto:chtc@cs.wisc.edu'>chtc@cs.wisc.edu</Link>.
            </li>
            <li>
              <em>Campuses</em> interested in providing resources to the{' '}
              <Link href='https://osg-htc.org/about/open_science_pool/'>Open Science Pool (OSPool)</Link> can contact{' '}
              <Link href='mailto:support@opensciencegrid.org'>support@osg-htc.org</Link>.
            </li>
            <li>
              <em>Users</em> interested in using an Access Point to leverage resource like the OSPool can contact{' '}
              <Link href='mailto:support@osg-htc.org'>support@osg-htc.org</Link>.
            </li>
            <li>
              <em>PIs</em> interested in getting credit accounts on PATh-managed hardware should visit the{' '}
              <Link href='/services/credit-accounts/'>dedicated page</Link>.
            </li>
          </Box>
        </Grid>
        <Grid
          component='aside'
          aria-labelledby='facilitation-team'
          size={{ lg: 4 }}
          sx={{ display: { xs: 'none', lg: 'block' } }}
        >
          <Stack spacing={1.5}>
            {facilitators.map((member) => (
              <Facilitator key={member.name} member={member} />
            ))}
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Typography id='facilitation-team' variant='subtitle1' component='h2' sx={{ textAlign: 'center', fontWeight: 600 }}>
            Facilitation Team
          </Typography>
        </Grid>
      </Grid>
    </Container>
  );
}
