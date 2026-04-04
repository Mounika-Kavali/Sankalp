import { SxProps, Theme } from '@mui/material';

export const tabStyles: SxProps<Theme> = {
  '&.Mui-selected': {
    outline: 'none'
  },
  '&:focus': {
    outline: 'none'
  }
};

export const tabsContainerStyle:SxProps<Theme> = {
  width: "100%"
};

export const commentTextFieldStyles = {
  autoFocus: true,
  multiline: true,
  rows: 4,
  fullWidth: true,
  variant: 'outlined' as const,
  placeholder: 'Enter reason for cancelling here...'
};
