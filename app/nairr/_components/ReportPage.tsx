import { Container } from '@mui/material';
import DocumentContent from '@/components/DocumentContent';
import MiniBarHeading from '@/components/MiniBarHeading';
import type { NairrReport } from '../_lib/reports';

/** A NAIRR report: the title and the kramdown-flavoured body. */
export default function ReportPage({ report }: { report: NairrReport }) {
  return (
    <Container component='main' maxWidth='md' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <MiniBarHeading component='h1' variant='h2' sx={{ mb: 4 }}>
        {report.title}
      </MiniBarHeading>
      <DocumentContent source={report.body} format='markdown' />
    </Container>
  );
}
