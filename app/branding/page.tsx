import ExportedImage from 'next-image-export-optimizer';
import { Box, Link, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'PATh Branding',
  'The PATh brand colors and logos, ready to download.',
  '/branding/'
);

const COLORS = [
  { name: 'PATh Red', swatch: 'primary.main', values: ['HEX #d41041', 'RGB 212, 16, 65', 'CMYK 11, 100, 74, 1'] },
  { name: 'PATh Black', swatch: '#000000', values: ['HEX #000000', 'RGB 0, 0, 0', 'CMYK 0, 0, 0, 100'] },
];

const LOGOS = [
  { name: 'Main Logo', src: '/images/logo/Logo_Primary.png', width: 3133, height: 502 },
  { name: 'Main Logo Vertical', src: '/images/logo/PATh_Logo_Primary_Color_Vertical.svg', width: 262, height: 194 },
  { name: 'Sub Logo', src: '/images/logo/Logo_Primary_Acronym.png', width: 1574, height: 502 },
  { name: 'Round Logo', src: '/images/logo/Logo_Round.png', width: 1771, height: 1772 },
];

export default function Page() {
  return (
    <ContentPage title='PATh Branding'>
      {COLORS.map((color) => (
        <Box key={color.name} sx={{ mb: 3 }}>
          <Typography variant='h6' component='h2' gutterBottom>
            {color.name}
          </Typography>
          <Box sx={{ width: 100, height: 20, bgcolor: color.swatch, mb: 1 }} />
          <Box
            component='pre'
            sx={{ bgcolor: 'grey.100', borderRadius: 1, p: 2, m: 0, fontSize: '0.875rem', overflowX: 'auto' }}
          >
            <code>{color.values.join('\n')}</code>
          </Box>
        </Box>
      ))}

      <Typography variant='h4' component='h2' sx={{ mt: 6, mb: 2 }}>
        Logos
      </Typography>
      {LOGOS.map((logo) => (
        <Box key={logo.src} sx={{ mb: 4 }}>
          <Typography variant='h5' component='h3' gutterBottom>
            <Link href={logo.src} download>
              {logo.name}
            </Link>
          </Typography>
          <Link href={logo.src} download aria-label={`Download the ${logo.name}`} sx={{ display: 'inline-block', width: '50%' }}>
            <ExportedImage
              src={logo.src}
              alt='PATh Logo'
              width={logo.width}
              height={logo.height}
              sizes='(max-width: 900px) 45vw, 430px'
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </Link>
        </Box>
      ))}
    </ContentPage>
  );
}
