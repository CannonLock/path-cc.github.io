import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import ContentPage from '@/components/ContentPage';
import MarkdownContainer from '@/components/MarkdownContainer';
import { listingMetadata } from '@/utils/metadata';

const { data, content } = matter(
  fs.readFileSync(
    path.join(process.cwd(), 'content', 'pages', 'Submit-Locally-Run-Globally.md'),
    'utf8'
  )
);

export const metadata = listingMetadata(
  data.title.trim(),
  data.excerpt.trim(),
  '/Submit-Locally-Run-Globally'
);

export default function Page() {
  return (
    <ContentPage title={data.title.trim()}>
      <MarkdownContainer content={content} />
    </ContentPage>
  );
}
