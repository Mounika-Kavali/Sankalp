import { useParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import stageStyles from './stage.styles';
import VideoPlayer from './VideoPlayer';
import useGuideStage from '../guide.hooks';

export default function Stage() {
  const { stageId } = useParams<{ stageId: string }>();
  const stageNumber = stageId ? parseInt(stageId.replace('stage', ''), 10) : undefined;

  const { stageData, loading, error } = useGuideStage(stageNumber);

  if (error) {
    return (
      <Box sx={stageStyles.container}>
        <Box sx={stageStyles.content}>
          <Typography color="error">
            Error loading stage data:
            {error}
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={stageStyles.container}>
      <Box sx={stageStyles.content}>
        <Box sx={stageStyles.header}>
          <Typography sx={stageStyles.stageTitle}>
            {stageData ? `Stage ${stageData.stage}: ${stageData.name}` : `Stage ${stageNumber}`}
          </Typography>
          {stageData?.description && (
            <Typography sx={stageStyles.subtitle}>
              {stageData.description}
            </Typography>
          )}
        </Box>

        <VideoPlayer videos={stageData?.videos || []} loading={loading} />
      </Box>
    </Box>
  );
}
