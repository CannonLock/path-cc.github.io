import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import ReportPage from '@/app/nairr/_components/ReportPage';
import { describeReport, getNairrReport } from '@/app/nairr/_lib/reports';

const report = getNairrReport('path-on-nairr');

export const metadata: Metadata = listingMetadata(report.title, describeReport(report.body), '/nairr/path-on-nairr/');

export default function Page() {
  return <ReportPage report={report} />;
}
