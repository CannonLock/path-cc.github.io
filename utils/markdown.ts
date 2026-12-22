/** Markdown reduced to its words: links keep their text; images, emphasis markers and HTML tags are dropped. */
export function plainText(markdown: string | undefined): string {
  if (!markdown) return '';
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(\*\*|__|\*|`)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first paragraph of prose in a markdown body, for cards of items that name no excerpt. */
export function firstParagraph(content: string): string | undefined {
  return content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block !== '' && !/^(<|-|#|!\[)/.test(block));
}
