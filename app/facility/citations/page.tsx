import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Box, Link, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import { listingMetadata } from '@/utils/metadata';

const TITLE = 'Acknowledging the PATh Facility';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'The articles, DOIs and acknowledgement text to cite in publications that benefited from the PATh Facility.',
  '/facility/citations/'
);

const REFERENCES: { text: string; doi: string }[] = [
  {
    text: 'Pordes, R., Petravick, D., Kramer, B., Olson, D., Livny, M., Roy, A., Avery, P., Blackburn, K., Wenaus, T., Würthwein, F., Foster, I., Gardner, R., Wilde, M., Blatecky, A., McGee, J., & Quick, R. (2007). The open science grid. J. Phys. Conf. Ser., 78, 012057.',
    doi: 'https://doi.org/10.1088/1742-6596/78/1/012057',
  },
  {
    text: 'Sfiligoi, I., Bradley, D. C., Holzman, B., Mhashilkar, P., Padhi, S., & Wurthwein, F. (2009). The pilot way to grid resources using glideinWMS. 2009 WRI World Congress on Computer Science and Information Engineering, 2, 428–432.',
    doi: 'https://doi.org/10.1109/CSIE.2009.950',
  },
  { text: 'OSG. (2015). Open Science Data Federation. OSG.', doi: 'https://doi.org/10.21231/0KVZ-VE57' },
  { text: 'PATh Facility. (2022).', doi: 'https://doi.org/10.21231/k4r7-s230' },
];

function Panel({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ bgcolor: 'grey.100', borderLeft: 4, borderColor: 'primary.main', borderRadius: 1, px: 3, py: 2, my: 3 }}>
      {children}
    </Box>
  );
}

export default function CitationsPage() {
  return (
    <ContentPage title={TITLE}>
      <Typography sx={{ lineHeight: 1.7 }}>
        Papers, presentations, and other publications that feature research that benefited from the PATh Facility
        resources, services and/or staff expertise should cite the following articles and DOIs:
      </Typography>
      <Panel>
        <Box component='ol' sx={{ m: 0, pl: 3, '& li': { mb: 1.5, lineHeight: 1.7 }, '& li:last-child': { mb: 0 } }}>
          {REFERENCES.map((reference) => (
            <li key={reference.doi}>
              {reference.text} <Link href={reference.doi}>{reference.doi}</Link>
            </li>
          ))}
        </Box>
      </Panel>
      <Typography sx={{ lineHeight: 1.7 }}>and include in the text the following acknowledgement:</Typography>
      <Panel>
        <Typography sx={{ lineHeight: 1.7 }}>
          This research was done using services provided by the PATh Facility [1,2,3,4], which is supported by the
          National Science Foundation award #1836650.
        </Typography>
      </Panel>
      <Typography sx={{ lineHeight: 1.7, mb: 2 }}>
        For acknowledgments of the OSG Consortium, see{' '}
        <Link href='https://osg-htc.org/acknowledging'>https://osg-htc.org/acknowledging</Link>
      </Typography>
      <Typography sx={{ lineHeight: 1.7 }}>
        For your convenience, <Link href='/assets/path.bib'>a BibTex file containing the above four references</Link>{' '}
        has been provided.
      </Typography>
    </ContentPage>
  );
}
