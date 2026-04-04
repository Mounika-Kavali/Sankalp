import { Box } from '@mui/material';
import { TimelineEntry } from '@/interfaces/goalsInterface';
import { careerTimelineStyles } from '../goalCycles.styles';
import TimelineCard from './TimelineCard';

interface CareerTimelineProps {
  timelineData: TimelineEntry[];
}

function CareerTimeline({ timelineData }: Readonly<CareerTimelineProps>) {
  const timelines = [
    {
      panel: 'reporting_manager',
      title: 'Reporting Manager Timeline',
      type: 'reporting_manager' as const,
      data: timelineData
    },
    {
      panel: 'designation',
      title: 'Designation Timeline',
      type: 'designation' as const,
      data: timelineData
    },
    {
      panel: 'grade',
      title: 'Grade Timeline',
      type: 'grade' as const,
      data: timelineData
    }
  ];

  const styles = careerTimelineStyles();

  return (
    <Box sx={styles.container}>
      {timelines.map((timeline) => (
        <TimelineCard
          key={timeline.panel}
          title={timeline.title}
          timelineData={timeline.data}
          type={timeline.type}
        />
      ))}
    </Box>
  );
}

export default CareerTimeline;
