import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import ReportPage from '@/app/nairr/_components/ReportPage';
import { describeReport, getNairrReport } from '@/app/nairr/_lib/reports';

const report = getNairrReport('final-report');

export const metadata: Metadata = listingMetadata(report.title, describeReport(report.body), '/nairr/final-report/');

export default function Page() {
  return <ReportPage report={report} />;
}
