import type { Metadata } from 'next';
import { Box, Link, Typography } from '@mui/material';
import ServiceLayout from '@/components/ServiceLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import { SERVICES } from '../_data/services';
import Content from './content.mdx';

const service = SERVICES.find((s) => s.href === '/services/gil/')!;

export const metadata: Metadata = listingMetadata(service.title, service.excerpt, service.href);

/** The Global Infrastructure Lab's write-ups, newest first. */
const GIL_ARTICLES: { date: string; title: string; slug: string }[] = [
  { date: 'August 15, 2025', title: 'HTCondor support of GPUs beyond NVIDIA', slug: 'htcondor-gpu-support' },
  { date: 'April 29, 2025', title: 'AI in the OSPool with emphasis on PelicanFS Python bindings', slug: 'ai-in-the-ospool' },
  { date: 'April 4, 2025', title: 'OSDF Cache Selection', slug: 'osdf-cache-selection' },
  { date: 'December 23, 2024', title: 'Testing condor_ssh_to_job', slug: 'testing-condor-ssh-to-job' },
  { date: 'December 19, 2024', title: 'An alternative pilot setup in Kubernetes', slug: 'alternative-pilot-setup-in-k8' },
  { date: 'June 30, 2024', title: 'Understanding HTCondor Logs', slug: 'Understanding_HTCondor_Logs' },
  { date: 'March 27, 2024', title: 'OSDF Operational Improvement Ideas', slug: 'osdf-operational-improvement-ideas' },
  { date: 'January 31, 2024', title: 'HTCondor Annex - Scalability and Stability', slug: 'HTCondor_Annex-Scalability_and_Stability' },
  { date: 'December 22, 2022', title: 'CRIU - Checkpoint Restore in Userspace', slug: 'criu_checkpoint_restore_userspace' },
  { date: 'August 23, 2022', title: 'Accounting of provisioned resources on OSG pool', slug: 'accounting_of_provisioned_resource_on_OSG_pool' },
  {
    date: 'June 30, 2022',
    title: 'Using PRP-developed provisioner for dynamic provisioning of non-Grid resources',
    slug: 'using-prp-developed-provisioner-for-dynamic-provisioning-of-non-grid-resources',
  },
  { date: 'May 31, 2022', title: 'Limits of current GPU accounting in OSG', slug: 'limits_of_current_gpu_accounting_in_osg' },
  { date: 'January 7, 2022', title: 'Proposal for classifying the utilization of OSG', slug: 'proposal_for_classifying_the_utilization_of_osg' },
  { date: 'January 7, 2022', title: 'Multiple files vs. Tar.gz', slug: 'multiple_files_vs_tar_gz' },
  {
    date: 'December 31, 2021',
    title: 'Data robustness and scalability on Open Science Grid',
    slug: 'data_robustness_and_scalability_on_open_science_grid',
  },
  {
    date: 'September 27, 2021',
    title: 'A100 MIG support in OSG, with emphasis on IceCube',
    slug: 'A100_MIG_support_in_OSG_with_emphasis_on_IceCube_09_27_2021',
  },
  { date: 'March 31, 2021', title: 'Options for Jupyter Support in OSG', slug: 'Jupyter-support-in-OSG' },
];

export default function GilServicePage() {
  return (
    <ServiceLayout title={service.title}>
      <Content components={MDX_BODY} />
      <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {GIL_ARTICLES.map((article) => (
          <Box
            component='li'
            key={article.slug}
            sx={{ borderLeft: 4, borderColor: 'primary.main', bgcolor: 'grey.50', px: 2.5, py: 1.5, mb: 1.5 }}
          >
            <Typography sx={{ fontSize: 'inherit' }}>
              <Link href={`/GIL/${article.slug}/`} underline='hover' sx={{ fontWeight: 600 }}>
                {article.date} - {article.title}
              </Link>
            </Typography>
          </Box>
        ))}
      </Box>
    </ServiceLayout>
  );
}
