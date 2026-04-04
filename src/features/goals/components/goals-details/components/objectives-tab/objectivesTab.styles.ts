import { SxProps, Theme } from '@mui/material';

export const ObjectiveDisplayStyles = {
  container: {
    padding: '8px'
  },
  datePickerContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 4,
    mr: 2
  },
  datePickerLabel: {
    fontWeight: 600,
    fontSize: '1rem',
    lineHeight: '150%',
    letterSpacing: 0,
    color: '#334155'
  },
  mandatoryAsterisk: {
    color: 'red',
    fontSize: '1rem'
  },
  datePickerTextField: {
    backgroundColor: '#F2FBFF',
    borderRadius: '8px',
    transition: 'all 0.3s ease-in-out',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#BDDFFF'
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#BDDFFF'
    },
    '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#BDDFFF',
      borderWidth: '2px'
    }
  }
};

export const ObjectivesIndexStyles = {
  mainContainerSx: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transition: 'all 0.3s ease-in-out'
  },
  headerGridSx: {
    mb: 2,
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center"
  },
  titleGridSx: {
    display: 'flex',
    justifyContent: 'center'
  },
  titleTypographySx: {
    color: '#2C3E50',
    fontWeight: 600,
    letterSpacing: '0.2px',
    fontSize: "32px",
    borderBottom: "2px solid #D9DBE9",
    paddingBottom: "8px",
    position: "relative",
    textAlign: 'center',
    '&:after': {
      content: '""',
      position: 'absolute',
      bottom: '-2px',
      left: '50%',
      width: '40%',
      height: '3px',
      backgroundColor: '#3b82f6',
      transform: 'translateX(-50%)',
      transition: 'width 0.3s ease-in-out'
    },
    '&:hover:after': {
      width: '60%'
    }
  },
  actionsGridSx: (addWindow: boolean) => ({
    display: 'flex',
    gap: 2,
    justifyContent: 'flex-end',
    visibility: addWindow ? "hidden" : "visible"
  }),
  toggleButtonSx: {
    height: "38px",
    transition: "all 0.3s ease",
    backgroundColor: '#F2FBFF',
    borderColor: '#A3C2E3',
    color: '#2C3E50',
    fontWeight: 500,
    px: 2,
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
      borderColor: '#6E8BB7',
      backgroundColor: '#EDF6FF'
    },
    '&:active': {
      transform: 'translateY(0)',
      boxShadow: 'none',
      backgroundColor: '#D4E9FF'
    },
    '&:focus': {
      boxShadow: 'none',
      outline: 'none'
    },
    '&.Mui-focusVisible': {
      boxShadow: '0 0 0 2px rgba(44, 82, 130, 0.2)'
    }
  },
  addButtonSx: (theme: Theme) => ({
    padding: "6px 24px",
    textTransform: "none",
    background: theme.palette.primary.main,
    borderRadius: "8px",
    fontWeight: 600,
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)'
    },
    '&.Mui-disabled': {
      backgroundColor: '#cccccc',
      color: '#666666',
      border: '2px solid #e0e0e0',
      opacity: 0.6,
      boxShadow: 'none'
    }
  }),
  descriptionTextSx: {
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "26px",
    letterSpacing: 0,
    color: "#464362",
    padding: '10px 0px',
    textAlign: "center",
    maxWidth: "600px",
    margin: '0 auto 20px',
    animation: "fadeIn 0.5s ease-in-out",
    "@keyframes fadeIn": {
      "0%": { opacity: 0, transform: "translateY(10px)" },
      "100%": { opacity: 1, transform: "translateY(0)" }
    }
  },
  contentContainerSx: {
    width: "100%",
    maxWidth: "90%",
    animation: "fadeIn 0.5s ease-in-out",
    "@keyframes fadeIn": {
      "0%": { opacity: 0, transform: "translateY(10px)" },
      "100%": { opacity: 1, transform: "translateY(0)" }
    }
  },
  accordionItemSx: (index: number) => ({
    animation: `fadeIn 0.5s ease-in-out ${index * 0.1}s`,
    "@keyframes fadeIn": {
      "0%": { opacity: 0, transform: "translateY(10px)" },
      "100%": { opacity: 1, transform: "translateY(0)" }
    }
  }),
  noGoalsContainerSx: {
    width: '100%',
    textAlign: 'center',
    padding: '40px 0',
    color: '#6b7280',
    fontStyle: 'italic'
  }
};

