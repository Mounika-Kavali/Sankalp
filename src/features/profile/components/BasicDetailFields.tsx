import React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Tooltip } from '@mui/material';

interface BasicDetailsFieldsProps {
  labelName: string;
  fieldValue: string;
  stackDirection?: 'row' | 'column';
  stackSpacing?: number;
  typographySx?: object;
  IconComponent?: React.ElementType; // SVG Icon component
}

function BasicDetailsFields({
  labelName,
  fieldValue,
  stackDirection = 'row',
  stackSpacing = 1,
  typographySx = {},
  IconComponent
}: Readonly<BasicDetailsFieldsProps>) {
  return (
    <Stack direction={stackDirection} spacing={stackSpacing} alignItems="center">
      {IconComponent && (
        labelName ? (
          <Tooltip title={labelName}>
            <span><IconComponent /></span>
          </Tooltip>
        ) : (
          <IconComponent />
        )
      )}
      <Typography variant="caption" sx={typographySx}>
        {fieldValue || '—'}
      </Typography>
    </Stack>
  );
}

export default BasicDetailsFields;
