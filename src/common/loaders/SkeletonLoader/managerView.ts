/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */
import { SkeletonConfig } from '@/common/loaders/SkeletonLoader/DynamicSkeleton';

const employeeCardSkeleton: SkeletonConfig = {
  variant: 'rectangular',
  height: 80,
  sx: { borderRadius: 2 }
};

const stageColumnSkeleton: SkeletonConfig = {
  direction: 'column',
  spacing: 2,
  sx: {
    flex: '1 1 180px',
    minWidth: 160
  },
  children: [
    { variant: 'text', height: 30, width: '80%' }, // Stage Header
    { ...employeeCardSkeleton, count: 2 } // 2 Skeleton Cards per stage
  ]
};

const managerSectionSkeleton: SkeletonConfig = {
  direction: 'column',
  spacing: 2,
  sx: {
    p: 2,
    mb: 3,
    border: (theme) => `1px solid ${theme.palette.divider}`,
    borderRadius: 2
  },
  children: [
    {
      direction: 'row',
      spacing: 2,
      sx: { justifyContent: 'space-between', alignItems: 'center' },
      children: [
        { variant: 'text', width: '25%', height: 40 }, // Manager Name
        { variant: 'circular', width: 28, height: 28 } // Collapse/Expand Icon
      ]
    },
    {
      direction: 'row',
      spacing: 2,
      sx: { overflow: 'hidden' },
      children: Array(6).fill(stageColumnSkeleton) // 6 Stage Columns
    }
  ]
};

interface ManagerViewConfigOptions {
  managerCount?: number;
}

export const createManagerViewSkeleton = (options: ManagerViewConfigOptions = {}): SkeletonConfig[] => {
  const { managerCount = 2 } = options;

  return [
    {
      direction: 'column',
      spacing: 2,
      sx: { width: '100%', p: 1 },
      children: [{ ...managerSectionSkeleton, count: managerCount }]
    }
  ];
};
