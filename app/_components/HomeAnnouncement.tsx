import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AnnouncementBar from './AnnouncementBar';
import { NOBEL_BANNER_UNTIL } from './homeContent';

/** The home page's announcement, shown above the site header. */
export default function HomeAnnouncement() {
  // Decided when the site is built; it is rebuilt on a schedule.
  const showNobel = new Date() < new Date(`${NOBEL_BANNER_UNTIL}T00:00:00Z`);

  return showNobel ? (
    <AnnouncementBar
      icon={<EmojiEventsIcon fontSize='small' />}
      href='/news/2026/10/06/francis-halzen-nobel-prize/'
      linkLabel='Read More'
    >
      <b>Francis Halzen awarded the 2026 Nobel Prize</b>, marking the 4th prize received by HTCondor users!
    </AnnouncementBar>
  ) : (
    <AnnouncementBar icon={<AutoAwesomeIcon fontSize='small' />} href='/ai-hubs/' linkLabel='Learn more'>
      <b>NSF AI Infrastructure Hub</b> teams, the PATh team is ready to help
    </AnnouncementBar>
  );
}
