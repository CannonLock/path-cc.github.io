import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@mui/material';
import DocumentContent from '@/components/DocumentContent';
import MiniBarHeading from '@/components/MiniBarHeading';
import { listingMetadata } from '@/utils/metadata';
import { getGilDocument, getGilDocuments } from '../_lib/documents';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getGilDocuments().map(({ slug }) => ({ slug }));
}

/** A document's description is its excerpt, flattened to plain text. */
function plainDescription(excerpt: string): string {
  return excerpt
    .replace(/<[^>]*>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const document = getGilDocument(slug);
  if (!document) return {};
  const description = plainDescription(document.excerpt) || `${document.title}: a PATh GIL report.`;
  return listingMetadata(document.title, description.slice(0, 300), `/GIL/${slug}/`);
}

export default async function GilDocumentPage({ params }: Props) {
  const { slug } = await params;
  const document = getGilDocument(slug);
  if (!document) notFound();

  return (
    <Container component='main' maxWidth='md' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <MiniBarHeading component='h1' variant='h2' sx={{ mb: 4 }}>
        {document.title}
      </MiniBarHeading>
      <DocumentContent source={document.body} format={document.format} />
    </Container>
  );
}
