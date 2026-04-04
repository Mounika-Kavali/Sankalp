/* eslint-disable import/prefer-default-export */
import { SkeletonConfig } from '@/common/loaders/SkeletonLoader/DynamicSkeleton';

export const createGoalsHeaderSkeleton = (): SkeletonConfig[] => [
  {
    direction: 'row',
    spacing: 2,
    sx: {
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      p: 2,
      border: (theme) => `1px solid ${theme.palette.divider}`,
      borderRadius: 2
    },
    children: [
      {
        direction: 'column',
        spacing: 1,
        children: [
          { variant: 'text', width: 250, height: 28 },
          { variant: 'text', width: 180, height: 20 }
        ]
      },
      {
        direction: 'row',
        spacing: 2,
        children: [
          {
            variant: 'rectangular', width: 100, height: 36, sx: { borderRadius: 1 }
          },
          {
            variant: 'rectangular', width: 100, height: 36, sx: { borderRadius: 1 }
          }
        ]
      }
    ]
  }
];
