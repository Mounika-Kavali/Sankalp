/* eslint-disable import/prefer-default-export */
import { SkeletonConfig } from '@/common/loaders/SkeletonLoader/DynamicSkeleton';

const basicProfileSkeleton: SkeletonConfig = {
  direction: 'row',
  spacing: 3,
  sx: {
    p: 3,
    border: (theme) => `1px solid ${theme.palette.divider}`,
    borderRadius: 2,
    alignItems: 'center',
    mb: 3
  },
  children: [
    { variant: 'circular', width: 80, height: 80 },
    {
      direction: 'column',
      spacing: 1,
      children: [
        { variant: 'text', width: 250, height: 32 },
        { variant: 'text', width: 150, height: 24 }
      ]
    }
  ]
};

const detailsComponentSkeleton: SkeletonConfig = {
  direction: 'column',
  spacing: 2,
  sx: {
    p: 2,
    border: (theme) => `1px solid ${theme.palette.divider}`,
    borderRadius: 2,
    flex: 1
  },
  children: [
    {
      variant: 'text', width: '40%', height: 28, sx: { mb: 1 }
    },
    {
      count: 5,
      direction: 'row',
      spacing: 2,
      sx: { justifyContent: 'space-between' },
      children: [
        { variant: 'text', width: '30%', height: 20 },
        { variant: 'text', width: '50%', height: 20 }
      ]
    }
  ]
};

export const createProfilePageSkeleton = (): SkeletonConfig[] => [
  {
    direction: 'column',
    spacing: 2,
    children: [
      basicProfileSkeleton,
      {
        direction: 'row',
        spacing: 3,
        children: [detailsComponentSkeleton, detailsComponentSkeleton]
      }
    ]
  }
];
