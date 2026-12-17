import { Box, Container, Typography } from '@mui/material';
import { formatLongDate } from '@chtc/web-components/content';
import MarkdownContainer from '@/components/MarkdownContainer';

type LocalArticleProps = {
  title: string;
  author?: string;
  date: Date;
  /** Leave the date out of the header. */
  hideDate?: boolean;
  content: string;
};

/**
 * A page for a post authored in this repository, laid out like the shared
 * `Article` component but rendering markdown that may carry raw HTML
 * (floated figures, embedded video and maps).
 */
export default function LocalArticle({
  title,
  author,
  date,
  hideDate = false,
  content,
}: LocalArticleProps) {
  return (
    <Container maxWidth='md'>
      <Box pt={6}>
        <Box textAlign='center' pb={2}>
          <Box pb={6}>
            <Typography variant='h3' component='h1'>
              {title}
            </Typography>
          </Box>
          <Box height='1rem' borderRadius='10px' bgcolor='primary.main' />
          {(author || !hideDate) && (
            <Box pt={1} display='flex' justifyContent='space-between'>
              <Typography variant='h5' component='p'>
                {author}
              </Typography>
              {!hideDate && (
                <Typography variant='h5' component='p'>
                  {formatLongDate(date)}
                </Typography>
              )}
            </Box>
          )}
        </Box>
        <MarkdownContainer content={content} />
      </Box>
    </Container>
  );
}
