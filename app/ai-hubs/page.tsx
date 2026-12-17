import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Link,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowCircleRightOutlinedIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MiniBarHeading from '@/components/MiniBarHeading';
import NewsSidebar from '@/components/NewsSidebar';
import { articleHref, getSiteArticle } from '@/utils/articles';
import { listingMetadata } from '@/utils/metadata';
import { recordRemoteImages } from '@/utils/remoteImages';

const TITLE = 'NSF State and Regional AI Infrastructure Hubs: The PATh team is ready and eager to help';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'The PATh team is ready to support proposers to the NSF State and Regional AI Infrastructure Hubs solicitation (NSF 26-513) with guidance and letters of support.',
  '/ai-hubs/'
);

type Example = {
  eyebrow: string;
  title: string;
  /** The article's file-name slug in CHTC/Articles. */
  slug: string;
  image: { src: string; alt: string };
};

const EXAMPLES: Example[] = [
  {
    eyebrow: 'Regional Gateway',
    title: 'Helping GP-ARGO with a regional gateway',
    slug: '2023-10-24-gpargo-cc-star',
    image: { src: 'https://raw.githubusercontent.com/CHTC/Articles/main/images/gpargo.png', alt: 'GP-ARGO node locations' },
  },
  {
    eyebrow: 'Campus Integration',
    title: 'Connecting Oral Roberts University to the national CI',
    slug: '2025-03-27-oral-roberts-ospool-integration',
    image: { src: 'https://raw.githubusercontent.com/CHTC/Articles/main/images/oru.jpg', alt: 'Oral Roberts University' },
  },
  {
    eyebrow: 'AI Research',
    title: 'Improving gaps in LLM training',
    slug: '2026-04-30-sonia-cromp-filling-gap-of-ai',
    image: {
      src: 'https://raw.githubusercontent.com/CHTC/Articles/main/images/sonia/box-card.png',
      alt: 'Filling in the gaps in AI with Tabby',
    },
  },
];

/** This site's page for an article, or its legacy news URL if the article cannot be read. */
async function storyHref(slug: string): Promise<string> {
  try {
    return articleHref(await getSiteArticle([slug]));
  } catch {
    return `/news/${slug}/`;
  }
}

const FAQ: { question: string; answer: ReactNode }[] = [
  {
    question: 'How can PATh help my AI Hub?',
    answer: (
      <>
        <p>
          The PATh team can connect independent, autonomous clusters or data repositories together into a coherent
          service for data or compute workflows. Researchers or educators can then login to an <em>access point</em>{' '}
          that is able to use the combined capacity of the integrated system.
        </p>
        <p>
          For example, the <Link href='https://osg-htc.org/ospool'>OSPool</Link> service aggregates available capacity
          from over 100 institutions and presents it as one large pool, using the{' '}
          <Link href='https://htcondor.org/'>HTCondor Software Suite</Link>, that researchers can use for their
          workflows.
        </p>
        <p>
          On-premise clusters across a region can be aggregated together into a single service or available capacity
          can be added to the OSPool to maximize a project&rsquo;s return-on-investment for science.
        </p>
      </>
    ),
  },
  {
    question: 'What does it cost to integrate with PATh?',
    answer: (
      <>
        <p>
          <b>PATh services are available at no charge. </b>
        </p>
        <p>
          These services are supported through multiple NSF-funded projects under the{' '}
          <Link href='https://osg-htc.org'>OSG Consortium</Link>. The PATh project started in 2020 and runs until 2027;
          the <Link href='https://fabaid.io'>FabAID</Link> project, which provides support for much of the same services
          and technology, started in 2026 and is scheduled to run through 2031.
        </p>
        <p>
          The PATh leadership team is happy to work on design concepts for an integration and, for proposals, provide a
          letter of collaboration.
        </p>
      </>
    ),
  },
  {
    question: 'What do I need to run to use PATh services?',
    answer: (
      <>
        <p>
          We are happy to schedule meetings on how to best integrate parts of your AI Hub with each other across a
          region or with the national cyberinfrastructure.
        </p>
        <p>
          A typical compute integration with a SLURM cluster involves adding a SSH login for a PATh service account and
          enabling outgoing network access from the worker nodes. The PATh user will submit SLURM jobs that, when run,
          will add the allocated resources (CPUs, GPUs, memory) to the desired pool.
        </p>
        <p>
          A common data integration involves setting up an origin service (this can be hosted by PATh) to connect an
          existing data repository, via a mounted filesystem, remotely-accessible S3 bucket, or HTTP API, to the
          nationwide <Link href='https://osg-htc.org/services/osdf'>Open Science Data Federation (OSDF)</Link>. This
          allows remote access to the data, scale-out for repeat use, and management of overall load on your storage.
        </p>
      </>
    ),
  },
  {
    question: 'What’s the difference between PATh and NRP?',
    answer: (
      <>
        <p>
          PATh works closely with the <Link href='https://nrp.ai/'>National Research Platform (NRP)</Link> to advance
          science.
        </p>
        <p>
          The NRP&rsquo;s core is a distributed Kubernetes cluster, Nautilus. Individual nodes can be joined to Nautilus
          and researchers can run almost any Kubernetes-based workload on the hardware. NRP remotely installs the OS and
          Kubernetes services; universities save system administrator time and benefit from high-level, &ldquo;click to
          deploy&rdquo; services like JupyterHub or LLM endpoints.
        </p>
        <p>
          PATh provides throughput computing and data services layered on top of independent, autonomous clusters and
          repositories. The owner &ndash; e.g., the university running the cluster &ndash; remains in control of the
          hardware and decides the scheduling or sharing policy for the capacity. For example, through SLURM
          configuration, the local system administrator may decide &ldquo;75% of the GPUs go to local researchers and
          25% are shared in my region&rdquo;.
        </p>
        <p>
          <b>PATh and NRP can be layered together</b>: a university may join their hardware to the NRP and then access
          it through PATh&rsquo;s NRP integration. On any given day, hundreds of GPUs in the NRP are accessed by
          workloads through this integration.
        </p>
      </>
    ),
  },
];

