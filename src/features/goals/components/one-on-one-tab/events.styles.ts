import { Theme, SxProps } from '@mui/material/styles';

export const oneOnOneIndexStyles = {
  mainHeader: {
    container: {
      display: "flex",
      justifyContent: "space-between",
      mb: 4,
      pb: 2
    } as SxProps<Theme>,
    typography: {
      fontSize: '25px',
      fontWeight: '600',
      color: '#092455'
    }
  },

  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    mb: 2
  } as SxProps<Theme>,

  newEventButton: (theme: Theme): SxProps<Theme> => ({
    padding: "6px 24px",
    textTransform: "none",
    background: theme.palette.primary.main,
    borderRadius: "8px",
    fontWeight: 600,
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 6px 15px rgba(0, 0, 0, 0.15)"
    },
    "&.Mui-disabled": {
      background: "#ccc",
      color: "#666",
      boxShadow: "none"
    }
  })
};

export const meetingSchedulerStyles = {
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    pt: 1
  } as SxProps<Theme>,

  formRow: {
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    gap: 2
  } as SxProps<Theme>,

  formControl: {
    backgroundColor: '#F2FBFF',
    borderRadius: '8px',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#BDDFFF'
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#60a5fa'
    },
    '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#3b82f6',
      borderWidth: '2px'
    }
  } as SxProps<Theme>,

  hideScrollbar: {
    '& .MuiMultiSectionDigitalClock-root': {
      // For Firefox
      scrollbarWidth: 'none',
      // For IE/Edge
      '-ms-overflow-style': 'none'
    },
    // For Webkit browsers (Chrome, Safari), target the pseudo-element directly
    '& .MuiList-root::-webkit-scrollbar': {
      width: '0',
      height: '0',
      display: 'none'
    }
  } as SxProps<Theme>,

  recurringSection: {
    border: (theme: Theme) => `1px solid ${theme.palette.divider}`,
    p: 2.5,
    mt: 1,
    '&.MuiPaper-root': {
      boxShadow: 'none !important',
      backgroundImage: 'none !important',
      border: '1px solid #BDDFFF !important'
    }
  } as SxProps<Theme>,

  infoBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
    backgroundColor: '#cfe4fcff',
    color: 'primary.darker',
    borderRadius: 1.5,
    p: 1.5,
    mt: 2,
    borderLeft: (theme: Theme) => `4px solid ${theme.palette.primary.main}`
  } as SxProps<Theme>,

  ordinalText: {
    mt: 0.5,
    pl: 0.5,
    color: '#f5c43dff',
    fontWeight: 500,
    fontSize: '0.8rem'
  } as SxProps<Theme>,

  actionButtonContainer: {
    display: 'flex',
    gap: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%'
  } as SxProps<Theme>,

  pickerSlotProps: {
    layout: {
      sx: {
        borderRadius: '16px',
        overflow: 'hidden',
        color: 'text.primary',
        backgroundColor: 'background.paper',
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        '& .MuiPickersToolbar-root': {
          backgroundColor: 'grey.50',
          color: 'text.primary',
          paddingLeft: '24px',
          '& .MuiTypography-overline': {
            color: 'text.secondary'
          }
        },
        '& .MuiPickersLayout-contentWrapper': {
          backgroundColor: 'background.paper'
        }
      }
    }
  }
};

export const oneOnOneFormStyles: Record<string, SxProps<Theme>> = {
  noDataContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "200px"
  },
  headerContainer: {
    display: "flex",
    justifyContent: "space-between",
    background: "#FFFFFF",
    borderRadius: "25px",
    padding: "20px",
    marginBottom: "40px"
  },
  nameSection: {
    display: "flex",
    gap: 6
  },
  questionText: {
    variant: "h6",
    fontSize: 16,
    fontWeight: 600,
    color: "#334155",
    marginBottom: 2
  },
  feedbackSection: {
    marginTop: 4,
    marginBottom: 3,
    borderTop: "1px solid #a6a7a8"
  },
  feedbackTitle: {
    variant: "h6",
    fontSize: 16,
    fontWeight: 600,
    color: "#334155",
    marginTop: 2,
    marginBottom: 2
  },
  formContainer: {
    background: "#FFFFFF",
    borderRadius: "12px",
    padding: "20px"
  },
  actionButtons: {
    display: "flex",
    gap: 4,
    justifyContent: "center",
    paddingTop: 2,
    paddingBottom: 1
  },
  actionButton: {
    minWidth: "120px"
  }
};
