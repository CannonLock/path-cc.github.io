import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CC_STAR_SITES } from './ccStarSites';

/** The OSG map of CC* campuses. */
export function CcStarMap() {
  return (
    <Box
      component='iframe'
      title='Map of OSG-supported colleges and universities contributing via the CC* program'
      src='https://map.osg-htc.org/map/iframe?view=CCStar#38.61687,-97.86621|4|hybrid'
      loading='lazy'
      sx={{ display: 'block', width: '100%', height: 500, border: 0, my: 2 }}
    />
  );
}

/** Every CC* institution, collapsed until opened. */
export function CcStarInstitutions() {
  return (
    <Accordion disableGutters variant='outlined' sx={{ mb: 3 }}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls='cc-star-institutions' id='cc-star-institutions-heading'>
        <Typography component='span' sx={{ fontWeight: 600 }}>
          All CC* Institutions
        </Typography>
      </AccordionSummary>
      <AccordionDetails id='cc-star-institutions'>
        <Box component='ul' sx={{ pl: 3, m: 0, '& li': { mb: 0.5 } }}>
          {CC_STAR_SITES.map((site) => (
            <li key={site.name}>
              <Link href={site.href}>{site.name}</Link>
            </li>
          ))}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}
