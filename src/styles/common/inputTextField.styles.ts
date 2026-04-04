// inputTextField.styles.ts
import { SxProps, Theme } from "@mui/material/styles";
import { Select, styled } from "@mui/material";

export const inputWrapperStyle: SxProps<Theme> = {
  padding: "8px 16px"
};

export const StyledSelect = styled(Select)(() => ({
  "& .MuiInputBase-input": {
    padding: "8.5px 14px"
  },
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
  }
}));

export const labelStyle: SxProps<Theme> = {
  fontWeight: 600,
  fontSize: "14px",
  lineHeight: "120%",
  letterSpacing: 0,
  color: "#0E132C",
  marginBottom: "10px"
};

export const additionalLabelStyle: SxProps<Theme> = {
  width: 120,
  maxWidth: "15%",
  fontWeight: 600,
  fontSize: "14px",
  lineHeight: "120%",
  letterSpacing: 0,
  color: "#0E132C"
};

export const selectStyle: SxProps<Theme> = {
  backgroundColor: "#F2FBFF",
  borderRadius: "8px",
  borderBlockWidth: 1,
  borderBlockColor: "#BDDFFF",
  width: 300,
  maxWidth: "100%",
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
  }
};

export const textFieldStyle = (
  singleLine: boolean,
  readOnly: boolean,
  disabled: boolean,
  errorPresent: boolean
): SxProps<Theme> => {
  const getHoverBorderColor = (): string => {
    if (errorPresent) return "error.main";
    if (readOnly || disabled) return "#a7a7a7";
    return "#60a5fa";
  };

  const hoverBorderColor = getHoverBorderColor();

  return {
    backgroundColor: "#F2FBFF",
    borderRadius: "8px",
    transition: "all 0.3s ease-in-out",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
    },
    "& .MuiInputBase-root": {
      minHeight: singleLine ? "40px" : "80px",
      alignItems: singleLine ? "center" : "start"
    },
    "& .MuiInputBase-input": {
      minHeight: singleLine ? "auto" : "80px",
      padding: singleLine ? "8px 12px" : "10px"
    },
    "& .MuiOutlinedInput-root": {
      "&.Mui-focused fieldset": {
        borderColor: readOnly || disabled ? "#a7a7a7" : "#3b82f6",
        borderWidth: "2px"
      },
      "& fieldset": {
        borderColor: errorPresent ? "error.main" : "#BDDFFF"
      },
      "&:hover fieldset": {
        borderColor: hoverBorderColor
      }
    }
  };
};
