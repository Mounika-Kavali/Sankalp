import {
  Controller, Control, FieldValues, Path,
  FieldError,
  PathValue
} from "react-hook-form";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, DatePickerProps } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";
import { Box, Typography, styled } from "@mui/material";

const StyledDatePicker = styled(DatePicker, {
  shouldForwardProp: (prop) => prop !== "disabled"
})(({ theme, disabled }) => ({
  backgroundColor: '#F2FBFF',
  borderRadius: '8px',
  transition: theme.transitions.create(['transform', 'box-shadow'], {
    duration: theme.transitions.duration.short
  }),
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[2]
  },
  '& .MuiOutlinedInput-root': {
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: (disabled) ? '#e5e5e5' : '#BDDFFF'
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: (disabled) ? '#a7a7a7' : '#60a5fa'
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: (disabled) ? '#a7a7a7' : '#3b82f6',
      borderWidth: '2px'
    }
  }
}));

interface DateFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  control: Control<T>;
  required?: boolean;
  error?: FieldError;
  defaultValue?: string | null;
  disabled?: boolean;
  minDate?: dayjs.Dayjs;
  maxDate?: dayjs.Dayjs;
  onBlur?: () => void;
  datePickerProps?: Partial<DatePickerProps<Dayjs>>;
}

function DateField<T extends FieldValues>({
  name,
  label,
  control,
  error,
  required = false,
  defaultValue,
  disabled = false,
  ...rest
}: Readonly<DateFieldProps<T>>) {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue as PathValue<T, Path<T>>}
      render={({ field }) => (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box
            display="flex"
            alignItems="center"
            gap={2}
          >
            <Typography
              variant="body1"
              component="label"
              htmlFor={name}
              sx={{
                fontWeight: 600,
                fontSize: "1rem",
                lineHeight: "150%",
                letterSpacing: 0,
                color: "#334155"
              }}
            >
              {label}
              {required && (
                <Box component="span" sx={{ color: 'error.main', ml: 0.5 }}>*</Box>
              )}
            </Typography>

            <Box sx={{ width: '100%', maxWidth: { md: 250 } }}>
              <StyledDatePicker
                {...rest}
                disabled={disabled}
                value={field.value ? dayjs(field.value, "DD-MM-YYYY") : null}
                onChange={(date: Dayjs | null) => {
                  field.onChange(date ? dayjs(date).format("DD-MM-YYYY") : null);
                  if (rest.onBlur) rest.onBlur();
                }}
                onClose={() => {
                  if (rest.onBlur) rest.onBlur();
                }}
                format="DD-MM-YYYY"
                slotProps={{
                  textField: {
                    id: name
                  }
                }}
              />
              {error && (
                <Typography variant="caption" color="error" sx={{ mt: 1, ml: 1.75 }}>
                  {error.message}
                </Typography>
              )}
            </Box>
          </Box>
        </LocalizationProvider>
      )}
    />
  );
}

export default DateField;