const lead = { fontSize: '1.25rem', lineHeight: 1.6, mb: 2 } as const;

export default async function AiHubsPage() {
  recordRemoteImages(EXAMPLES.map((example) => example.image.src));
  const hrefs = await Promise.all(EXAMPLES.map((example) => storyHref(example.slug)));

  return (
    <Box component='main' sx={{ flexGrow: 1 }}>
      <Box
        role='img'
        aria-label='PATh support for NSF AI Infrastructure Hubs proposers'
        sx={{ position: 'relative', height: 220, bgcolor: '#e61c4e', overflow: 'hidden' }}
      >
        <ExportedImage
          src='/images/nairr.jpg'
          alt=''
          fill
          priority
          sizes='100vw'
          style={{ objectFit: 'cover', mixBlendMode: 'soft-light' }}
        />
      </Box>

      <Container maxWidth='lg' sx={{ pb: 8 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 1fr)' },
            columnGap: 6,
          }}
        >
          <Box sx={{ minWidth: 0, pt: 5 }}>
            <MiniBarHeading component='h1' variant='h3' sx={{ mb: 4 }}>
              {TITLE}
            </MiniBarHeading>
            <Typography sx={lead}>
              The National Science Foundation{' '}
              <Link href='https://www.nsf.gov/funding/opportunities/us-national-science-foundation-state-regional-artificial/nsf26-513/solicitation'>
                AI Infrastructure Hubs Solicitation (NSF 26-513)
              </Link>{' '}
              envisions Hubs that &ldquo;leverage cyberinfrastructure investments&rdquo; such as the{' '}
              <Link href='https://osg-htc.org/services/open_science_pool.html'>OSPool</Link> service provided by{' '}
              <Link href='/'>PATh</Link>. The PATh Partnership provides software and services for sharing computing
              capacity at the state, regional, and national scales.
            </Typography>
            <Typography sx={lead}>
              <b>Writing a proposal? Have an early concept?</b> Contact us now at{' '}
              <Link href='mailto:ai-hub-proposals@path-cc.io'>ai-hub-proposals@path-cc.io</Link> with design ideas,
              questions, or requests for letters of support regarding your AI Hub.
            </Typography>
            <Typography sx={lead}>
              The PATh team has experience offering guidance to projects throughout the proposal phase and for offering
              software tools and services during the operation phase.
            </Typography>

            <Box
              sx={{
                mt: 4,
                p: 3,
                textAlign: 'center',
                bgcolor: 'rgba(212, 16, 65, .05)',
                border: '1px solid rgba(212, 16, 65, .15)',
                borderTop: 4,
                borderTopColor: 'primary.main',
                borderRadius: 3,
              }}
            >
              <Typography component='h2' variant='h6'>
                Questions or a request for a letter of support?
              </Typography>
              <Button variant='contained' href='mailto:ai-hub-proposals@path-cc.io' sx={{ mt: 2 }}>
                Contact the PATh Team
              </Button>
            </Box>

            <MiniBarHeading component='h2' variant='h5' sx={{ mt: 6, mb: 3 }}>
              Every year, PATh collaborates with regions to help share and utilize compute capacity.
            </MiniBarHeading>
            <Box
              component='ul'
              sx={{
                listStyle: 'none',
                p: 0,
                m: 0,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                gap: { xs: 2, lg: 3 },
              }}
            >
              {EXAMPLES.map((example, index) => (
                <Box
                  component='li'
                  key={example.slug}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    bgcolor: 'common.white',
                    borderRadius: 3,
                    borderTop: 4,
                    borderTopColor: 'primary.main',
                    boxShadow: '0 .25rem .75rem rgba(0,0,0,.1)',
                    transition: 'transform .15s ease-in-out, box-shadow .15s ease-in-out',
                    '&:hover, &:focus-within': { transform: 'translateY(-3px)', boxShadow: '0 .75rem 1.5rem rgba(0,0,0,.18)' },
                    '&:hover .ai-card-arrow': { transform: 'translateX(3px)' },
                  }}
                >
                  <Box sx={{ position: 'relative', aspectRatio: '3 / 2' }}>
                    <ExportedImage
                      src={example.image.src}
                      alt={example.image.alt}
                      fill
                      sizes='(max-width: 900px) 100vw, 280px'
                      style={{ objectFit: 'cover' }}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, p: '1rem 1.25rem 1.25rem' }}>
                    <Typography
                      sx={{
                        fontSize: '.75rem',
                        fontWeight: 700,
                        letterSpacing: '.08em',
                        textTransform: 'uppercase',
                        color: 'primary.main',
                        mb: 0.5,
                      }}
                    >
                      {example.eyebrow}
                    </Typography>
                    <Typography component='h3' sx={{ fontWeight: 500, fontSize: '1.05rem', mb: 1.5 }}>
                      {example.title}
                    </Typography>
                    <Link
                      href={hrefs[index]}
                      underline='hover'
                      sx={{
                        mt: 'auto',
                        fontWeight: 600,
                        fontSize: '.9rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.5,
                        // The whole card is the link's hit area.
                        '&::after': { content: '""', position: 'absolute', inset: 0 },
                      }}
                    >
                      Read the story
                      <ArrowForwardIcon
                        className='ai-card-arrow'
                        fontSize='inherit'
                        sx={{ transition: 'transform .15s ease-in-out' }}
                      />
                    </Link>
                  </Box>
                </Box>
              ))}
            </Box>

            <MiniBarHeading component='h2' variant='h5' sx={{ mt: 6, mb: 3 }}>
              Frequently asked questions
            </MiniBarHeading>
            <Box>
              {FAQ.map((item, index) => (
                <Accordion key={item.question} disableGutters variant='outlined'>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls={`ai-hub-faq-${index}`}
                    id={`ai-hub-faq-heading-${index}`}
                  >
                    <Typography component='h3' sx={{ fontWeight: 500, fontSize: '1.05rem' }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails
                    id={`ai-hub-faq-${index}`}
                    sx={{ lineHeight: 1.7, '& p': { mt: 0, mb: 2 }, '& p:last-child': { mb: 0 } }}
                  >
                    {item.answer}
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            <Typography sx={{ ...lead, mt: 6, mb: 1 }}>For more examples, see:</Typography>
            <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0, fontSize: '1.25rem' }}>
              {[
                {
                  href: '/presentations/2025/06/03/supporting-research-computing/',
                  label: 'How Syracuse University infrastructure impacted the nation',
                },
                { href: '/services/research-computing/', label: 'PATh’s existing work with the CC* program' },
              ].map((item) => (
                <Box component='li' key={item.href} sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ArrowCircleRightOutlinedIcon color='primary' fontSize='small' aria-hidden='true' />
                  <Link href={item.href}>{item.label}</Link>
                </Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' }, pt: 8 }}>
            <NewsSidebar />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
