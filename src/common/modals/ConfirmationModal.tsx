import {
  Modal,
  Button,
  Typography,
  Box,
  Slide
} from "@mui/material";
import {
  modalWrapperSx,
  modalBoxSx,
  modalTextSx,
  modalActionsSx,
  outlinedBtnSx,
  containedBtnSx
} from './modal.styles';

interface ConfirmationModalProps {
  message: string;
  btn1Title?: string;
  btn2Title?: string;
  onClickBtn1?: () => void;
  onClickBtn2?: () => void;
  btn1Color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  btn2Color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  show: boolean;
  close: () => void;
}

function ConfirmationModal({
  show,
  close,
  message,
  btn1Title,
  btn2Title,
  onClickBtn1,
  onClickBtn2,
  btn1Color,
  btn2Color
}: Readonly<ConfirmationModalProps>) {
  return (
    <Modal open={show} onClose={close} sx={modalWrapperSx}>
      <Slide direction="down" in={show}>
        <Box sx={modalBoxSx}>
          <Typography sx={modalTextSx}>{message}</Typography>
          <Box sx={modalActionsSx}>
            {btn1Title && (
              <Button
                variant="outlined"
                color={btn1Color || 'secondary'}
                onClick={onClickBtn1}
                sx={outlinedBtnSx}
              >
                {btn1Title}
              </Button>
            )}
            {btn2Title && (
              <Button
                variant="contained"
                color={btn2Color || 'error'}
                onClick={onClickBtn2}
                sx={containedBtnSx}
              >
                {btn2Title}
              </Button>
            )}
          </Box>
        </Box>
      </Slide>
    </Modal>
  );
}

ConfirmationModal.defaultProps = {
  btn1Title: "Cancel",
  btn2Title: "Delete",
  onClickBtn1: undefined,
  onClickBtn2: undefined,
  btn1Color: 'secondary',
  btn2Color: 'error'
};

export default ConfirmationModal;
