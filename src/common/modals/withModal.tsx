/* eslint-disable react/jsx-props-no-spreading */
import { ComponentType } from "react";
import {
  Modal,
  Box,
  IconButton,
  Fade,
  Typography,
  useTheme,
  Divider
} from "@mui/material";
import Icon from "../../components/icons/Icon";

interface WithModalProps {
  title?: string;
  open: boolean;
  onClose: () => void;
  size?: "small" | "medium" | "large";
}

const getWidthFromSize = (
  size: "small" | "medium" | "large" | undefined
): string => {
  switch (size) {
    case "small":
      return "660px";
    case "medium":
      return "720px";
    case "large":
      return "80%";
    default:
      return "auto";
  }
};

const withModal = <P extends object>(WrappedComponent: ComponentType<P>) => {
  function ModalComponent(props: P & WithModalProps) {
    const {
      open, onClose, size, title, ...rest
    } = props;
    const theme = useTheme();
    return (
      <Modal
        open={open}
        onClose={(_, reason) => {
          if (reason !== "backdropClick") {
            onClose();
          }
        }}
        slotProps={{
          backdrop: {
            onClick: (e) => e.stopPropagation()
          }
        }}
      >
        <Fade in={open}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: getWidthFromSize(size),
              borderRadius: "5px",
              bgcolor: theme.palette.info.main,
              boxShadow: 24,
              paddingTop: 1.5,
              maxHeight: "80%",
              overflow: "auto"
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
                paddingLeft: 3,
                paddingRight: 1
              }}
            >
              {title && (
                <Typography variant="h6" color={theme.palette.primary.light}>
                  {title}
                </Typography>
              )}
              <IconButton onClick={onClose}>
                <Icon name="cross" fontSize="medium" />
              </IconButton>
            </Box>
            <Divider sx={{ mb: 1 }} />
            <WrappedComponent
              sx={{ padding: 3 }}
              {...(rest as P)}
              onClose={onClose}
            />
          </Box>
        </Fade>
      </Modal>
    );
  }

  // Default props for the HOC
  ModalComponent.defaultProps = {
    title: "",
    size: "medium"
  };

  return ModalComponent;
};

export default withModal;
