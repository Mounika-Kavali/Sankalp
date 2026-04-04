/* eslint-disable react/function-component-definition */
/* eslint-disable import/prefer-default-export */
import React from 'react';
import { Box, Typography } from '@mui/material';

interface InfoDisplayProps {
  message: string;
  type?: 'info' | 'error' | 'warning';
}

export const InfoDisplay: React.FC<InfoDisplayProps> = ({ message, type = 'info' }) => {
  const textColor = type === 'error' ? 'error.main' : 'text.secondary';

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '30vh',
        bgcolor: 'background.paper',
        borderRadius: 1,
        p: 3,
        textAlign: 'center'
      }}
    >
      <Typography variant="h6" color={textColor}>
        {message}
      </Typography>
    </Box>
  );
};
