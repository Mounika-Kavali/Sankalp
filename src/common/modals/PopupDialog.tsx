import { ReactNode } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton
} from "@mui/material";
import Icon from "../../components/icons/Icon";

interface PopupDialogProps {
  open: boolean;
  onClose: () => void;
  header?: ReactNode;
  body?: ReactNode;
  footer?: ReactNode;
  width?: string;
}

function PopupDialog({
  open,
  onClose,
  header,
  body,
  footer,
  width = "30%"
}: Readonly<PopupDialogProps>) {
  const handleClose = (
    _event: object,
    reason: "backdropClick" | "escapeKeyDown"
  ) => {
    if (reason === "backdropClick" || reason === "escapeKeyDown") {
      return;
    }
    onClose();
  };
  return (
    <Dialog
      onClose={handleClose}
      open={open}
      disableEscapeKeyDown
      sx={{ "& .MuiDialog-paper": { width, maxWidth: "70%" } }}
    >
      {header && (
        <DialogTitle
          sx={{ m: 0, p: 2, color: (theme) => theme.palette.primary.light }}
        >
          {header}
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500]
            }}
          >
            <Icon name="cross" fontSize="small" />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent dividers>{body}</DialogContent>
      {footer && (
        <DialogActions sx={{ justifyContent: "center" }}>
          {footer}
        </DialogActions>
      )}
    </Dialog>
  );
}

// Default props for PopupDialog
PopupDialog.defaultProps = {
  header: null,
  body: null,
  footer: null
};

export default PopupDialog;
