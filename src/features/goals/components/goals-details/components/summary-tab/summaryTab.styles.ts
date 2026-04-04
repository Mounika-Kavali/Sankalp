import { Theme, SxProps } from '@mui/material/styles';

export const sectionTitleStyles = (titleFontSize:object) => ({
  color: "#333333",
  fontSize: titleFontSize,
  fontWeight: "600"
});

export const internalCommentsStyles = {
  wrapperPaper: (theme: Theme) => ({
    borderRadius: '12px',
    border: `1px solid ${theme.palette.mode === 'light' ? '#E8F0FF' : 'rgba(255, 255, 255, 0.12)'}`,
    overflow: 'hidden',
    backgroundColor: theme.palette.mode === 'light' ? '#FAFCFF' : 'rgba(30, 40, 60, 0.12)'
  }),

  scrollBox: (theme: Theme) => ({
    maxHeight: '300px',
    overflowY: 'auto',
    p: 1.5,
    '&::-webkit-scrollbar': { width: '6px' },
    '&::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: theme.palette.mode === 'light' ? '#C1D5F5' : 'rgba(255, 255, 255, 0.2)',
      borderRadius: '4px'
    }
  }),

  noCommentsWrapper: (theme: Theme) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '120px',
    backgroundColor: theme.palette.mode === 'light' ? 'rgba(59, 108, 227, 0.03)' : 'rgba(59, 108, 227, 0.05)',
    borderRadius: '10px',
    border: `1px dashed ${theme.palette.mode === 'light' ? '#C1D5F5' : 'rgba(59, 108, 227, 0.3)'}`,
    color: theme.palette.text.secondary
  }),

  noCommentsTextWrapper: (theme: Theme, fontSize: object) => ({
    fontWeight: 500,
    color: theme.palette.mode === 'light' ? '#666' : '#aaa',
    fontSize
  }),

  noCommentsIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'rgba(59, 108, 227, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    mb: 1
  },

  noCommentsText: {
    fontWeight: 500,
    colorLight: '#666',
    colorDark: '#aaa'
  },

  commentCard: (theme: Theme) => ({
    mb: 1.5,
    p: 1.5,
    borderRadius: '10px',
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : 'rgba(59, 108, 227, 0.05)',
    border: `1px solid ${theme.palette.mode === 'light' ? '#E8F0FF' : 'rgba(255, 255, 255, 0.08)'}`,
    transition: 'all 0.2s ease',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(59, 108, 227, 0.1)',
      borderColor: theme.palette.mode === 'light' ? '#C1D5F5' : 'rgba(59, 108, 227, 0.3)',
      transform: 'translateY(-2px)'
    }
  }),

  commentHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    mb: 0.5,
    flexDirection: { xs: 'column', sm: 'row' },
    gap: { xs: 0.5, sm: 0 }
  },

  commentedByName: (theme: Theme, fontSize: object) => ({
    fontWeight: 600,
    color: theme.palette.mode === 'light' ? '#0E132C' : '#fff',
    fontSize
  }),

  commentedDate: (theme: Theme, fontSize: object) => ({
    color: theme.palette.text.secondary,
    fontWeight: 400,
    fontSize,
    backgroundColor: theme.palette.mode === 'light' ? 'rgba(59, 108, 227, 0.08)' : 'rgba(59, 108, 227, 0.15)',
    px: 1,
    py: 0.5,
    borderRadius: '4px',
    minWidth: 'fit-content'
  }),

  commentBody: (theme: Theme, fontSize: object) => ({
    color: theme.palette.text.primary,
    whiteSpace: 'pre-wrap',
    lineHeight: 1.6,
    mt: 1,
    fontSize,
    fontWeight: 400
  }),

  avatar: {
    width: 38,
    height: 38,
    mr: 1.5,
    bgcolor: '#092455',
    boxShadow: '0 2px 6px rgba(59, 108, 227, 0.25)',
    fontWeight: 600,
    border: '2px solid #fff'
  }
};

export const overallRatingsStyles = {
  headerCell: {
    textAlign: "center",
    color: "#092455",
    fontWeight: 700
  } as SxProps<Theme>,

  bodyCell: {
    textAlign: 'center',
    color: '#292D32',
    fontWeight: 500,
    fontSize: '14px',
    verticalAlign: 'middle'
  } as SxProps<Theme>,

  noDataCell: {
    textAlign: 'center',
    py: 3,
    fontWeight: 600
  } as SxProps<Theme>
};

export const summaryTabStyles = {
  wrapperBox: {
    p: 3,
    // bgcolor: "#F2FBFF"
  } as SxProps<Theme>,

  reviewersWrapper: {
    mb: 2,
    display: "flex",
    justifyContent: "flex-end"
  } as SxProps<Theme>,

  sectionPaper: {
    p: 3,
    mb: 3,
    borderRadius: '8px'
  } as SxProps<Theme>,

  sectionDescription: (fontSize: object): SxProps<Theme> => ({
    color: '#595959',
    fontSize,
    fontWeight: "400",
    mt: 1
  }),

  commentsWrapper: {
    p: 3,
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
  } as SxProps<Theme>,

  commentsTitle: (fontSize: object): SxProps<Theme> => ({
    color: "#333333",
    fontSize,
    fontWeight: "600",
    mb: 2,
    borderLeft: '3px solid #3B6CE3',
    pl: 1.5,
    py: 0.5
  })
};
