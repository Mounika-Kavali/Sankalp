import React from 'react';
import {
  Typography, useTheme, SxProps, Theme
} from '@mui/material';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface HeadingProps {
  level: HeadingLevel;
  children: React.ReactNode;
  variant?: 'main' | 'side' | 'sub';
  align?: 'left' | 'center' | 'right';
  colorType?: string;
  keyProp?: string;
  sxProp?: SxProps<Theme>;
}

function Heading({
  level,
  children,
  variant = 'main',
  align = 'left',
  colorType,
  keyProp,
  sxProp
}:Readonly<HeadingProps>) {
  const theme = useTheme();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getColorFromPalette = (th: any, colorName?: string) => {
    if (!colorName) return th.palette.text.primary;

    const [paletteKey, colorKey] = colorName.split('.') as [string, string];
    return th.palette[paletteKey]?.[colorKey] || th.palette.text.primary;
  };

  const resolvedColor = getColorFromPalette(theme, colorType);
  return (
    <Typography
      component={level}
      variant={variant === 'main' ? level : 'body1'}
      align={align}
      key={keyProp}
      sx={{
        color: resolvedColor,
        fontStyle: variant === 'side' ? 'italic' : 'normal',
        ...sxProp
      }}
    >
      {children}
    </Typography>
  );
}

export default Heading;
