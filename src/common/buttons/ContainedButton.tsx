/* eslint-disable react/jsx-props-no-spreading */
import { Button, ButtonProps } from "@mui/material";

interface BtnProps extends ButtonProps {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

function ContainedButton({
  type = "submit",
  onClick,
  children,
  ...props
}: Readonly<BtnProps>) {
  return (
    <Button
      variant="contained"
      type={type}
      onClick={onClick}
      color="primary"
      sx={{ ...props.sx }}
      disabled={props.disabled}
      {...props}
    >
      {children}
    </Button>
  );
}

ContainedButton.defaultProps = {
  type: "submit",
  onClick: () => {}
};

export default ContainedButton;
