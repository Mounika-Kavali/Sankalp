import { SxProps, Theme, alpha } from '@mui/material/styles';

export const competencyModalStylings = {
  sectionHeader: {
    mb: 2,
    fontWeight: 600
  },

  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    p: "20px"
  },

  styledCircularProgress: {
    mb: "12px",
    color: "#3182CE"
  },

  loadingText: {
    color: "#555"
  },

  emptyStateContainer: {
    textAlign: "center",
    p: "20px",
    opacity: 0.8
  },

  emptyStateIcon: {
    mb: "12px"
  },

  emptyStateTitle: {
    fontWeight: 600
  },

  emptyStateText: {
    color: "#666"
  },

  categoriesContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  categoryItem: (isEven: boolean, animationDelay: number) => ({
    p: "12px",
    backgroundColor: isEven ? "#F9FAFB" : "#FFFFFF",
    borderRadius: "8px",
    animation: `fadeIn 0.3s ease-in-out ${animationDelay}s both`
  }),

  categoryTitle: {
    fontWeight: 600,
    mb: "4px"
  },

  categoryDescription: {
    lineHeight: 1.5
  }
};

const commonHoverStyles: SxProps<Theme> = {
  transform: 'translateY(-2px)',
  boxShadow: '0 4px 8px rgba(0,0,0,0.08)'
};

const commonActiveStyles: SxProps<Theme> = {
  transform: 'translateY(0)',
  boxShadow: 'none'
};

const commonFocusStyles: SxProps<Theme> = {
  boxShadow: 'none',
  outline: 'none'
};

const commonButtonStyles: SxProps<Theme> = {
  height: "38px",
  transition: "all 0.3s ease",
  px: 2,
  boxShadow: 'none',
  '&:hover': commonHoverStyles,
  '&:active': commonActiveStyles,
  '&:focus': commonFocusStyles
};

export const competenciesIndexStylings: Record<string, SxProps<Theme>> = {
  competenciesContainer: {
    padding: '2vh 2vw',
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
  },
  headerGridContainer: {
    mb: 2,
    justifyContent: "space-between",
    alignItems: "center"
  },
  titleTypography: {
    color: '#2C3E50',
    fontWeight: 600,
    letterSpacing: '0.2px'
  },
  buttonsGridItem: {
    display: 'flex',
    gap: 2
  },
  expandCollapseButton: {
    ...commonButtonStyles,
    backgroundColor: '#F2FBFF',
    borderColor: '#A3C2E3',
    color: '#2C3E50',
    fontWeight: 500,
    '&:hover': {
      borderColor: '#A3C2E3',
      backgroundColor: '#EDF6FF'
    },
    '&:active': {
      ...commonActiveStyles,
      backgroundColor: '#D4E9FF'
    },
    '&:focus': {
      ...commonFocusStyles,
      borderColor: '#A3C2E3'
    },
    '&.Mui-focusVisible': {
      boxShadow: '0 0 0 2px rgba(163, 194, 227, 0.3)'
    }
  },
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
  saveUpdateButton: {
    ...commonButtonStyles,
    backgroundColor: '#E8F4FF',
    color: '#ffffff',
    fontWeight: 600,
    padding: "6px 24px",
    textTransform: "none",
    background: '#092455',
    borderRadius: "8px",
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)'
    },
    '&:active': {
      ...commonActiveStyles,
      backgroundColor: '#C4DFFF'
    },
    '&.Mui-focusVisible': {
      boxShadow: '0 0 0 2px rgba(44, 82, 130, 0.2)'
    },
    '&.Mui-disabled': {
      backgroundColor: '#cccccc',
      color: '#666666',
      border: '2px solid #e0e0e0',
      opacity: 0.6
    }
  },
  expandLessIcon: { color: '#6E8BB7' },
  expandMoreIcon: { color: '#6E8BB7' }
};

