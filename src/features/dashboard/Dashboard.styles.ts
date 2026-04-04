import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

export const dashboardTabsContainer = (theme: Theme): SxProps => ({
  display: "flex",
  marginTop: "1vh",
  gap: "2vw",
  backgroundColor: theme.palette.common.white,
  borderRadius: "8px",
  padding: "8px 16px",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
  width: "fit-content"
});

export const tabButton = (
  theme: Theme,
  isSelected: boolean
): SxProps => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 16px",
  borderRadius: "6px",
  backgroundColor: isSelected ? theme.palette.grey[100] : "transparent",
  "&:hover": {
    backgroundColor: isSelected
      ? theme.palette.grey[100]
      : theme.palette.grey[50]
  },
  "&:focus": {
    outline: "none"
  },
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-8px",
    left: "0",
    width: "100%",
    height: "2px",
    backgroundColor: isSelected
      ? theme.palette.primary.main
      : "transparent",
    transition: "background-color 0.3s ease"
  }
});

export const tabIconStyle = (theme: Theme, isSelected: boolean): SxProps => ({
  fontSize: "20px",
  color: isSelected
    ? theme.palette.primary.main
    : theme.palette.text.secondary
});

export const tabHeadingStyle = (
  theme: Theme,
  fontSize: {
  xs?: string;
  sm?: string;
  md?: string;
  lg?: string;
  xl?: string;
},
  isSelected: boolean
): SxProps => ({
  fontSize,
  fontWeight: isSelected ? 500 : 400,
  color: isSelected
    ? theme.palette.text.primary
    : theme.palette.text.secondary
});
