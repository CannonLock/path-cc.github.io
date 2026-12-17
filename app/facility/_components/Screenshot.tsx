import ExportedImage from 'next-image-export-optimizer';
import { Box } from '@mui/material';

type ScreenshotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A framed screenshot in a guide, shown at most at its natural width. */
export default function Screenshot({ src, alt, width, height }: ScreenshotProps) {
  const maxWidth = Math.min(width, 852);
  return (
    <Box sx={{ my: 2.5, maxWidth, border: 5, borderColor: 'grey.300', borderRadius: 1, lineHeight: 0 }}>
      <ExportedImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={`(max-width: ${maxWidth + 48}px) 100vw, ${maxWidth}px`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
    </Box>
  );
}
