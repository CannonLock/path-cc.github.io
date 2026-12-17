import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import { listingMetadata } from '@/utils/metadata';

export const metadata: Metadata = listingMetadata(
  'Charges',
  'How PATh credit accounts are charged: CPU Credit charges by per-job cores and memory, and GPU Credit charges by per-job GPUs, CPUs and memory.',
  '/credit-account-charges/'
);

function ChargeTable({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <TableContainer sx={{ maxWidth: 640, mb: 2 }}>
      <Table size='small'>
        <TableHead>
          <TableRow>
            {head.map((cell) => (
              <TableCell key={cell} sx={{ fontWeight: 700, bgcolor: 'grey.100' }}>
                {cell}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(([a, b]) => (
            <TableRow key={a}>
              <TableCell>{a}</TableCell>
              <TableCell>{b}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function P({ children }: { children: ReactNode }) {
  return <Typography sx={{ lineHeight: 1.7, mb: 2, maxWidth: 900 }}>{children}</Typography>;
}

/** A shaded band for the additional charges. */
function Band({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component='section' sx={{ bgcolor: 'grey.100', borderRadius: 2, p: { xs: 2, md: 3 }, my: 3 }}>
      <Typography component='h3' variant='h5' sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'repeat(2, minmax(0, 1fr))' },
          columnGap: 4,
          '& .MuiTableContainer-root': { bgcolor: 'common.white' },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

function H2({ children }: { children: ReactNode }) {
  return (
    <Typography component='h2' variant='h4' sx={{ mt: 6, mb: 2 }}>
      {children}
    </Typography>
  );
}

function H3({ children }: { children: ReactNode }) {
  return (
    <Typography component='h3' variant='h5' sx={{ mt: 3, mb: 1.5 }}>
      {children}
    </Typography>
  );
}

function H4({ children }: { children: ReactNode }) {
  return (
    <Typography component='h4' variant='h6' sx={{ mb: 1 }}>
      {children}
    </Typography>
  );
}

export default function CreditAccountChargesPage() {
  return (
    <ContentPage title='Charges' maxWidth='lg'>
      <P>
        Credits may be requested and used under the CPU Credit category or the GPU Credit category. Credits are
        specific to each node type – CPU Credits are not transferable to GPU Credits, and vice-versa. CPU Credit
        charges are defined by a combination of per-job cores and memory request, while GPU Credit charges are defined
        by a combination of per-job GPU, CPU, and memory request.
      </P>

      <H2>CPU Credits</H2>
      <ChargeTable
        head={['Cores per job', 'Credit charge per core hour']}
        rows={[
          ['1', '1.0'],
          ['2-8', '1.2'],
          ['8-32', '1.5'],
          ['>32', '2.0'],
        ]}
      />
      <P>
        When running on a resource with hyperthreaded cores, a 40% discount is applied; e.g., 1 hyperthreaded core for
        1 hour costs 0.6 credits.
      </P>

      <Band title='Additional CPU Credit Charge'>
        <Box>
          <H4>Memory Per Core</H4>
          <P>When more than 2GB per core of memory is requested by the job, there’s an additional per-GB charge for memory.</P>
          <ChargeTable
            head={['Memory (GB) per job', 'Credit charge per hour, per GB']}
            rows={[
              ['Up to 2GB per core ("nominal")', 'No charge'],
              ['2-8 GB greater then nominal', '0.125'],
              ['8-32', '0.25'],
              ['32-128', '0.375'],
              ['128-512', '0.50'],
            ]}
          />
        </Box>
      </Band>

      <H3>CPU Credit Example</H3>
      <P>
        If an 8 core job requests 128 GB of RAM, there is an additional charge for 128 – (8 * 2) = 112 GB of RAM. If
        the job ran for an hour, it would use 0.375 * 112 = 42 credits total for memory and 1.2 * 8 = 9.6 credits for
        CPU.
      </P>

      <H2>GPU Credits</H2>
      <ChargeTable
        head={['GPUs per job', 'Credit charge per GPU hour']}
        rows={[
          ['1', '1.0'],
          ['2', '1.2'],
          ['3', '1.5'],
          ['4', '2.0'],
        ]}
      />

      <Band title='Additional GPU Credit Charge'>
        <Box>
          <H4>CPUS per GPU</H4>
          <P>
            When more than 16 cores per GPU is requested by the job, there’s an additional per-core charge for the CPU
            cores beyond the nominal.
          </P>
          <ChargeTable
            head={['CPUs per GPU', 'Credit charge per hour, per core']}
            rows={[
              ['Up to 16 cores per GPU ("nominal")', 'No charge'],
              ['16-48 cores per GPU', '0.125'],
              ['48-64', '0.20'],
            ]}
          />
        </Box>
        <Box>
          <H4>Memory per GPU</H4>
          <P>
            When more than 2 GB per core of memory is requested by the job, there’s an additional per-GB charge for
            memory for the beyond-nominal memory usage.
          </P>
          <ChargeTable
            head={['Memory (GB) per job', 'Credit charge per hour, per GB']}
            rows={[
              ['Up to 128GB per GPU ("nominal")', 'No charge'],
              ['128-384 GB per GPU', '0.012'],
              ['384-512', '0.020'],
            ]}
          />
        </Box>
      </Band>

      <H3>GPU Credit Example</H3>
      <P>
        If a 1 GPU job requests 256 GB of RAM and 32 cores, there is an additional charge for 256 – (1 * 128) = 128 GB
        of RAM and an additional charge for 32 – (1 * 16) = 16 cores. If the job ran for an hour, it would use 0.012 *
        128 = 1.536 credits total for memory, 0.125 * 16 = 2 credits for CPU, and 1.0 * 1 = 1.0 credits for GPU.
      </P>
    </ContentPage>
  );
}
