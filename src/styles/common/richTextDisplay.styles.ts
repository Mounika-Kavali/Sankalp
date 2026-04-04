import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';

export const Wrapper = styled(Box)(() => ({
  padding: '8px 16px',
  marginBottom: '10px'
}));

export const StyledLabel = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: '14px',
  lineHeight: '120%',
  letterSpacing: 0,
  color: "#334155",
  marginBottom: '10px'
}));

export const DisplayContainer = styled(Box)(() => ({
  backgroundColor: '#F2FBFF',
  borderRadius: '8px',
  padding: '12px',
  minHeight: '60px',
  maxHeight: '200px',
  overflow: 'auto',
  border: '1px solid #BDDFFF',
  '& img': {
    maxWidth: '100%',
    height: 'auto'
  },
  '& p, & ul, & ol, & h1, & h2, & h3': {
    margin: '0 0 8px 0'
  }
}));
