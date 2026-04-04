/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import {
  Controller, Control, FieldValues, FieldPath
} from 'react-hook-form';
import {
  TextField, TextFieldProps, SxProps, Theme
} from '@mui/material';

interface FormTextFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  name: TName;
  label: string;
  control?: Control<TFieldValues>;
  defaultValue?: any;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  variant?: 'outlined' | 'filled' | 'standard';
  sx?: SxProps<Theme>;
  customInputProps?: Partial<TextFieldProps['InputProps']> & {
    sx?: SxProps<Theme>;
    style?: React.CSSProperties;
  };
  customLabelProps?: Partial<TextFieldProps['InputLabelProps']> & {
    sx?: SxProps<Theme>;
  };
  validationHandler?: (_fieldName: TName) => void | Promise<void>;
  onChange?: (_event: React.ChangeEvent<HTMLInputElement>, _value: string) => void;
  onBlur?: () => void;
  errorMessage?: string | null;
  textFieldProps?: Omit<TextFieldProps, 'name' | 'control' | 'label'>;
}

function FormTextField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  control,
  defaultValue = '' as TFieldValues[TName],
  placeholder = '',
  multiline = false,
  rows = 1,
  disabled = false,
  readOnly = false,
  required = false,
  fullWidth = true,
  variant = 'outlined',
  sx = {},
  customInputProps = {},
  customLabelProps = {},
  validationHandler,
  onChange,
  onBlur,
  errorMessage = null,
  textFieldProps = {}
}: Readonly<FormTextFieldProps<TFieldValues, TName>>): React.ReactElement {
  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={control}
      defaultValue={defaultValue as TFieldValues[TName]}
      render={({ field, fieldState }) => {
        const error = fieldState?.error;

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          field.onChange(e.target.value);
          if (onChange) onChange(e, e.target.value);
          if (validationHandler) validationHandler(name);
        };

        const handleBlur = () => {
          field.onBlur();
          if (onBlur) onBlur();
          if (validationHandler) validationHandler(name);
        };

        return (
          <TextField
            {...field}
            {...textFieldProps}
            label={label}
            placeholder={placeholder}
            multiline={multiline}
            rows={rows}
            fullWidth={fullWidth}
            variant={variant}
            disabled={disabled}
            required={required}
            error={!!error || !!errorMessage}
            helperText={error?.message || errorMessage}
            InputProps={{
              readOnly,
              notched: true,
              ...customInputProps
            }}
            InputLabelProps={{
              shrink: true,
              sx: {
                fontWeight: 700,
                ...(customLabelProps?.sx ?? {})
              },
              ...customLabelProps
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#F2FBFF',
                borderRadius: '8px',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#BDDFFF'
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#60a5fa'
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#3b82f6',
                  borderWidth: '2px'
                }
              },
              ...sx
            }}
            value={field.value ?? ""}
            onBlur={handleBlur}
            onChange={handleChange}
          />

        );
      }}
    />
  );
}

export default FormTextField;
