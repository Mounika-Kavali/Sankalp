import React from 'react';
import { Breakpoint } from '@mui/material/styles';

type ResponsiveSpacing = {
  [_key in Breakpoint]?: string;
};

type ResponsiveSpacingInput = {
  baseMargin?: string;
  basePaddingTop?: string;
  basePaddingRight?: string;
  basePaddingBottom?: string;
  basePaddingLeft?: string;
};

type ResponsiveSpacingOutput = {
  margin?: ResponsiveSpacing;
  paddingTop?: ResponsiveSpacing;
  paddingRight?: ResponsiveSpacing;
  paddingBottom?: ResponsiveSpacing;
  paddingLeft?: ResponsiveSpacing;
};

const SM_SCALE = 2.5;
const MD_SCALE = 1.25;
const LG_SCALE = 1.4;
const XL_SCALE = 1.55;

const SPACING_REGEX = /^(\d+(\.\d+)?)\s*([a-zA-Z%]+)$/i;

const INVALID_SPACING_ERROR_MESSAGE = (spacingString: string) => `Invalid spacing format: '${spacingString}'. Please provide a string like '16px', '2rem', '5%', or '10vw'.`;

const useResponsiveSpacing = ({
  baseMargin,
  basePaddingTop,
  basePaddingRight,
  basePaddingBottom,
  basePaddingLeft
}: ResponsiveSpacingInput): ResponsiveSpacingOutput => {
  const calculateSpacing = (spacingString?: string): ResponsiveSpacing | undefined => {
    if (!spacingString) {
      return undefined;
    }

    const match = SPACING_REGEX.exec(spacingString);

    if (!match) {
      console.error(INVALID_SPACING_ERROR_MESSAGE(spacingString));
      return { xs: spacingString };
    }

    const baseValue = parseFloat(match[1]);
    const unit = match[3];

    const toStyledUnit = (value: number) => `${value.toFixed(2)}${unit}`;

    return {
      xs: spacingString,
      sm: toStyledUnit(baseValue * SM_SCALE),
      md: toStyledUnit(baseValue * MD_SCALE),
      lg: toStyledUnit(baseValue * LG_SCALE),
      xl: toStyledUnit(baseValue * XL_SCALE)
    };
  };

  const responsiveSpacing = React.useMemo(() => {
    const margin = calculateSpacing(baseMargin);
    const paddingTop = calculateSpacing(basePaddingTop);
    const paddingRight = calculateSpacing(basePaddingRight);
    const paddingBottom = calculateSpacing(basePaddingBottom);
    const paddingLeft = calculateSpacing(basePaddingLeft);

    return {
      ...(margin && { margin }),
      ...(paddingTop && { paddingTop }),
      ...(paddingRight && { paddingRight }),
      ...(paddingBottom && { paddingBottom }),
      ...(paddingLeft && { paddingLeft })
    };
  }, [baseMargin, basePaddingTop, basePaddingRight, basePaddingBottom, basePaddingLeft]);

  return responsiveSpacing;
};

export default useResponsiveSpacing;
