/* eslint-disable import/prefer-default-export */
import { SkeletonConfig } from '@/common/loaders/SkeletonLoader/DynamicSkeleton';

const tableHeaderSkeleton: SkeletonConfig = {
  direction: 'row',
  spacing: 2,
  sx: {
    justifyContent: 'space-between',
    alignItems: 'center',
    mb: 3,
    p: 1
  },
  children: [
    { variant: 'rectangular', width: '30%', height: 40 },
    {
      direction: 'row',
      spacing: 2,
      children: [
        { variant: 'rectangular', width: 120, height: 40 },
        { variant: 'rectangular', width: 120, height: 40 }
      ]
    }
  ]
};

const tableBodySkeleton: SkeletonConfig = {
  direction: 'column',
  spacing: 0,
  children: [
    {
      direction: 'row',
      spacing: 2,
      sx: { p: 2, borderBottom: (theme) => `1px solid ${theme.palette.divider}` },
      children: Array(6).fill({ variant: 'text', height: 25, sx: { flex: 1 } })
    },
    {
      count: 8,
      direction: 'row',
      spacing: 2,
      sx: { p: 2, borderBottom: (theme) => `1px solid ${theme.palette.divider}` },
      children: Array(6).fill({ variant: 'text', height: 20, sx: { flex: 1 } })
    }
  ]
};

const paginationSkeleton: SkeletonConfig = {
  direction: 'row',
  spacing: 2,
  sx: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    mt: 2,
    p: 1
  },
  children: [
    { variant: 'text', width: 100, height: 25 },
    { variant: 'rectangular', width: 70, height: 30 },
    { variant: 'text', width: 100, height: 25 },
    { variant: 'circular', width: 32, height: 32 },
    { variant: 'circular', width: 32, height: 32 }
  ]
};

export const createTableViewSkeleton = (): SkeletonConfig[] => [
  {
    direction: 'column',
    spacing: 2,
    children: [
      tableHeaderSkeleton,
      tableBodySkeleton,
      paginationSkeleton
    ]
  }
];
