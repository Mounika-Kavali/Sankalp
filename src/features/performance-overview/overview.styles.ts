import { SxProps, Theme } from '@mui/material';

// EmployeeKanbanBoard constants
export const KANBAN_BOARD_STYLES: SxProps<Theme> = {
  borderRadius: '12px',
  minHeight: 'calc(100vh - 180px)',
  height: 'calc(100vh - 180px)',
  boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
  bgcolor: 'background.default',
  position: 'relative',
  overflow: 'hidden',
  py: 2,
  px: { xs: 1, md: 2 },
  display: 'flex',
  flexDirection: 'column'
};

export const KANBAN_COLUMNS_CONTAINER_STYLES: SxProps<Theme> = {
  display: 'flex',
  flexWrap: 'nowrap',
  justifyContent: 'center',
  alignItems: 'flex-start',
  gap: 1,
  width: '100%',
  flexGrow: 1,
  minHeight: '0',
  overflowX: 'auto',
  overflowY: 'hidden',
  pb: 1,
  '&::-webkit-scrollbar': {
    height: '10px',
    backgroundColor: 'white'
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: 'white',
    borderRadius: '10px'
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: '#092455',
    borderRadius: '10px',
    cursor: 'grab',
    border: '2px solid white'
  },
  '&::-webkit-scrollbar-thumb:hover': {
    backgroundColor: '#0d2e80',
    cursor: 'grabbing'
  },
  scrollbarWidth: 'thin',
  scrollbarColor: '#092455 white'
};

// EmployeeColumn constants
export const EMPLOYEE_COLUMN_STYLES: SxProps<Theme> = {
  flex: '0 0 100px',
  minWidth: '16%',
  maxWidth: '16%',
  overflow: 'hidden',
  boxSizing: 'border-box',
  bgcolor: 'background.paper',
  borderRadius: '8px',
  p: 1,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
  transition: 'box-shadow 0.2s ease-in-out',
  '&:hover': {
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)'
  }
};

export const COLUMN_HEADER_STYLES = (stageColor: string): SxProps<Theme> => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  mb: 1,
  pb: 0.5,
  borderBottom: `2px solid ${stageColor}`,
  color: stageColor
});

export const COLUMN_INDICATOR_STYLES = (stageColor: string): SxProps<Theme> => ({
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  bgcolor: stageColor,
  mr: 0.5
});

export const COLUMN_COUNT_BADGE_STYLES = (stageColor: string): SxProps<Theme> => ({
  ml: 1,
  bgcolor: stageColor,
  color: '#fff',
  borderRadius: '8px',
  px: 0.8,
  py: 0.1,
  fontSize: '0.7rem',
  fontWeight: 600,
  lineHeight: 1,
  display: 'inline-flex',
  alignItems: 'center',
  height: '20px'
});

export const NO_EMPLOYEES_BOX_STYLES: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 80,
  height: '10vh',
  border: '1px dashed #e0e0e0',
  borderRadius: '4px',
  backgroundColor: 'rgba(0, 0, 0, 0.02)',
  color: 'text.secondary',
  p: 0.5,
  my: 0.2
};

export const NO_EMPLOYEES_ICON_STYLES: SxProps<Theme> = {
  fontSize: 30,
  mb: 0.5,
  color: '#bdbdbd'
};

export const EMPLOYEES_LIST_STYLES: SxProps<Theme> = {
  flexGrow: 1,
  p: 0.2,
  borderRadius: 2,
  minHeight: 0,
  maxHeight: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  flexDirection: 'column',
  alignItems: 'center',
  overflowY: 'auto',
  overflowX: 'hidden',
  '&::-webkit-scrollbar': {
    width: '8px',
    backgroundColor: 'transparent'
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: 'transparent',
    borderRadius: '10px'
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: '#bdbdbd',
    borderRadius: '10px',
    cursor: 'pointer',
    border: '2px solid transparent'
  },
  '&::-webkit-scrollbar-thumb:hover': {
    backgroundColor: '#9e9e9e'
  },
  scrollbarWidth: 'thin',
  scrollbarColor: '#bdbdbd transparent'
};

// EmployeeCard constants
export const EMPLOYEE_CARD_STYLES = (stageColor: string): SxProps<Theme> => ({
  mb: 1,
  borderLeft: `3px solid ${stageColor}`,
  borderRadius: '6px',
  transition: 'transform 0.1s ease-in-out, box-shadow 0.1s ease-in-out',
  boxShadow: 'rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px',
  '&:hover': {
    transform: 'translateY(-1px)',
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)'
  },
  minHeight: '15vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  overflow: 'hidden',
  width: 'calc(100% - 1vw)'
});

export const EMPLOYEE_CARD_CONTENT_STYLES: SxProps<Theme> = {
  p: 1,
  pb: 1,
  '&:last-child': { pb: 1 },
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  justifyContent: 'flex-start',
  gap: 0.2
};

export const EMPLOYEE_NAME_STYLES: SxProps<Theme> = {
  lineHeight: 1.2,
  fontWeight: 600,
  fontFamily: '"Inter", sans-serif',
  mb: 0.5
};

export const VIEW_APPRAISAL_BUTTON_CONTAINER_STYLES: SxProps<Theme> = {
  mt: 'auto',
  width: '100%'
};

export const VIEW_APPRAISAL_BUTTON_STYLES = (stageColor: string, theme: Theme): SxProps<Theme> => ({
  backgroundColor: stageColor,
  color: 'white',
  '&:hover': {
    backgroundColor: theme.palette.augmentColor({ color: { main: stageColor } }).dark
  },
  '&:disabled': {
    backgroundColor: '#e0e0e0',
    color: '#9e9e9e',
    cursor: 'not-allowed'
  },
  borderRadius: '4px',
  textTransform: 'none',
  fontWeight: 'bold',
  py: 0.5,
  px: 1
});

