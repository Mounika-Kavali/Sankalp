// GoalsHeader/a.styles.ts
import { SxProps } from '@mui/system';

export const buttonBaseStyles = {
  padding: "5px 10px",
  textTransform: "none",
  borderRadius: "8px",
  fontWeight: 600,
  transition: 'all 0.2s ease',
  '&:hover': {
    transform: 'translateY(-2px)'
  },
  '&.Mui-disabled': {
    background: '#c2c2c2ff',
    color: '#FFFFFF',
    opacity: 0.8,
    boxShadow: 'none'
  }
};

export const headerButtonStyles: Record<string, SxProps> = {
  buttonContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '12px',
    padding: '0',
    flexWrap: 'wrap',
    marginLeft: 'auto'
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  submitButton: {
    ...buttonBaseStyles,
    background: "white",
    color: '#092455',
    boxShadow: '0 4px 8px rgba(59, 108, 227, 0.25)',
    '&:hover': {
      ...buttonBaseStyles['&:hover'],
      color: 'white',
      background: "#204CBD",
      boxShadow: '0 6px 12px rgba(59, 108, 227, 0.35)'
    }
  },
  shareButton: {
    ...buttonBaseStyles,
    background: "#aa7ae7",
    boxShadow: '0 4px 8px rgba(181, 121, 230, 0.25)',
    '&:hover': {
      ...buttonBaseStyles['&:hover'],
      background: "#8338e3",
      boxShadow: '0 6px 12px rgba(126, 39, 167, 0.35)'
    }
  },
  approveButton: {
    ...buttonBaseStyles,
    background: "#4CAF50",
    boxShadow: '0 4px 8px rgba(76, 175, 80, 0.25)',
    '&:hover': {
      ...buttonBaseStyles['&:hover'],
      background: "#45a049",
      boxShadow: '0 6px 12px rgba(76, 175, 80, 0.35)'
    }
  },
  rejectButton: {
    ...buttonBaseStyles,
    background: "#F44336",
    boxShadow: '0 4px 8px rgba(244, 67, 54, 0.25)',
    '&:hover': {
      ...buttonBaseStyles['&:hover'],
      background: "#e53935",
      boxShadow: '0 6px 12px rgba(244, 67, 54, 0.35)'
    }
  },
  startRatingButton: {
    ...buttonBaseStyles,
    background: "#3B6CE3",
    boxShadow: '0 4px 8px rgba(59, 108, 227, 0.25)',
    '&:hover': {
      ...buttonBaseStyles['&:hover'],
      background: "#204CBD",
      boxShadow: '0 6px 12px rgba(59, 108, 227, 0.35)'
    }
  }
};

export const headerIndexStyles: Record<string, SxProps> = {
  container: {
    height: 'fit-content',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: '#092455',
    borderRadius: '12px',
    padding: '10px'
  },
  topBar: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    padding: '0',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: '10px'
  },
  infoContainer: {
    display: 'flex',
    height: 'fit-content',
    flexDirection: 'row',
    width: '65vw',
    justifyContent: 'flex-start',
    gap: '12px',
    backgroundColor: 'transparent'
  }
};
