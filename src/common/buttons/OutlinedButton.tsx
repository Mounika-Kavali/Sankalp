/* eslint-disable react/jsx-props-no-spreading */
import { Button, ButtonProps } from "@mui/material";

interface BtnProps extends ButtonProps {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

function OutlinedButton({
  type = "button",
  onClick,
  children,
  ...props
}: Readonly<BtnProps>) {
  return (
    <Button
      variant="outlined"
      type={type}
      onClick={onClick}
      sx={{ margin: "20px", ...props.sx }}
      color="primary"
      {...props}
    >
      {children}
    </Button>
  );
}

OutlinedButton.defaultProps = {
  type: "button",
  onClick: () => {}
};

export default OutlinedButton;
