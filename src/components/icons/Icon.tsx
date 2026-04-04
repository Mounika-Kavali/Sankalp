// src/components/icons/Icon.tsx

import React from "react";
import {
  SvgIcon, SvgIconProps, SxProps, Theme
} from "@mui/material";
import iconsList, { IconName } from "./iconsList";

export type { IconName };

export interface IconProps {
  name: IconName;
  fontSize: SvgIconProps['fontSize'];
  color?: SvgIconProps['color'];
  sx?: SxProps<Theme>;
  onClick?: React.MouseEventHandler<SVGSVGElement>;
  className?: string;
}

function Icon({
  name, sx, onClick, className, ...props
}: Readonly<IconProps>) {
  const IconComponent = iconsList[name];

  if (!IconComponent) {
    return null;
  }

  return (
    <SvgIcon
      component={IconComponent}
      sx={sx}
      onClick={onClick}
      className={className}
      {...props}
    />
  );
}

export default Icon;
