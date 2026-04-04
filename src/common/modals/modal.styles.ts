import {
  Button,
  Dialog,
  styled,
  SxProps,
  Theme,
  DialogTitle as MuiDialogTitle,
  DialogContent as MuiDialogContent,
  DialogActions as MuiDialogActions,
  Typography,
  Box
} from "@mui/material";

export const modalWrapperSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

export const modalBoxSx: SxProps<Theme> = {
  width: 400,
  maxWidth: "90%",
  bgcolor: "background.paper",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
  p: 3,
  borderRadius: 2,
  textAlign: "center",
  border: "1px solid rgba(0, 0, 0, 0.05)"
};

export const modalTextSx: SxProps<Theme> = {
  mb: 3,
  color: "#374151",
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: 1.5,
  padding: "0 8px"
};

export const modalActionsSx: SxProps<Theme> = {
  display: "flex",
  justifyContent: "center",
  gap: 3,
  mt: 3,
  mb: 1
};

export const outlinedBtnSx: SxProps<Theme> = {
  padding: "8px 24px",
  borderRadius: "4px",
  textTransform: "none",
  border: "1px solid #d1d5db",
  backgroundColor: "#ffffff",
  color: "#4b5563",
  fontWeight: 500,
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: "#f3f4f6",
    borderColor: "#9ca3af",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.12)",
    transform: "translateY(-1px)"
  }
};

export const containedBtnSx: SxProps<Theme> = {
  padding: "8px 24px",
  borderRadius: "4px",
  textTransform: "none",
  fontWeight: 500,
  boxShadow: "0 2px 4px rgba(239, 68, 68, 0.25)",
  transition: "all 0.2s ease",
  "&:hover": {
    boxShadow: "0 4px 6px rgba(239, 68, 68, 0.3)",
    transform: "translateY(-1px)"
  }
};

export const StyledDialog = styled(Dialog)({
  "& .MuiPaper-root": {
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
    overflow: "hidden",
    background: "linear-gradient(to bottom, #F8FAFF, #FFFFFF)",
    border: "1px solid rgba(224, 234, 245, 0.8)"
  }
});

export const DialogTitle = styled(MuiDialogTitle)({
  background: "linear-gradient(135deg, #EDF6FF 0%, #F2FBFF 100%)",
  borderBottom: "1px solid #E0EAF5",
  padding: "24px 28px",
  position: "relative",
  overflow: "hidden",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "4px",
    background: "linear-gradient(90deg, #3182CE, #63B3ED)"
  }
});

export const TitleText = styled(Typography)({
  fontWeight: 600,
  color: "#2C3E50",
  letterSpacing: "0.2px",
  textShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
  position: "relative",
  display: "inline-block",
  paddingLeft: "16px",
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: "50%",
    transform: "translateY(-50%)",
    width: 4,
    height: "70%",
    background: "linear-gradient(to bottom, #3182CE, #63B3ED)",
    borderRadius: "4px"
  }
});

export const DialogContent = styled(MuiDialogContent)({
  padding: 0
});

export const ContentContainer = styled(Box)({
  padding: 32
});

export const DialogActions = styled(MuiDialogActions)({
  padding: 24,
  borderTop: "1px solid #E0EAF5",
  background: "linear-gradient(to right, #F8FAFF, #F2FBFF)",
  display: "flex",
  justifyContent: "center"
});

export const CloseButton = styled(Button)({
  background: "linear-gradient(135deg, #3182CE 0%, #4299E1 100%)",
  color: "white",
  paddingLeft: 32,
  paddingRight: 32,
  paddingTop: 8,
  paddingBottom: 8,
  borderRadius: "8px",
  fontWeight: 500,
  letterSpacing: "0.3px",
  boxShadow: "0 4px 10px rgba(49, 130, 206, 0.3)",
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
