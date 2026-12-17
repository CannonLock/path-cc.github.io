/** The fixed lists the home page renders: maps, services, videos and partners. */

/** The last day (exclusive, UTC) the Nobel Prize announcement leads the page. */
export const NOBEL_BANNER_UNTIL = '2026-11-03';

/** YouTube videos shown as thumbnails under "Documentation & Training". */
export const VIDEO_IDS = ['D14eMrkZ2gQ', '0JQ8or3lue0', 'azA7-4cPYEY', 'igU0RQFkR20'];

export const youtubeThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/sddefault.jpg`;

export interface MapTile {
  title: string;
  href: string;
  /** Preview image under `public/`, 2:1. */
  image: string;
  width: number;
  height: number;
}

const OSG_MAP = 'https://map.osg-htc.org';

/** The "OSG by Maps" tiles. */
export const MAPS: MapTile[] = [
  {
    title: 'HTCondor Systems',
    href: 'https://htcondor.org/user-map',
    image: '/images/osg_map_previews/HTCSS_Users.png',
    width: 1001,
    height: 501,
  },
  {
    title: 'All OSG',
    href: `${OSG_MAP}#45.737115,-90.140436|2`,
    image: '/images/osg_map_previews/Sites.png',
    width: 1000,
    height: 500,
  },
  {
    title: 'OSPool',
    href: `${OSG_MAP}?view=OSPool#15.737115,-90.140436|3`,
    image: '/images/osg_map_previews/OSPool_Contributors.png',
    width: 1000,
    height: 500,
  },
  {
    title: 'OSDF',
    href: `${OSG_MAP}?view=OpenScienceDataFederation#45.737115,-90.140436|2`,
    image: '/images/osg_map_previews/OSDF.png',
    width: 1000,
    height: 500,
  },
  {
    title: 'CC*',
    href: `${OSG_MAP}?view=CCStar#38.737115,-90.140436|5`,
    image: '/images/osg_map_previews/CC-Star.png',
    width: 1000,
    height: 500,
  },
];

export interface ServiceSummary {
  title: string;
  href: string;
  excerpt: string;
}

/** The "Services" grid, in the order of the service pages' file names. */
export const SERVICES: ServiceSummary[] = [
  {
    title: 'PATh Facility Credit Accounts',
    href: '/services/credit-accounts/',
    excerpt:
      'The Partnership to Advance Throughput Computing (PATh) project is funded by the NSF to advance High Throughput Computing (HTC) and its impact on research and education. To achieve this goal, PATh operates a fabric of capacity services that ranges from Research Computing Facilitation to Access Points capable of managing distributed HTC workloads. PATh has added to its fabric of services support for capacity credit accounts.',
  },
  {
    title: 'Meet the Facilitation Team',
    href: '/services/facilitation/',
    excerpt:
      'Facilitation Services leverage the CHTC-pioneered principles of Research Computing Facilitation to accelerate dHTC uptake by campus researchers and collaborations via the Open Science Federation and OSG-Operated Access Points, and by campuses and other organizations interested in advancing their own dHTC and dHTC Facilitation capabilities.',
  },
  {
    title: 'Global Infrastructure Laboratory',
    href: '/services/gil/',
    excerpt:
      'PATh is committed to openness in the science and institutions we support, in innovation of technologies and methodologies, and in interfaces to the broader ecosystem of NSF-funded CI services, especially as the fabric of coordination services evolves. To facilitate ingestion of ideas into HTCSS, and services into FoCaS, the Global Infrastructure Lab (GIL) tests and evaluate infrastructure software from inside and outside the partnership.',
  },
  {
    title: 'NRP’s Collaboration with PATh',
    href: '/services/nrp/',
    excerpt:
      'PATh and National Research Platform (NRP) collaborate and share a common mission to build open cyberinfrastructure and expand services for scientific research affiliated with US academic institutions. Both projects are supported by the National Science Foundation (NSF)’s Office of Advanced Cyberinfrastructure (OAC) award.',
  },
  {
    title: 'Production Services',
    href: '/services/production-services/',
    excerpt:
      'The Production Services team, as part of the Fabric of Capacity Services (FoCaS), maintains services essential to delivering science using OSG Consortium resources. The Compute Management services allow for sharing of computing resources, provisioning pools of computing resources, job execution management. Data Management services provide for serving and pre-placing data in support of workflows. Additionally, services such as identity management, monitoring, and accounting enhance and secure the fabric.',
  },
  {
    title: 'Software Development',
    href: '/services/software-development/',
    excerpt:
      'The Software Development Team supports, sustains, and enhances the HTCondor Software Suite (HTCSS) to enable the potential of distributed High Throughput Computing. This suite of software tools includes HTCondor, components to build both on-premise HTCondor compute clusters for use by independent academic, commercial, and government campuses, and components to support the federation of processing and data resources across the OSG.',
  },
  {
    title: 'Support for CC* Campuses',
    href: '/services/research-computing/',
    excerpt:
      'Campuses that hold a National Science Foundation Campus Cyberinfrastructure (CC*) award play an important role in supporting open science. PATh and the OSG Consortium support CC* campuses through the deployment and operation of their computing and data storage systems.',
  },
];

export interface Partner {
  name: string;
  href: string;
  image: string;
  width: number;
  height: number;
  /** Shown on hover and focus. */
  note?: string;
  /** Grid columns (of 12) the logo spans from `sm` and from `lg` up. */
  columns: { sm: number; lg: number };
}

/** Partner logos, in two rows as on the page. */
export const PARTNER_ROWS: Partner[][] = [
  [
    {
      name: 'Center for High Throughput Computing',
      href: 'https://chtc.cs.wisc.edu/',
      columns: { sm: 6, lg: 4 },
      image: '/images/logo/CHTC_Sticker_Short.svg',
      width: 704,
      height: 216,
    },
    {
      name: 'Open Science Grid',
      href: 'https://osg-htc.org/',
      columns: { sm: 5, lg: 3 },
      image: '/images/logo/OSG-logo-no-text.svg',
      width: 586,
      height: 291,
    },
  ],
  [
    {
      name: 'Pelican',
      href: 'https://pelicanplatform.org/',
      columns: { sm: 5, lg: 3 },
      image: '/images/logo/PelicanPlatformLogo.png',
      width: 18844,
      height: 6690,
    },
    {
      name: 'National Research Platform',
      href: 'https://nationalresearchplatform.org/',
      columns: { sm: 6, lg: 4 },
      image: '/images/logo/NRP_Horizontal_Logo.webp',
      width: 2192,
      height: 404,
      note: 'NRP is a significant provider of capacity to the OSPool.',
    },
    {
      name: 'National Data Platform',
      href: 'https://nationaldataplatform.org/',
      columns: { sm: 6, lg: 4 },
      image: '/images/logo/National_Data_Platform_horiz_stacked.svg',
      width: 13654,
      height: 2377,
    },
  ],
];

/**
 * Markdown reduced to its words, for card excerpts: links keep their text,
 * images, emphasis markers and HTML tags are dropped.
 */
export function plainText(markdown: string | undefined): string {
  if (!markdown) return '';
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(\*\*|__|\*|`)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
