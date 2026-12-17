import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import { getOrgUsage, getProjectRows, getUsageTotals, orNull, withRetry, type NrpSnapshot } from './_lib/nrpData';
import NrpView from './view';

const DESCRIPTION =
  "PATh and National Research Platform (NRP) collaborate and share a common mission to build open cyberinfrastructure and expand services for scientific research affiliated with US academic institutions. Both projects are supported by the National Science Foundation (NSF)'s Office of Advanced Cyberinfrastructure (OAC) award.";

export const metadata: Metadata = listingMetadata("NRP's Collaboration with PATh", DESCRIPTION, '/services/nrp/');

/**
 * The page's data as of the build. The browser fetches live data and falls
 * back to this when the live sources are unreachable. A source that fails
 * here is `null`, so the build never fails on it.
 */
async function getSnapshot(): Promise<NrpSnapshot> {
  const [projects, totals, orgs] = await Promise.all([
    orNull(withRetry(getProjectRows)),
    getUsageTotals(),
    getOrgUsage(),
  ]);
  return { date: new Date().toISOString(), projects, totals, orgs };
}

export default async function NrpPage() {
  return <NrpView snapshot={await getSnapshot()} />;
}
