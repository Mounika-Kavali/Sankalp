import { SxProps, Theme } from "@mui/material";

const FONT_FAMILY = "Inter, sans-serif";

export const tableContainerStyles: SxProps<Theme> = {
  marginTop: "24px",
  borderRadius: "8px",
  border: "1px solid #EAECF0",
  boxShadow: "0px 1px 2px 0px rgba(16, 24, 40, 0.06), 0px 1px 3px 0px rgba(16, 24, 40, 0.1)",
  overflow: "hidden",
  backgroundColor: "#FFFFFF",
  overflowX: "auto"
};

export const actionButtonContainerStyles: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center'
};

export const deleteIconStyles: SxProps<Theme> = {
  ml: 0.5,
  color: "#667085",
  "&:hover": {
    color: "#B42318"
  }
};

export const tableHeaderCellStyles = (cursor: string = "default"): SxProps<Theme> => ({
  fontFamily: FONT_FAMILY,
  textAlign: "left",
  backgroundColor: "#F9FAFB",
  color: "#667085",
  fontWeight: 500,
  fontSize: "12px",
  padding: "12px 24px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  borderBottom: "1px solid #EAECF0",
  cursor,
  whiteSpace: 'nowrap'
});

export const tableCellStyles = (
  width: string = "auto",
  isClickable: boolean = false
): SxProps<Theme> => ({
  fontFamily: FONT_FAMILY,
  width,
  textAlign: "left",
  fontSize: "14px",
  fontWeight: isClickable ? 600 : 400,
  color: isClickable ? "#1976d2" : "#344054",
  cursor: isClickable ? "pointer" : "default",

  "& .MuiTypography-root": {
    fontFamily: FONT_FAMILY,
    color: "inherit",
    fontWeight: "inherit",
    ...(isClickable && {
      padding: "8px 16px",
      borderRadius: "6px",
      backgroundColor: "#e3f2fd",
      border: "1px solid #bbdefb",
      display: "inline-block",
      transition: "all 0.2s ease-in-out"
    })
  },
  "&:hover": {
    color: isClickable ? "#1565c0" : "#344054",
    backgroundColor: isClickable ? "transparent" : "none",
    "& .MuiTypography-root": isClickable ? {
      backgroundColor: "#bbdefb",
      borderColor: "#90caf9"
    } : {}
  }
});

export const noDataCellStyles: SxProps<Theme> = {
  textAlign: "center",
  padding: "40px 20px",
  fontSize: "14px",
  fontWeight: 500,
  color: "#667085",
  backgroundColor: "#FFFFFF"
};

export const paperStyles = (disabled: boolean): SxProps<Theme> => {
  const disabledStyles = {
    opacity: 0.6,
    pointerEvents: 'none'
  };

  return {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
    p: '12px 16px',
    transition: 'opacity 0.3s ease',
    ...(disabled && disabledStyles)
  };
};

export const typographyStyles: SxProps<Theme> = {
  color: 'text.secondary'
};

export const controlsWrapperStyles: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 2,
  justifyContent: 'center'
};

export const paginationStyles: SxProps<Theme> = {
  '& .MuiPaginationItem-root': {
    border: 'none'
  },
  '& .Mui-selected': {
    backgroundColor: 'rgba(128, 222, 234, 0.3) !important',
    color: '#006064',
    fontWeight: 'bold'
  },
  '& .MuiPaginationItem-root:hover': {
    backgroundColor: 'rgba(128, 222, 234, 0.1)'
  }
};

export const selectStyles: SxProps<Theme> = {
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(0, 0, 0, 0.23)'
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(0, 0, 0, 0.87)'
  }
};
