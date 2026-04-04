import React from 'react';
import { Breakpoint } from '@mui/material/styles';

type ResponsiveDimension = {
  [_key in Breakpoint]?: string;
};

type ResponsiveDimensionsInput = {
  xlHeight?: string;
  xlWidth?: string;
  xlMinHeight?: string;
  xlMinWidth?: string;
};

type ResponsiveDimensionsOutput = {
  height?: ResponsiveDimension;
  width?: ResponsiveDimension;
  minHeight?: ResponsiveDimension;
  minWidth?: ResponsiveDimension;
};

const useResponsiveDimensions = ({
  xlHeight,
  xlWidth,
  xlMinHeight,
  xlMinWidth
}: ResponsiveDimensionsInput): ResponsiveDimensionsOutput => {
  const calculateDimension = (dimensionString?: string): ResponsiveDimension | undefined => {
    if (!dimensionString) {
      return undefined;
    }

    const dimensionRegex = /^(\d+(\.\d+)?)\s*(vw|vh|px|%)$/i;
    const match = dimensionRegex.exec(dimensionString);

    if (!match) {
      console.error(
        `Invalid dimension format: '${dimensionString}'. Please provide a string like '20vh', '50vw', '300px', or '50%'.`
      );
      // Fallback: Return original string for all breakpoints if invalid format
      return {
        xs: dimensionString,
        sm: dimensionString,
        md: dimensionString,
        lg: dimensionString,
        xl: dimensionString
      };
    }

    // This is now explicitly the base value for 'xl' (extra-large screens)
    const xlBaseValue = parseFloat(match[1]);
    const unit = match[3];

    // Define scaling factors relative to the XL breakpoint (our new base)
    // Values will generally increase as screen size gets smaller.
    // Adjust these factors based on your desired visual scaling.
    const lgScaleFactor = 1.1; // 'lg' (typical monitor) is 1.1x of 'xl'
    const mdScaleFactor = 1.5; // 'md' (laptop) is 1.5x of 'xl'
    const smScaleFactor = 2.0; // 'sm' (tablet) is 2.0x of 'xl'
    const xsScaleFactor = 2.5; // 'xs' (mobile) is 2.5x of 'xl'

    const toStyledUnit = (value: number) => `${value.toFixed(2)}${unit}`;

    return {
      xs: toStyledUnit(xlBaseValue * xsScaleFactor),
      sm: toStyledUnit(xlBaseValue * smScaleFactor),
      md: toStyledUnit(xlBaseValue * mdScaleFactor),
      lg: toStyledUnit(xlBaseValue * lgScaleFactor),
      xl: dimensionString // 'xl' directly uses the provided input string (it's the base)
    };
  };

  const responsiveDimensions = React.useMemo(() => {
    const height = calculateDimension(xlHeight);
    const width = calculateDimension(xlWidth);
    const minHeight = calculateDimension(xlMinHeight);
    const minWidth = calculateDimension(xlMinWidth);

    return {
      ...(height && { height }),
      ...(width && { width }),
      ...(minHeight && { minHeight }),
      ...(minWidth && { minWidth })
    };
  }, [xlHeight, xlWidth, xlMinHeight, xlMinWidth]); // Dependencies updated

  return responsiveDimensions;
};

export default useResponsiveDimensions;
