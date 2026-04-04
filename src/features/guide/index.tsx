import { Box, Typography } from '@mui/material';
import FlowChart from './components/FlowChart';
import guideStyles from './guide.styles';

export default function GuideIndex() {
  return (
    <Box sx={guideStyles.container}>
      <Typography variant="h3" sx={guideStyles.title}>
        Appraisal Process Guide
      </Typography>
      <Typography sx={guideStyles.subtitle}>
        Follow the 9-stage appraisal journey from goal setting to completion
      </Typography>
      <FlowChart />
    </Box>
  );
}