export const performanceOverviewStyles = {
  pageContainer: {
    p: 3,
    pt: 1,
    minHeight: '100vh'
  },
  title: {
    mb: 2
  },
  tabsAndButtonsContainer: {
    mb: 2,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  },
  tabs: {
    borderBottom: 1,
    borderColor: 'divider'
  },
  tab: {
    border: 'none',
    outline: 'none',
    boxShadow: 'none',
    '&:focus': {
      outline: 'none',
      boxShadow: 'none',
      border: 'none'
    },
    '&:active': {
      outline: 'none',
      boxShadow: 'none',
      border: 'none'
    },
    '&.Mui-selected': {
      outline: 'none',
      boxShadow: 'none',
      border: 'none'
    }
  },
  tabIndicator: {
    height: '2px',
    backgroundColor: 'primary.main'
  },
  toggleButtonContainer: {
    ml: 2
  },
  button: {
  }
};

export const ManagerPerformanceViewComponentStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    mt: 2
  },
  managerSection: {
    border: '1px solid #e0e0e0',
    borderRadius: 2,
    p: 3,
    backgroundColor: '#f9f9f9'
  },
  managerHeader: {
    mb: 2,
    pb: 1,
    borderBottom: '1px solid #e0e0e0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  stagesContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: 2
  },
  stageColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    p: 1,
    border: '1px solid #f0f0f0',
    borderRadius: 1,
    backgroundColor: '#ffffff',
    minHeight: '150px'
  },
  stageHeader: (color: string) => ({
    backgroundColor: color,
    color: 'white',
    p: 0.5,
    borderRadius: 1,
    textAlign: 'center',
    mb: 1
  }),
  noEmployeesMessage: {
    textAlign: 'center',
    color: 'text.secondary',
    fontSize: '0.8rem',
    mt: 2
  }
};
export const BREAKPOINT_WIDTHS = {
  SEARCH_FIELD_DESKTOP: '20vw',
  SORT_FIELD_MIN: 200,
  MANAGER_FIELD_MIN: 200
};
export const PERFORMANCE_HEADER_STYLES = {
  FIELD_DIMENSIONS: {
    SEARCH_FIELD_DESKTOP_WIDTH: '20vw',
    SORT_FIELD_MIN_WIDTH: 200,
    MANAGER_FIELD_MIN_WIDTH: 200
  },
  LAYOUT: {
    OUTER_BOX: {
      mb: 2,
      display: "flex",
      gap: 3,
      width: "100%",
      alignItems: "center",
      justifyContent: "flex-end"
    },
    OUTER_BOX_MD_DOWN: {
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2
    },
    INNER_BOX: {
      display: "flex",
      gap: 2
    },
    INNER_BOX_SM_DOWN: {
      flexDirection: "column"
    }
  }
};

export const EMPLOYEE_HEADER_STYLES = {
  FIELD_DIMENSIONS: {
    SEARCH_FIELD_DESKTOP_WIDTH: '20vw',
    SORT_FIELD_MIN_WIDTH: 200,
    MANAGER_FIELD_MIN_WIDTH: 200
  },
  LAYOUT: {
    OUTER_BOX: {
      mb: 2,
      display: "flex",
      gap: 3,
      width: "100%",
      alignItems: "center",
      justifyContent: "flex-end"
    },
    OUTER_BOX_MD_DOWN: {
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2
    },
    INNER_BOX: {
      display: "flex",
      gap: 2
    },
    INNER_BOX_SM_DOWN: {
      flexDirection: "column"
    }
  }
};

export const EMPLOYEE_CARD_UI_STYLES = {
  CARD_CONTAINER: (stageColor: string) => ({
    minWidth: 180,
    maxWidth: 200,
    width: 200,
    minHeight: 'fit-content',
    m: 1,
    borderLeft: `6px solid ${stageColor}`,
    boxShadow: 3,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'stretch'
  }),
  CARD_CONTENT_SECTION: {
    padding: '16px',
    '&:last-child': {
      paddingBottom: '16px'
    },
    display: 'flex',
    flexDirection: 'column'
  },
  EMPLOYEE_NAME_TEXT: {
    fontWeight: 'bold',
    mb: 1,
    fontSize: '1rem'
  },
  ID_TEXT: {
    mb: 0.2
  },
  CYCLE_TEXT: {
    mb: 1
  },
  BUTTON_CONTAINER_BOX: {
    mt: 'auto',
    pt: 1
  },
  APPRAISAL_BUTTON: (stageColor: string, theme: Theme) => ({
    backgroundColor: stageColor,
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: stageColor,
      opacity: 0.9,
      color: theme.palette.common.white
    },
    '&.Mui-disabled': {
      backgroundColor: theme.palette.action.disabledBackground,
      color: theme.palette.action.disabled
    }
  })
};
export const performanceOverviewUIStyles = {
  pageContainer: {
    padding: 3
    // backgroundColor: '#F7F8FC'
  },
  title: {
    fontWeight: 'bold',
    color: '#333'
  },
  tabs: {
    borderBottom: 1,
    borderColor: 'divider'
  },
  tab: {
    textTransform: 'none',
    fontWeight: 600
  },
  tabIndicator: {
    backgroundColor: '#1976d2' // Example color
  },
  box: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
    flexWrap: 'wrap',
    gap: 2
  }
};

export const tabStyle: SxProps<Theme> = {
  minHeight: 'auto',
  minWidth: 'auto',
  padding: '12px 16px',
  textTransform: 'none',
  fontWeight: 500,
  color: 'text.secondary',

  '&.Mui-selected': {
    color: 'primary.main',
    fontWeight: 700
  },

  '&:focus': {
    outline: 'none'
  }
};
