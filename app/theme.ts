'use client';

import NextLink from 'next/link';
import { createTheme, responsiveFontSizes, type Theme } from '@mui/material/styles';

/** The PATh brand red, used for links, the footer and every accent. */
export const BRAND_RED = '#d41041';
/** The brand red darkened, for the strip below the footer. */
export const BRAND_RED_DARK = '#a50c32';
/** The grey the brand uses for body copy. */
export const BRAND_STEEL = '#5C5A5A';

/** The brand's typeface is the platform Helvetica, with Arial behind it. */
const FONT_STACK = [
  'Helvetica Neue',
  'Helvetica',
  'Arial',
  'Lucida Grande',
  'sans-serif',
  '-apple-system',
].join(',');

/**
 * The PATh theme: the brand palette and type on the same structure the
 * `@chtc/web-components` themes share (next/link wiring for links and
 * buttons, responsive heading sizes), plus the presentation layer every site
 * in the family uses — softer surfaces, rounded shapes, no all-caps buttons —
 * so MUI components site-wide pick it up. The shared content components
 * (article, event, staff cards) are styled against this theme.
 */
const baseTheme = responsiveFontSizes(
  createTheme({
    palette: {
      primary: { main: BRAND_RED, dark: BRAND_RED_DARK, contrastText: '#ffffff' },
      secondary: { main: '#000000' },
      text: { primary: '#1d1d1f', secondary: BRAND_STEEL },
      background: {
        default: '#ffffff',
        paper: '#ffffff',
      },
      divider: 'rgba(0, 0, 0, 0.12)',
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: FONT_STACK,
      h1: { fontWeight: 300, letterSpacing: '-0.01em', lineHeight: 1.1 },
      h2: { fontWeight: 300, letterSpacing: '-0.01em', lineHeight: 1.15 },
      h3: { fontWeight: 400, lineHeight: 1.2 },
      h4: { fontWeight: 400 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
    },
  }),
  { factor: 2 }
);

const theme = createTheme(baseTheme, {
  components: {
    MuiLink: {
      // Internal links navigate client-side; underline only on hover.
      defaultProps: { component: NextLink, underline: 'hover' },
    },
    MuiButtonBase: {
      // Route any `<Button href>` / `<IconButton href>` / clickable
      // ButtonBase through next/link. Set via the theme (not a per-call
      // `component` prop) so it also works from Server Components without
      // passing a function across the RSC boundary. External and mailto
      // hrefs fall back to a normal anchor.
      defaultProps: { LinkComponent: NextLink },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: '1.15rem' },
        sizeLarge: { paddingInline: '1.6rem', paddingBlock: '0.7rem' },
        containedPrimary: ({ theme }: { theme: Theme }) => ({
          '&:hover': { backgroundColor: theme.palette.primary.dark },
        }),
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          borderRadius: theme.shape.borderRadius,
          border: `1px solid ${theme.palette.divider}`,
          transition: 'box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.10)',
            borderColor: 'transparent',
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: ({ theme }: { theme: Theme }) => ({ borderRadius: theme.shape.borderRadius }),
      },
    },
    MuiStack: {
      // Space with `gap`, not margins, so wrapped rows (tag chips) are spaced too.
      defaultProps: { useFlexGap: true },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 700 },
      },
    },
  },
});

export default theme;
