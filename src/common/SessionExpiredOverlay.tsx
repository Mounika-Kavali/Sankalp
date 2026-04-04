/* eslint-disable import/prefer-default-export */
import {
  Box, Button, Card, CardContent, Typography
} from '@mui/material';
import LockClockOutlinedIcon from '@mui/icons-material/LockClockOutlined';

export function SessionExpiredOverlay() {
  const handleLoginRedirect = () => {
    window.location.href = '/login';
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}
    >
      <Card sx={{ maxWidth: 400, textAlign: 'center', p: 2 }}>
        <CardContent>
          <LockClockOutlinedIcon color="primary" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h5" component="div" gutterBottom>
            Session Expired
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            For your security, you have been logged out due to inactivity.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={handleLoginRedirect}
          >
            Login Again
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
