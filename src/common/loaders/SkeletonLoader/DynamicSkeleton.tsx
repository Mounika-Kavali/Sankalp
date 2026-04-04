/* eslint-disable max-len */
/* eslint-disable react/no-array-index-key */
import {
  Box, Skeleton, Stack, SxProps, Theme, keyframes
} from '@mui/material';
import { ReactNode } from 'react';

export interface SkeletonConfig {
 variant?: 'text' | 'rectangular' | 'circular';
 width?: string | number;
 height?: string | number;
 sx?: SxProps<Theme>;
 count?: number;
 direction?: 'row' | 'column';
 spacing?: number;
 children?: SkeletonConfig[];
}

interface DynamicSkeletonProps {
 config: SkeletonConfig[];
 sx?: SxProps<Theme>;
}

const shimmer = keyframes`
 0% {
 background-color: rgba(165, 165, 165, 0.1);
 }
 50% {
 background-color: rgba(165, 165, 165, 0.3);
 }
 100% {
 background-color: rgba(165, 165, 165, 0.1);
 }
`;

function DynamicSkeleton({ config, sx }: Readonly<DynamicSkeletonProps>) {
  const renderSkeleton = (items: SkeletonConfig[], keyPrefix: string): ReactNode[] => items.map((item, index) => {
    const key = `${keyPrefix}-${index}`;

    const defaultSkeletonSx: SxProps<Theme> = {
      bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300'),
      animation: `${shimmer} 1.5s infinite linear`,
      ...(item.sx || {})
    };

    if (item.children) {
      return (
        <Stack
          key={key}
          direction={item.direction || 'column'}
          spacing={item.spacing || 1}
          sx={item.sx}
        >
          {renderSkeleton(item.children, key)}
        </Stack>
      );
    }

    if (item.count && item.count > 1) {
      return Array.from({ length: item.count }).map((_, i) => (
        <Skeleton
          key={`${key}-${i}`}
          variant={item.variant}
          width={item.width}
          height={item.height}
          sx={defaultSkeletonSx}
        />
      ));
    }

    return (
      <Skeleton
        key={key}
        variant={item.variant}
        width={item.width}
        height={item.height}
        sx={defaultSkeletonSx}
      />
    );
  });

  return <Box sx={sx}>{renderSkeleton(config, 'skeleton')}</Box>;
}

export default DynamicSkeleton;
