import ExportedImage from 'next-image-export-optimizer';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Link,
  Paper,
  Typography,
} from '@mui/material';
import type { BackendPresentation } from '@chtc/web-components/content';
import MiniBarHeading from '@/components/MiniBarHeading';
import { getSitePresentations } from '@/utils/presentations';
import { listingMetadata } from '@/utils/metadata';
import PresentationCards from './_components/PresentationCards';
import NewsSidebar from './_components/NewsSidebar';

const TITLE = 'Dear CICI PI: A Letter from the OSDF';
const SERIES = 'CICI Presentation Series';

export const metadata = listingMetadata(
  TITLE,
  'The NSF PATh project invites CICI awardees to bring their datasets to the Open Science Data Federation (OSDF), a national-scale data fabric.',
  '/cici-awardees'
);

const longDate = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

/** The series' presentations grouped by day, newest day first. */
function groupByDay(presentations: BackendPresentation[]) {
  const groups = new Map<string, BackendPresentation[]>();
  for (const presentation of presentations) {
    const day = new Date(presentation.date).toISOString().slice(0, 10);
    groups.set(day, [...(groups.get(day) ?? []), presentation]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, items]) => ({
      day,
      items: items.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      ),
    }));
}

export default async function Page() {
  const series = (await getSitePresentations()).filter(
    (presentation) => presentation.event === SERIES
  );

  return (
    <Box component='main' sx={{ flexGrow: 1, pb: 5 }}>
      <ExportedImage
        src='/images/nairr.jpg'
        alt=''
        width={1600}
        height={200}
        sizes='100vw'
        priority
        style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
      />
      <Container maxWidth='lg' sx={{ pt: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 9 }}>
            <MiniBarHeading component='h1' variant='h3' sx={{ mb: 3 }}>
              {TITLE}
            </MiniBarHeading>
            <Typography paragraph>
              The NSF PATh Project would like to help you enhance the experiences
              of the authorized consumers of your data by bringing your dataset to
              a national-scale data fabric. The{' '}
              <Link href='https://osg-htc.org/osdf'>
                Open Science Data Federation (OSDF)
              </Link>{' '}
              that we operate facilitates remote access to your data via a unified
              name space while managing the impact of this access on the storage
              hosting your data through a network of caches run across the nation
              and globe. We look forward to having your consumers join the growing{' '}
              <Link href='https://osg-htc.org/services/osdf/projects'>
                community of researchers
              </Link>{' '}
              that are benefiting from the more than 100 transfers per second
              delivered by the OSDF.
            </Typography>
            <Typography paragraph>
              Bringing your data to the OSDF is easy. We can help you copy the data
              to the NSF-funded OSStore storage operated by PATh or deploy a{' '}
              <Link href='https://pelicanplatform.org'>Pelican</Link> origin that
              serves as a gateway to the storage that hosts your data. This “Object
              Store” can be local on your campus (a filesystem) or in the cloud (an
              AWS S3 bucket).
            </Typography>
            <Typography paragraph>
              Once in the OSDF, your data can be seamlessly processed leveraging
              capacity provided by the{' '}
              <Link href='https://osg-htc.org/services/ospool/'>
                Open Science Pool (OSPool)
              </Link>{' '}
              that we operate or through NSF-funded services like the{' '}
              <Link href='https://nrp.ai/'>National Research Platform (NRP)</Link>.
              The OSPool provides US researchers with compute capacity and
              automation. A large fraction of the more than 220M jobs served by the
              OSPool in the past year consumed objects provided by the OSDF. The
              high throughput computing (over .5M jobs/day) capacity offered by the
              OSPool is open to any US researcher.
            </Typography>

            <Typography variant='h4' component='h2' sx={{ mt: 4, mb: 1 }}>
              Connecting to the OSDF
            </Typography>
            <Typography variant='h6' component='h3' sx={{ mb: 2, fontWeight: 400 }}>
              We offer two options to connect to the OSDF
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card variant='outlined' sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant='h6' component='h4' gutterBottom>
                      <strong>We host it</strong>
                    </Typography>
                    <Typography>
                      The OSDF team runs the “origin” service connecting the
                      repository to the OSDF; you provide the S3 credentials or
                      HTTP access to the immutable objects.
                      <br />
                      If your dataset is on a filesystem, the{' '}
                      <Link href='https://nrp.ai/'>NRP</Link> project hosts a
                      Pelican origin in your DMZ.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card variant='outlined' sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant='h6' component='h4' gutterBottom>
                      <strong>You host it</strong>
                    </Typography>
                    <Typography>
                      You install &amp; run the Pelican origin at your institution
                      wherever the dataset is mounted.
                      <br />
                      This provides you control over the exported data and
                      configuration of the authorization.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Typography paragraph>
              If neither of the above works, a copy of your dataset can be
              temporarily hosted at storage contributed by CC* awards through the
              PATh operated “OSStore” program.
            </Typography>
            <Typography paragraph>
              You manage the access control policy of your data. The Pelican
              software interfaces with existing systems over standard protocols
              (such as OAuth2) or you can leverage the capabilities of CILogon to
              enable federated SSO and group access.
            </Typography>
            <Typography paragraph>
              We will help you combine your dataset with higher-level services,
              such as the{' '}
              <Link href='https://nationaldataplatform.org/'>
                National Data Platform (NDP)
              </Link>
              , to facilitate data discovery.
            </Typography>

            <Typography
              variant='h4'
              component='h2'
              id='cici-presentation-series'
              sx={{ mt: 4, mb: 1, scrollMarginTop: 80 }}
            >
              CICI Presentation Series
            </Typography>
            {groupByDay(series).map(({ day, items }) => (
              <Box key={day} sx={{ mb: 2 }}>
                <Typography variant='h5' component='h3' sx={{ mt: 3, mb: 2 }}>
                  {longDate.format(new Date(day))}
                </Typography>
                <PresentationCards presentations={items} />
              </Box>
            ))}

            <Paper
              variant='outlined'
              sx={{ p: 3, my: 4, textAlign: 'center', bgcolor: 'grey.100' }}
            >
              <Typography variant='h6' component='h2'>
                Ready to Get Started?
              </Typography>
              <Button
                variant='contained'
                color='secondary'
                sx={{ mt: 2 }}
                href='https://docs.google.com/forms/d/e/1FAIpQLSdr3pLLRlEbhbf-h8cdZ5N9UJpshIDdgUeHJ07keRUK8ecKOw/viewform?usp=dialog'
              >
                Request a Consultation
              </Button>
            </Paper>

            <Typography paragraph>
              The NSF-funded OSDF is a service operated by the PATh project (
              <Link href='https://www.nsf.gov/awardsearch/showAward?AWD_ID=2030508'>
                #2030508
              </Link>
              ) and powered by the Pelican platform (
              <Link href='https://www.nsf.gov/awardsearch/showAward?AWD_ID=2331480'>
                #2331480
              </Link>
              ).
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- remote logo, not recorded for optimization */}
              <img
                height={200}
                src='https://osg-htc.org/assets/images/logos/OSDF_OSPool_Logos.png'
                alt='OSDF Logo'
              />
            </Box>
          </Grid>
          <Grid size={{ md: 3 }} sx={{ display: { xs: 'none', md: 'block' } }}>
            <NewsSidebar />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
