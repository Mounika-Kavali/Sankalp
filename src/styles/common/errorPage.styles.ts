import { styled } from '@mui/material/styles';
import { Box, SxProps, Theme } from '@mui/material';
import ErrorBackgroundImage from '@/assets/images/organisation-logo/404Image.png';

export const ErrorPageContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  height: '88vh',
  width: '100%',
  backgroundColor: theme.palette.primary.dark,
  backgroundImage: `url(${ErrorBackgroundImage})`,
  backgroundSize: 'contain',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center 20%',
  color: theme.palette.common.white
}));

export const goBackButtonSx: SxProps<Theme> = (theme) => ({
  color: theme.palette.common.white,
  marginTop: {
    xs: '60%',
    sm: '45%',
    md: '35%'
  },
  ...theme.typography.h6,
  padding: theme.spacing(1, 2),
  borderBottom: `2px solid ${theme.palette.common.white}`,
  borderRadius: 0,
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    border: `2px solid ${theme.palette.common.white}`
  }
});
