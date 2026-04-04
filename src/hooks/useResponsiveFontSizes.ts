/* eslint-disable import/prefer-default-export */
/* eslint-disable no-console */
import React from 'react';
import { Breakpoint } from '@mui/material/styles';

type ResponsiveFontSize = {
  [_key in Breakpoint]?: string;
};

const useResponsiveFontSizes = (xsFontSize: string): ResponsiveFontSize => {
  const responsiveSizes = React.useMemo(() => {
    const fontSizeRegex = /^(\d+(\.\d+)?)\s*(rem|em|px|vw|vh|vmin|vmax)$/i;

    const match = fontSizeRegex.exec(xsFontSize);

    if (!match) {
      console.error(
        "Invalid xsFontSize format. Please provide a string like '0.85rem', '16px', '2vw', etc."
      );
      return { xs: xsFontSize };
    }

    const xsBaseValue = parseFloat(match[1]);
    const unit = match[3];

    const smScale = 1.1;
    const mdScale = 1.3;
    const lgScale = 1.5;
    const xlScale = 1.7;

    const toStyledUnit = (value: number) => `${value.toFixed(2)}${unit}`;

    return {
      xs: xsFontSize,
      sm: toStyledUnit(xsBaseValue * smScale),
      md: toStyledUnit(xsBaseValue * mdScale),
      lg: toStyledUnit(xsBaseValue * lgScale),
      xl: toStyledUnit(xsBaseValue * xlScale)
    };
  }, [xsFontSize]);

  return responsiveSizes;
};

export default useResponsiveFontSizes;
