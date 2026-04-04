import { Theme } from "@mui/material";

export const careerGoalCyclesStyles = {
  timelineHeaderTypography: {
    color: "#333333",
    fontWeight: "500",
    marginTop: "50px"
  },
  timelineContainer: {
    marginTop: "20px"
  }
};

export const timelineCardStyles = (theme: Theme, typeColor: string, hasEndDate?: boolean) => ({
  card: {
    width: "100%",
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[3],
    marginBottom: theme.spacing(2),
    height: '40vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default
  },
  header: {
    container: {
      backgroundColor: theme.palette.background.paper,
      borderTopLeftRadius: theme.shape.borderRadius,
      borderTopRightRadius: theme.shape.borderRadius,
      padding: theme.spacing(1.5, 2),
      borderBottom: `1px solid ${theme.palette.divider}`,
      position: 'sticky',
      top: 0,
      zIndex: 1
    },
    title: {
      fontWeight: theme.typography.fontWeightMedium,
      color: theme.palette.text.primary,
      letterSpacing: "0.2px"
    }
  },
  content: {
    container: {
      backgroundColor: theme.palette.grey[50],
      borderBottomLeftRadius: theme.shape.borderRadius,
      borderBottomRightRadius: theme.shape.borderRadius,
      padding: theme.spacing(0),
      flexGrow: 1,
      overflowY: 'auto',
      '&::-webkit-scrollbar': {
        width: '6px'
      },
      '&::-webkit-scrollbar-thumb': {
        backgroundColor: theme.palette.grey[300],
        borderRadius: '10px'
      },
      scrollbarWidth: 'thin',
      scrollbarColor: `${theme.palette.grey[300]} transparent`
    },
    noHistoryText: {
      color: theme.palette.text.secondary,
      padding: theme.spacing(2),
      textAlign: 'center'
    }
  },
  timeline: {
    container: {
      position: 'relative',
      padding: theme.spacing(2)
    },
    entryGrid: {
      display: "grid",
      gridTemplateColumns: "100px 30px 1fr",
      alignItems: "center",
      marginBottom: theme.spacing(2),
      position: "relative"
    },
    date: {
      textAlign: "right",
      paddingRight: theme.spacing(1),
      color: theme.palette.text.secondary,
      whiteSpace: "nowrap",
      marginTop: "1px"
    },
    dotContainer: {
      position: "relative",
      height: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1,
      "&::before": {
        content: '""',
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        width: "2px",
        backgroundColor: typeColor,
        top: 0,
        bottom: 0,
        zIndex: -1
      }
    },
    dot: {
      width: 14,
      height: 14,
      borderRadius: "50%",
      backgroundColor: hasEndDate ? theme.palette.background.paper : typeColor,
      border: `2px solid ${typeColor}`,
      boxShadow: `0 0 0 4px ${theme.palette.background.paper}`,
      transition: "background-color 0.3s ease, border-color 0.3s ease"
    },
    contentCard: {
      backgroundColor: theme.palette.background.paper,
      borderRadius: theme.shape.borderRadius,
      padding: theme.spacing(1.5),
      border: `1px solid ${theme.palette.divider}`,
      boxShadow: theme.shadows[1],
      marginLeft: theme.spacing(1),
      minHeight: "80px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      width: '80%'
    },
    contentTitle: {
      fontWeight: theme.typography.fontWeightBold,
      color: theme.palette.text.primary,
      marginBottom: theme.spacing(0.5)
    },
    contentText: {
      color: theme.palette.text.primary,
      fontWeight: theme.typography.fontWeightRegular,
      whiteSpace: "pre-line",
      lineHeight: 1.4
    }
  }
});

export const careerTimelineStyles = () => ({
  container: {
    display: "flex",
    alignItems: "flex-start",
    gap: 2,
    width: '100%'
  }
});
