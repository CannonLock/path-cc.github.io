import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export interface NairrReport {
  title: string;
  body: string;
}

/** A markdown report under `content/nairr/`, by file name without the extension. */
export function getNairrReport(name: string): NairrReport {
  const file = path.join(process.cwd(), 'content', 'nairr', `${name}.md`);
  const { data, content } = matter(fs.readFileSync(file, 'utf-8'));
  return { title: String(data.title), body: content };
}

/** The first plain-text paragraph of a report, headings left out, for a page description. */
export function describeReport(body: string): string {
  const paragraph = body
    .split(/\n\s*\n/)
    .map((block) =>
      block
        .split('\n')
        .filter((line) => !line.trimStart().startsWith('#'))
        .join('\n')
        .trim()
    )
    .find((block) => block !== '' && !block.startsWith('-') && !block.startsWith('<'));
  return (paragraph ?? '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 300);
}
