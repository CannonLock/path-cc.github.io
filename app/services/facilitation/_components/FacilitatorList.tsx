import ExportedImage from 'next-image-export-optimizer';
import { Box, Link, Paper, Typography } from '@mui/material';
import { getStaff } from '@/utils/staff';
import { recordStaffImages } from '@/utils/remoteImages';

const SIZE = 128;

/**
 * Everyone on the PATh team flagged `is_facilitator` in CHTC/staff-list, by
 * weight then name: a card with their name (linked to their website when they
 * have one), institution, portrait and description.
 */
export default async function FacilitatorList() {
  const staff = await getStaff('path');
  const facilitators = staff
    .filter(
      (person) =>
        person.organizations?.includes('path') &&
        String((person as { is_facilitator?: unknown }).is_facilitator) === '1'
    )
    .sort((a, b) => (a.weight ?? 0) - (b.weight ?? 0) || a.name.localeCompare(b.name));
  recordStaffImages(facilitators);

  return (
    <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0, mb: 6 }}>
      {facilitators.map((person) => (
        <Box component='li' key={person.name} sx={{ mb: 2 }}>
          <Paper variant='outlined' sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2 }}>
              <Box>
                <Typography component='h2' variant='h5' sx={{ mb: 0.5 }}>
                  {person.website ? (
                    <Link href={person.website} underline='hover'>
                      {person.name}
                    </Link>
                  ) : (
                    person.name
                  )}
                </Typography>
                {person.institution && <Typography color='text.secondary'>{person.institution}</Typography>}
              </Box>
              <ExportedImage
                src={person.image}
                alt={person.name}
                width={SIZE}
                height={SIZE}
                sizes={`${SIZE}px`}
                style={{ objectFit: 'cover', borderRadius: 8, width: SIZE, height: SIZE, flexShrink: 0 }}
              />
            </Box>
            {person.description && (
              <Typography color='text.secondary' sx={{ mt: 2, mb: 0, lineHeight: 1.7 }}>
                {person.description}
              </Typography>
            )}
          </Paper>
        </Box>
      ))}
    </Box>
  );
}
