import { Box, Typography, CircularProgress } from '@mui/material';
import { GuideVideo } from '@/services/guideService';

interface VideoPlayerProps {
  videos: GuideVideo[];
  loading?: boolean;
}

export default function VideoPlayer({ videos, loading }: VideoPlayerProps) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!videos.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="text.secondary">
          No tutorial video available for this stage
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 3, textAlign: 'center' }}>
      <Typography variant="h6" sx={{ mb: 2, color: '#3B6CE3' }}>
        Watch the Tutorial Video
      </Typography>
      {videos.map((video, index) => (
        <Box
          key={video.fileName}
          sx={{
            position: 'relative',
            paddingBottom: '56.25%',
            height: 0,
            overflow: 'hidden',
            borderRadius: 2,
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            mb: index < videos.length - 1 ? 3 : 0
          }}
        >
          <iframe
            src={video.videoUrl}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none'
            }}
            allowFullScreen
            title={`Tutorial Video - ${video.fileName}`}
          />
        </Box>
      ))}
    </Box>
  );
}
