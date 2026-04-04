import {
  Box, Grid, Typography, SxProps, Theme
} from '@mui/material';
import { CSSProperties } from 'react';
import Login from './Login';
import sparityLogo from '@/assets/images/organisation-logo/sparityLogo.png';

const PAGE_TEXT = {
  TITLE_L1: { P1: 'Your', P2: 'Companion', P3: ', Presented' },
  TITLE_L2: { P1: 'by', P2: 'Sparity' },
  WELCOME_L1: { P1: 'Welcome', P2: 'to the' },
  WELCOME_L2: { P1: 'Sparity', P2: 'Community' }
};

const sxStyles: { [key: string]: SxProps<Theme> } = {
  leftSide: {
    backgroundColor: 'black',
    display: { xs: 'none', md: 'flex' },
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    color: 'white',
    textAlign: 'center',
    height: '100vh'
  },
  rightSide: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    height: '100vh'
  },
  titleText: { fontWeight: 100 },
  logo: { marginBottom: 4 },
  welcomeSection: { marginBottom: '3.125rem' }
};

const cssStyles: { [key: string]: CSSProperties } = {
  logoImage: { width: '150px', height: 'auto' },
  welcomeText: { color: '#194380', fontWeight: 600 }
};

function Index() {
  return (
    <Grid container sx={{ height: '100vh' }}>
      <Grid item xs={12} md={6} sx={sxStyles.leftSide}>
        <Typography variant="h4" sx={sxStyles.titleText} gutterBottom>
          {PAGE_TEXT.TITLE_L1.P1}
          {' '}
          <b>{PAGE_TEXT.TITLE_L1.P2}</b>
          {' '}
          {PAGE_TEXT.TITLE_L1.P3}
        </Typography>
        <Typography variant="h4" sx={sxStyles.titleText}>
          {PAGE_TEXT.TITLE_L2.P1}
          {' '}
          <b>{PAGE_TEXT.TITLE_L2.P2}</b>
        </Typography>
      </Grid>
      <Grid item xs={12} md={6} sx={sxStyles.rightSide}>
        <Box sx={sxStyles.logo}>
          <img src={sparityLogo} alt="Sparity Logo" style={cssStyles.logoImage} />
        </Box>
        <Typography variant="h5">
          <b style={cssStyles.welcomeText}>{PAGE_TEXT.WELCOME_L1.P1}</b>
          {' '}
          {PAGE_TEXT.WELCOME_L1.P2}
        </Typography>
        <Typography variant="h5" sx={sxStyles.welcomeSection}>
          <b style={cssStyles.welcomeText}>{PAGE_TEXT.WELCOME_L2.P1}</b>
          {' '}
          {PAGE_TEXT.WELCOME_L2.P2}
        </Typography>
        <Login />
      </Grid>
    </Grid>
  );
}

export default Index;
