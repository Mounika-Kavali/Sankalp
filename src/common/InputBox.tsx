import React from 'react';
import {
  Typography, BoxProps, useTheme, Box
} from "@mui/material";
import { FieldError } from "react-hook-form";

interface InputBoxProps extends BoxProps {
  label?: string;
  error?: FieldError;
  children: React.ReactNode;
}

function InputBox({
  label,
  children,
  error,
  ...props
}: Readonly<InputBoxProps>) {
  const theme = useTheme();
  return (
    <>
      {label && (
      <Typography
        variant="body1"
        color={theme.palette.text.primary}
      >
        {label}
      </Typography>
      )}
      <Box sx={{ ...props.sx }}>
        {children}
      </Box>
      {error && (
        <Typography variant="caption" color="error">
          {error.message}
        </Typography>
      )}
    </>
  );
}

InputBox.defaultProps = {
  error: {},
  label: ""
};

export default InputBox;
