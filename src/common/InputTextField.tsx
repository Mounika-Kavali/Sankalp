/* eslint-disable react/jsx-props-no-spreading */
import React from "react";
import {
  Controller,
  Control,
  FieldValues,
  Path,
  PathValue,
  FieldError
} from "react-hook-form";
import {
  TextField,
  MenuItem,
  SelectChangeEvent,
  InputAdornment,
  Box,
  Typography
} from "@mui/material";
import Icon from "../components/icons/Icon";
import { IconName } from "../components/icons/iconsList";
import {
  inputWrapperStyle,
  labelStyle,
  additionalLabelStyle,
  selectStyle,
  textFieldStyle,
  StyledSelect
} from "../styles/common/inputTextField.styles";

interface InputTextFieldProps<T extends FieldValues> {
  name: Path<T>;
  type?: string;
  control: Control<T>;
  placeholder?: string;
  selectOptions?: { value: string; label: string }[];
  defaultValue?: PathValue<T, Path<T>>;
  mandatory?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  onBlurHandler: () => void;
  onChangeHandler: (
    _: React.ChangeEvent<HTMLInputElement> | SelectChangeEvent<unknown>
  ) => void;
  label?: string;
  additionalLabel?: string;
  size?: "small" | "medium";
  multiline?: boolean;
  singleLine?: boolean;
  rows?: number;
  iconName?: IconName;
  error?: FieldError;
}

function InputTextField<T extends FieldValues>({
  name,
  type = "text",
  control,
  placeholder,
  selectOptions = [],
  defaultValue,
  mandatory = false,
  disabled = false,
  readOnly = false,
  onBlurHandler,
  onChangeHandler,
  label = "",
  additionalLabel = "",
  size = "small",
  multiline = false,
  singleLine = false,
  rows = 1,
  iconName,
  error,
  ...rest
}: Readonly<InputTextFieldProps<T>>) {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field }) => (
        <Box sx={inputWrapperStyle}>
          {label && (
          <Typography sx={labelStyle}>
            {label}
            {mandatory && additionalLabel === "" && (
            <span style={{ color: "#e74c3c" }}>*</span>
            )}
          </Typography>
          )}
          <Box display="flex" alignItems="center" gap={1}>
            {additionalLabel && (
              <Typography sx={additionalLabelStyle}>
                {additionalLabel}
                {mandatory && <span style={{ color: "#e74c3c" }}>*</span>}
              </Typography>
            )}
            {selectOptions.length > 0 ? (
              <StyledSelect
                sx={selectStyle}
                {...field}
                onBlur={onBlurHandler}
                onChange={(e: SelectChangeEvent<unknown>) => {
                  field.onChange(e);
                  if (onChangeHandler) onChangeHandler(e);
                }}
                value={field.value}
                inputProps={{ "aria-label": label || selectOptions[0].label }}
                startAdornment={
                  iconName && (
                    <InputAdornment position="start">
                      <Icon name={iconName} fontSize="small" />
                    </InputAdornment>
                  )
                }
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 200,
                      overflowY: "auto"
                    }
                  }
                }}
                {...rest}
              >
                {selectOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </StyledSelect>
            ) : (
              <TextField
                {...field}
                type={type}
                size={size}
                {...rest}
                placeholder={placeholder || ""}
                onBlur={onBlurHandler}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  field.onChange(e);
                  if (onChangeHandler) onChangeHandler(e);
                }}
                value={field.value}
                disabled={disabled}
                fullWidth
                variant="outlined"
                multiline={singleLine === false && multiline === true}
                rows={singleLine === true ? 1 : rows}
                InputProps={{
                  readOnly,
                  style: {
                    backgroundColor: "#F2FBFF",
                    borderRadius: "8px",
                    borderBlockWidth: 1,
                    borderBlockColor: "#BDDFFF"
                  },
                  startAdornment: iconName && (
                    <InputAdornment position="start">
                      <Icon name={iconName} fontSize="small" />
                    </InputAdornment>
                  )
                }}
                sx={textFieldStyle(singleLine, readOnly, disabled, !!(error?.message))}
              />
            )}
          </Box>
          {error?.message && (
            <Typography variant="caption" color="error">
              {error.message}
            </Typography>
          )}
        </Box>
      )}
    />
  );
}

InputTextField.defaultProps = {
  selectOptions: [],
  mandatory: false,
  disabled: false,
  readOnly: false,
  type: "text",
  label: "",
  additionalLabel: "",
  size: "small",
  rows: 1,
  multiline: false,
  singleLine: false,
  placeholder: "",
  iconName: undefined,
  error: {}
};

export default InputTextField;
