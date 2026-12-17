import type { ReactNode } from 'react';
import { Box, Link, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

type AiCardProps = {
  eyebrow: string;
  /** Decorative icon before the eyebrow. */
  icon: ReactNode;
  title: string;
  children: ReactNode;
  href: string;
  linkLabel: string;
};

/**
 * A white card with a brand-red top rule over the red AI band. The link
 * stretches over the whole card, so anywhere on it is a click target.
 */
export default function AiCard({ eyebrow, icon, title, children, href, linkLabel }: AiCardProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '12px',
        borderTop: 4,
        borderTopColor: 'primary.main',
        px: 3,
        py: 2.5,
        boxShadow: '0 0.25rem 0.75rem rgba(0, 0, 0, 0.2)',
        transition: 'transform .15s ease-in-out, box-shadow .15s ease-in-out',
        '&:hover, &:focus-within': {
          transform: 'translateY(-3px)',
          boxShadow: '0 0.75rem 1.5rem rgba(0, 0, 0, 0.28)',
        },
        '&:hover .ai-card-arrow, &:focus-within .ai-card-arrow': { transform: 'translateX(3px)' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
      }}
    >
      <Typography
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.75,
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'primary.main',
          mb: 0.75,
        }}
      >
        <Box component='span' aria-hidden='true' sx={{ display: 'inline-flex', '& svg': { fontSize: '1rem' } }}>
          {icon}
        </Box>
        {eyebrow}
      </Typography>
      <Typography variant='h5' component='h2' sx={{ fontWeight: 500, fontSize: '1.25rem', mb: 1 }}>
        {title}
      </Typography>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem', mb: 1.5 }}>{children}</Typography>
      <Link
        href={href}
        underline='none'
        sx={{
          mt: 'auto',
          alignSelf: 'flex-start',
          fontWeight: 600,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.5,
          '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: '12px' },
          '&:focus-visible': { outline: 'none' },
          '&:focus-visible::after': { outline: '2px solid', outlineOffset: '2px' },
        }}
      >
        {linkLabel}
        <ArrowForwardIcon
          className='ai-card-arrow'
          aria-hidden='true'
          sx={{ fontSize: '1rem', transition: 'transform .15s ease-in-out' }}
        />
      </Link>
    </Box>
  );
}
