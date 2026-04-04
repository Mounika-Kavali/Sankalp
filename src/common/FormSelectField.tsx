/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import {
  Controller, Control, FieldValues, FieldPath, FieldError
} from 'react-hook-form';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  SelectProps,
  FormControlProps,
  InputLabelProps,
  SxProps,
  Theme,
  SelectChangeEvent,
  Box,
  Typography,
  BoxProps
} from '@mui/material';

interface SelectOption {
  value: string | number;
  label: string | React.ReactNode;
  disabled?: boolean;
  extraProps?: Record<string, any>;
}

interface FormSelectFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  name: TName;
  control?: Control<TFieldValues>;
  defaultValue?: any;
  value?: any;

  label: string;
  options: SelectOption[];
  emptyOptionLabel?: string | null;

  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;

  validationHandler?: (_fieldName: TName) => void;
  errorMessage?: string | null;

  sx?: SxProps<Theme>;
  formControlSx?: SxProps<Theme>;

  withLabelRow?: boolean;
  labelSx?: SxProps<Theme>;
  containerSx?: SxProps<Theme>;

  labelId?: string;
  id?: string;

  customSelectProps?: Partial<SelectProps>;
  customLabelProps?: Partial<InputLabelProps>;
  customFormControlProps?: Partial<FormControlProps>;
  customContainerProps?: Partial<BoxProps>;

  renderOption?: (_option: SelectOption) => React.ReactNode;

  onChange?: (_event: SelectChangeEvent<unknown>, _value: unknown) => void;
  onBlur?: () => void;

  theme?: any;
}

function FormSelectField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  control,
  defaultValue,
  value,
  label,
  options = [],
  emptyOptionLabel = 'Select',
  disabled = false,
  readOnly = false,
  required = false,
  validationHandler,
  errorMessage = null,
  sx = { minWidth: "250px" },
  formControlSx,
  withLabelRow = false,
  labelSx,
  containerSx,
  labelId,
  id,
  customSelectProps = {},
  customLabelProps = {},
  customFormControlProps = {},
  customContainerProps = {},
  renderOption,
  onChange,
  onBlur,
  theme
}: Readonly<FormSelectFieldProps<TFieldValues, TName>>): React.ReactElement {
  const selectLabelId = labelId || `${String(name)}-select-label`;
  const selectId = id || `${String(name)}-select`;

  const renderContent = (field: any, fieldState: any) => {
    const error = fieldState.error as FieldError | undefined;
    const errorText = error?.message || errorMessage;
    const hasError = !!error || !!errorMessage;

    const handleChange = (e: SelectChangeEvent<unknown>) => {
      field.onChange(e.target.value);
      if (onChange) onChange(e, e.target.value);
      if (validationHandler) validationHandler(name);
    };

    const handleBlur = () => {
      field.onBlur();
      if (onBlur) onBlur();
      if (validationHandler) validationHandler(name);
    };

    const selectComponent = (
      <FormControl
        sx={{ ...formControlSx }}
        error={hasError}
        required={required}
        fullWidth={customFormControlProps?.fullWidth ?? false}
        {...customFormControlProps}
      >
        <InputLabel id={selectLabelId} {...customLabelProps}>
          {label}
        </InputLabel>

        <Select
          {...field}
          labelId={selectLabelId}
          id={selectId}
          label={label}
          disabled={disabled}
          readOnly={readOnly}
          sx={{
            height: '56px',
            backgroundColor: '#F2FBFF',
            borderRadius: '8px',
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: (readOnly || disabled) ? '#e5e5e5' : '#BDDFFF'
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: (readOnly || disabled) ? '#a7a7a7' : '#60a5fa'
            },
            '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: (readOnly || disabled) ? '#a7a7a7' : '#3b82f6',
              borderWidth: '2px'
            },
            ...sx
          }}
          value={field.value !== undefined && field.value !== null ? String(field.value) : (value ?? '')}
          onBlur={handleBlur}
          onChange={handleChange}
          {...customSelectProps}
        >
          {emptyOptionLabel && (
            <MenuItem value="">
              <em>{emptyOptionLabel}</em>
            </MenuItem>
          )}

          {options.map((option) => (
            <MenuItem
              key={String(option.value)}
              value={option.value}
              disabled={option.disabled}
              {...option.extraProps}
            >
              {renderOption ? renderOption(option) : option.label}
            </MenuItem>
          ))}
        </Select>

        {hasError && (
          <FormHelperText>
            {errorText}
          </FormHelperText>
        )}
      </FormControl>
    );

    if (withLabelRow) {
      return (
        <Box
          sx={{
            display: "flex", alignItems: "center", gap: "1rem", padding: "8px 16px", ...containerSx
          }}
          {...customContainerProps}
        >
          <Typography
            sx={{
              fontSize: "1rem",
              fontWeight: 600,
              minWidth: "150px",
              color: error ? 'error.main' : '#334155',
              ...labelSx
            }}
          >
            {label}
            {required && (
              <span style={{ color: theme?.palette?.error?.main || 'red' }}>*</span>
            )}
          </Typography>
          {selectComponent}
        </Box>
      );
    }

    return selectComponent;
  };

  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState }) => renderContent(field, fieldState)}
    />
  );
}

export default FormSelectField;