export const ObjAccordionStyles = {
  getAccordionContainerSx: (_isHighlighted: boolean): SxProps<Theme> => ({
    mb: 2,
    border: 'none',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    borderRadius: '8px',
    overflow: 'hidden',
    '&:before': { display: 'none' },
    '&.Mui-expanded': {
      boxShadow: `0px 4px 8px rgba(0, 0, 0, 0.1)`
    }
  }),
  getExpandIconSx: (isHighlighted: boolean, isExpanded: boolean): SxProps<Theme> => ({
    transition: 'transform 0.3s',
    color: isHighlighted ? '#307DB7' : '#092455',
    fontSize: isExpanded ? '2rem' : '1.5rem'
  }),
  getAccordionSummarySx: (isHighlighted: boolean, isExpanded: boolean, _theme: Theme)
  : SxProps<Theme> => ({
    transition: 'background-color 0.3s ease',
    py: 1,
    '&:hover': {
      bgcolor: isHighlighted ? '#9cb5f5ff' : '#EDF6FF'
    },
    '&:active': {
      bgcolor: isHighlighted ? '#3B6CE3' : '#D4E9FF'
    },
    '&:focus': { outline: 'none' },
    '&.Mui-focusVisible': {
      bgcolor: '#EDF6FF',
      boxShadow: 'inset 0 0 0 1px #A3C2E3'
    },
    '& .MuiAccordionSummary-content': {
      margin: '4px 0'
    },
    '& .MuiAccordionSummary-expandIconWrapper': {
      transition: 'transform 0.3s',
      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }),
  summaryContentContainer: {
    display: 'flex',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  getSummaryTitleSx: (isHighlighted: boolean, isExpanded: boolean): SxProps<Theme> => ({
    fontSize: isExpanded ? '28px' : '20px',
    fontWeight: 600,
    color: isHighlighted ? '#307DB7' : '#092455'
  }),
  summaryActionsContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 1
  },
  pendingQuarterLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.5
  },
  pendingQuarterDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: '#FBC02D'
  },
  pendingQuarterStatus: {
    fontSize: '0.75rem',
    color: '#f69719'
  },
  deleteButton: {
    color: '#ef4444',
    marginRight: '32px',
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      transform: 'scale(1.1)'
    },
    '&.Mui-disabled': {
      color: '#ccc',
      pointerEvents: 'none'
    }
  },
  accordionDetailsSx: {
    px: 3,
    backgroundColor: '#ffffff',
    maxHeight: '600px', // main accordion scrollable area
    overflowY: 'auto',
    animation: 'fadeIn 0.3s ease-in-out',
    '@keyframes fadeIn': {
      '0%': { opacity: 0, transform: 'translateY(10px)' },
      '100%': { opacity: 1, transform: 'translateY(0)' }
    }
  },
  editButtonContainer: {
    display: 'flex',
    justifyContent: 'center'
  },
  editButtonSx: {
    padding: '6px 40px',
    textTransform: 'none'
  },
  quarterlyEvaluationContainer: {
    width: '100%',
    mt: 2
  },
  evaluationSectionTitleSx: {
    fontSize: '1.1rem',
    fontWeight: 600,
    mb: 2,
    color: (theme: Theme) => theme.palette.primary.light
  },
  getQuarterlyAccordionContainerSx: (isExpanded: boolean, theme: Theme): SxProps<Theme> => ({
    mb: 2,
    border: `1px solid ${isExpanded ? theme.palette.primary.light : theme.palette.divider}`,
    borderRadius: '4px',
    '&:before': { display: 'none' },
    opacity: 1,
    pointerEvents: 'auto'
  }),
  getQuarterlyExpandIconSx: (isExpanded: boolean, isApproved: boolean | undefined)
  : SxProps<Theme> => {
    let colorValue: string;
    if (isExpanded) {
      colorValue = 'white';
    } else if (isApproved) {
      colorValue = '#4CAF50';
    } else {
      colorValue = 'text.secondary';
    }
    return {
      color: colorValue
    };
  },
  getQuarterlyAccordionSummarySx: (isExpanded: boolean, theme: Theme): SxProps<Theme> => ({
    bgcolor: isExpanded ? theme.palette.primary.light : theme.palette.grey[100],
    color: isExpanded ? 'white' : theme.palette.text.primary,
    borderRadius: isExpanded ? '4px 4px 0 0' : '4px'
  }),
  quarterlySummaryContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
  },
  quarterlySummaryTitle: {
    fontWeight: 500
  },
  currentQuarterLabel: {
    bgcolor: (theme: Theme) => theme.palette.success.main,
    color: 'white',
    px: 1.5,
    py: 0.5,
    borderRadius: 1,
    fontSize: '0.75rem',
    fontWeight: 500
  },
  quarterlyAccordionDetailsSx: (theme: Theme): SxProps<Theme> => ({
    p: 2,
    backgroundColor: theme.palette.grey[50]
  })
};

export const AddObjectiveStyles = {
  mainContainer: {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    animation: "fadeIn 0.4s ease-in-out",
    "@keyframes fadeIn": {
      "0%": { opacity: 0, transform: "translateY(10px)" },
      "100%": { opacity: 1, transform: "translateY(0)" }
    }
  },
  richTextEditorSx: {
    mb: 2
  },
  dateFieldContainer: {
    display: "flex",
    justifyContent: "flex-end"
  },
  actionsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    padding: "10px"
  },
  closeButtonSx: (theme: Theme) => ({
    padding: "4px 40px",
    textTransform: "none",
    color: theme.palette.secondary.light,
    borderColor: theme.palette.secondary.light
  }),
  saveButtonSx: (theme: Theme) => ({
    padding: "4px 40px",
    textTransform: "none",
    background: theme.palette.primary.main,
    color: "#fff",
    "&:hover": { background: theme.palette.primary.dark }
  })
};
