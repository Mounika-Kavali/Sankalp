import {
  Button, styled, SxProps, Theme
} from "@mui/material";

export const GradientButton = styled(Button)({
  background: "linear-gradient(135deg, #3182CE 0%, #4299E1 100%)",
  color: "white",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #2C5282 0%, #3182CE 100%)",
    boxShadow: "0 6px 15px rgba(49, 130, 206, 0.4)",
    transform: "translateY(-2px)"
  },
  "&:active": {
    transform: "translateY(0)",
    boxShadow: "0 2px 5px rgba(49, 130, 206, 0.3)"
  }
});

export const AccordionQuarterStylings = {
  getAccordionSx: (isExpanded: boolean, _isAccessible: boolean): SxProps<Theme> => ({
    mb: 2,
    border: `1px solid ${isExpanded ? '#3b82f6' : '#E0E0E0'}`,
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
      boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
      borderColor: '#3b82f6'
    },
    '&.Mui-disabled': {
      backgroundColor: '#f5f5f5',
      opacity: 0.7,
      cursor: 'not-allowed',
      '& .MuiAccordionSummary-expandIconWrapper': {
        visibility: 'hidden'
      }
    }
  }),

  getSummarySx: (isExpanded: boolean): SxProps<Theme> => ({
    padding: '12px 16px',
    backgroundColor: isExpanded ? '#EBF5FF' : '#F9FAFB',
    borderRadius: isExpanded ? '10px 10px 0 0' : '10px',
    transition: 'background-color 0.3s ease-in-out',
    '&:hover': {
      backgroundColor: '#EBF5FF'
    },
    '& .MuiAccordionSummary-expandIconWrapper': {
      transition: 'transform 0.3s',
      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }),

  summaryContainerSx: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
    width: '100%'
  },

  summaryTitleSx: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#092455'
  },

  currentBadgeSx: {
    backgroundColor: '#D1E8F6',
    color: '#1E6299',
    padding: '2px 8px',
    borderRadius: '16px',
    fontSize: '0.75rem',
    fontWeight: 600
  },

  approvedBadgeSx: {
    backgroundColor: '#D4EACD',
    color: '#346B2A',
    padding: '2px 8px',
    borderRadius: '16px',
    fontSize: '0.75rem',
    fontWeight: 600
  },

  pendingBadgeSx: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.5
  },

  pendingDotSx: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: '#FBC02D'
  },

  pendingTextSx: {
    fontSize: '0.75rem',
    color: '#f69719'
  },

  detailsSx: {
    backgroundColor: '#ffffff',
    padding: '16px 24px',
    borderTop: '1px solid #E0E0E0',
    borderRadius: '0 0 8px 8px'
  }
};

export const EvaluationPerformanceStyles = {
  actionButtonsContainer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 2,
    mt: 2
  },
  cancelButton: (theme: Theme): SxProps<Theme> => ({
    padding: "4px 40px",
    textTransform: "none",
    color: theme.palette.primary.main,
    borderColor: theme.palette.primary.main
  }),
  saveButton: (theme: Theme): SxProps<Theme> => ({
    padding: "4px 40px",
    textTransform: "none",
    background: theme.palette.primary.main,
    color: "#fff",
    "&:hover": { background: theme.palette.primary.dark }
  })
};

export const SharePerformanceModalStyles = {
  invitedReviewersText: {
    mb: 2,
    color: 'text.secondary'
  },
  actionButtonsContainer: {
    display: 'flex',
    gap: 2
  },
  closeButton: {
    margin: 0
  }
};
