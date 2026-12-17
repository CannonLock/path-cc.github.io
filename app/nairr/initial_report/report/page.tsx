import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import ReportPage from '@/app/nairr/_components/ReportPage';
import { describeReport, getNairrReport } from '@/app/nairr/_lib/reports';

const report = getNairrReport('report');

export const metadata: Metadata = listingMetadata(report.title, describeReport(report.body), '/nairr/initial_report/report/');

export default function Page() {
  return <ReportPage report={report} />;
}
