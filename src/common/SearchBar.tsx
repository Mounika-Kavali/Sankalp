import React from "react";
import { InputAdornment, TextField } from "@mui/material";
import Icon from "../components/icons/Icon";
import { IconName } from "../components/icons/iconsList";

interface SearchBarProps {
  value: string;
  placeholder?: string;
  iconName?: IconName;
  width?: number;
  variant?: 'outlined' | 'filled' | 'standard';
  onChange: (_event: React.ChangeEvent<HTMLInputElement>) => void;
}

function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  iconName = "searchIcon",
  width = 260,
  variant = 'outlined'
}: Readonly<SearchBarProps>) {
  return (
    <TextField
      variant={variant}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      size="small"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start" sx={{ margin: '8px', paddingBottom: '2px' }}>
            <Icon name={iconName} fontSize="medium" />
          </InputAdornment>
        ),
        sx: {
          backgroundColor: "#fefefe !important",
          borderRadius: '4px',
          border: 'none',
          '&:before, &:after, &:hover': { borderBottom: 'none !important' },
          height: '38px',
          caretColor: '#7E7E7E'
        }
      }}
      sx={{
        width,
        '&:hover': { borderBottom: 'none !important' }
      }}
    />
  );
}

export default SearchBar;
