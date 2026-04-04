import React from "react";
import { TransitionProps } from "@mui/material/transitions";
import { Slide } from "@mui/material";
import {
  CloseButton,
  ContentContainer,
  DialogActions,
  DialogContent,
  DialogTitle,
  StyledDialog,
  TitleText
} from "./modal.styles";

interface PopupStructureProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
  maxHeight?: string;
  fullWidth?: boolean;
  showCloseButton?: boolean;
  closeButtonText?: string;
  customActions?: React.ReactNode;
}

const Transition = React.forwardRef(
  (
    props: TransitionProps & {
      children: React.ReactElement;
    },
    ref: React.Ref<unknown>
  ) => (
    <Slide
      direction="down"
      ref={ref}
      {...props}
      style={{ transitionDuration: "400ms" }}
    />
  )
);

function PopupStructure({
  open,
  onClose,
  title,
  children,
  maxWidth = "md",
  maxHeight = "80vh",
  fullWidth = true,
  showCloseButton = true,
  closeButtonText = "Close",
  customActions
}: Readonly<PopupStructureProps>) {
  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      TransitionComponent={Transition}
      PaperProps={{
        sx: {
          maxHeight
        }
      }}
    >
      <DialogTitle>
        <TitleText variant="h5" as="div">{title}</TitleText>
      </DialogTitle>

      <DialogContent>
        <ContentContainer>{children}</ContentContainer>
      </DialogContent>

      <DialogActions>
        {customActions
          || (showCloseButton && (
            <CloseButton onClick={onClose} variant="contained">
              {closeButtonText}
            </CloseButton>
          ))}
      </DialogActions>
    </StyledDialog>
  );
}

export default PopupStructure;