export const comProAccordionStylings = {
  getAccordionSx: (theme: Theme, isHighlighted: boolean): SxProps<Theme> => ({
    mb: 3,
    border: `1px solid ${theme.palette.divider}}`,
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
    overflow: "hidden",
    '&:before': { display: 'none' },
    ...(isHighlighted && {
      borderColor: '#307DB7',
      borderWidth: '1px'
    })
  }),

  getAccordionSummarySx: (isHighlighted: boolean, expanded: boolean): SxProps<Theme> => ({
    px: 2.5,
    transition: "background-color 0.3s ease",
    borderRadius: '12px 12px 0 0',
    '&:hover': {
      bgcolor: isHighlighted ? '#9cb5f5ff' : '#EDF6FF'
    },
    '&:active': {
      bgcolor: isHighlighted ? '#3B6CE3' : '#D4E9FF'
    },
    ...(expanded && {
      backgroundColor: alpha('#307DB7', 0.06)
    }),
    '& .MuiAccordionSummary-content': {
      margin: `12px 0`
    },
    '& .MuiAccordionSummary-expandIconWrapper': {
      transition: 'transform 0.3s',
      transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }),

  getExpandIconSx: (isHighlighted: boolean, _expanded: boolean): SxProps<Theme> => ({
    fontSize: "1.85rem",
    color: isHighlighted ? '#307DB7' : '#092455'
  }),

  summaryContainerSx: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    gap: 2
  },

  getSummaryTextSx: (
    _theme: Theme,
    _expanded: boolean,
    isHighlighted: boolean
  ): SxProps<Theme> => ({
    fontSize: '1.5rem',
    color: isHighlighted ? '#307DB7' : '#092455',
    fontWeight: 600
  }),

  pendingIndicatorContainerSx: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    backgroundColor: '#FFF4E5',
    color: '#D97706',
    padding: '6px 12px',
    borderRadius: '99px',
    fontSize: '0.8rem',
    fontWeight: 600
  },

  pendingIndicatorDotSx: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: 'currentColor'
  },

  accordionDetailsSx: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    backgroundColor: '#FFFFFF',
    px: 3,
    py: 3,
    borderTop: `1px solid ${'#E0E5EC'}`
  },

  viewMoreButtonSx: {
    color: '#3C917A',
    fontWeight: 600,
    fontSize: '0.875rem',
    padding: '2px 4px',
    ml: 0.5,
    minWidth: 'auto',
    textTransform: 'none',
    verticalAlign: 'middle',
    '&:hover': {
      backgroundColor: 'transparent',
      textDecoration: 'underline'
    }
  },

  sectionTitleSx: {
    fontWeight: 600,
    fontSize: '1.125rem',
    color: '#1A1A1A'
  },

  fieldsContainerSx: {
    display: "flex",
    alignItems: "flex-start",
    gap: 2.5
  },

  selectFieldDefaultSx: {
    minWidth: "240px",
    maxWidth: "240px",
    backgroundColor: '#F8F9FA',
    '& .MuiInputBase-root': {
      borderRadius: '8px'
    }
  },

  selectFieldExpectedSx: {
    minWidth: "240px",
    maxWidth: "240px",
    backgroundColor: '#e6f5f7ff',
    '& .MuiInputBase-root': {
      borderRadius: '8px'
    }
  },

  descriptionTextFieldSx: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    "& .MuiInputBase-root": {
      borderRadius: "8px",
      color: "#5A6474"
    },
    "& .MuiInputLabel-root": {
      color: "#9BA3AF",
      fontWeight: 500
    }
  },

  expectedDescriptionTextFieldSx: {
    flex: 1,
    backgroundColor: "#e6f5f7ff",
    "& .MuiInputBase-root": {
      borderRadius: "8px",
      color: "#1A1A1A"
    },
    "& .MuiInputLabel-root": {
      color: "#5A6474",
      fontWeight: 500
    },
    "& .MuiOutlinedInput-root": {
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: alpha("#307DB7", 0.5)
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "#307DB7",
        borderWidth: "2px"
      }
    }
  },

  evaluationSectionTitleSx: {
    fontSize: "1.25rem",
    fontWeight: 600,
    mb: 2,
    color: "#1A1A1A"
  },

  getQuarterAccordionSx:
    (isExpanded: boolean, isAccessible: boolean): SxProps<Theme> => ({
      mb: 1.5,
      border: `1px solid ${isExpanded ? "#307DB7" : "#E0E5EC"}`,
      boxShadow: "none",
      borderRadius: "8px",
      transition: "border-color 0.3s ease",
      "&:before": { display: "none" },
      opacity: isAccessible ? 1 : 0.6,
      pointerEvents: isAccessible ? "auto" : "none"
    }),

  getQuarterSummarySx:
    (isExpanded: boolean): SxProps<Theme> => ({
      backgroundColor: isExpanded
        ? alpha("#307DB7", 0.05)
        : "#F8F9FA",
      color: "#1A1A1A",
      fontFamily: "'Inter', sans-serif",
      fontWeight: 500,
      borderRadius: "7px",
      transition: "background-color 0.3s ease",
      "&:hover": {
        backgroundColor: alpha("#307DB7", 0.08)
      }
    }),

  currentBadgeSx: {
    backgroundColor: "#092455",
    color: "white",
    px: 1.5,
    py: 0.5,
    borderRadius: "6px",
    fontSize: "0.75rem",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif"
  },

  defaultSelectLabelSx: {
    fontFamily: "'Inter', sans-serif",
    color: "#9BA3AF",
    fontWeight: 500
  },
  expectedSelectLabelSx: {
    fontFamily: "'Inter', sans-serif",
    color: "#5A6474",
    fontWeight: 500
  },

  quarterSummaryContainerSx: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%"
  },

  quarterDetailsSx: {
    p: 2.5,
    backgroundColor: "#FFFFFF"
  },

  descriptionTextSx: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 400,
    fontSize: "1rem"
  }
};
