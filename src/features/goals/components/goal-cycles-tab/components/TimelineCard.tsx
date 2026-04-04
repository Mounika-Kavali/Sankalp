import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  useTheme
} from "@mui/material";
import { formatShortDate } from "@/utils/commonUtils";
import {
  getTypeLabel,
  getTypeColor,
  getTransitionText,
  filterAndSortTimelineData
} from "@/utils/timelineUtils";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import { TimelineEntry, TimelineType } from "@/interfaces/goalsInterface";
import { NO_HISTORY_MESSAGE_SUFFIX, TRANSITION_ARROW } from "../goalCycles.constants";
import { timelineCardStyles } from "../goalCycles.styles";

interface TimelineCardProps {
  title: string;
  timelineData: TimelineEntry[];
  type: TimelineType;
}

function TimelineCard({ title, timelineData, type }: Readonly<TimelineCardProps>) {
  const theme = useTheme();
  const sortedTimeline = filterAndSortTimelineData(timelineData, type);
  const typeColor = getTypeColor(type);
  const typeLabel = getTypeLabel(type);

  const headerTitleFontSize = useResponsiveFontSizes("0.5em");
  const noHistoryMessageFontSize = useResponsiveFontSizes("0.6em");
  const timelineDateFontSize = useResponsiveFontSizes("0.4em");
  const contentTitleFontSize = useResponsiveFontSizes("0.4em");
  const contentTextFontSize = useResponsiveFontSizes("0.4em");

  const styles = timelineCardStyles(theme, typeColor);

  const renderTimeline = (entries: TimelineEntry[]) => {
    if (entries.length === 0) {
      return (
        <Typography sx={{ ...styles.content.noHistoryText, fontSize: noHistoryMessageFontSize }}>
          No
          {' '}
          {typeLabel.replace(" Changed", "").toLowerCase()}
          {' '}
          {NO_HISTORY_MESSAGE_SUFFIX}
        </Typography>
      );
    }

    return (
      <Box sx={styles.timeline.container}>
        {entries.map((entry, index) => {
          const transitionData = getTransitionText(entries, index);
          return (
            // eslint-disable-next-line react/no-array-index-key
            <Box key={`${entry.startDate}-${entry.endDate}-${index}`} sx={styles.timeline.entryGrid}>
              <Typography sx={{ ...styles.timeline.date, fontSize: timelineDateFontSize }}>
                {formatShortDate(entry.startDate)}
              </Typography>
              <Box sx={styles.timeline.dotContainer}>
                <Box sx={timelineCardStyles(theme, typeColor, !!entry.endDate).timeline.dot} />
              </Box>
              <Box sx={styles.timeline.contentCard}>
                <Typography sx={{
                  ...styles.timeline.contentTitle,
                  fontSize: contentTitleFontSize
                }}
                >
                  {typeLabel}
                </Typography>
                <Typography sx={{ ...styles.timeline.contentText, fontSize: contentTextFontSize }}>
                  {transitionData.startLabel}
                  {" "}
                  <span style={{ color: typeColor, fontSize: '14px', fontWeight: 800 }}>{TRANSITION_ARROW}</span>
                  {" "}
                  {transitionData.endLabel}
                  <br />
                  <div style={{
                    backgroundColor: '#ffeff8ff',
                    padding: '6px'
                  }}
                  >
                    {transitionData.startDate}
                    {' '}
                    -
                    {transitionData.endDate}
                    <br />
                    [
                    {transitionData.duration}
                    ]
                  </div>
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Card sx={styles.card}>
      <CardHeader
        title={(
          <Typography sx={{ ...styles.header.title, fontSize: headerTitleFontSize }}>
            {title}
          </Typography>
        )}
        sx={styles.header.container}
      />
      <CardContent sx={styles.content.container}>
        {renderTimeline(sortedTimeline)}
      </CardContent>
    </Card>
  );
}

export default TimelineCard;
