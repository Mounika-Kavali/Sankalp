/* eslint-disable import/prefer-default-export */
import { SkeletonConfig } from '@/common/loaders/SkeletonLoader/DynamicSkeleton';

const cardSkeleton: SkeletonConfig = {
  direction: 'column',
  spacing: 1.5,
  sx: {
    p: 2
  },
  children: [
    { variant: 'text', width: '75%', height: 24 },
    { variant: 'text', width: '40%', height: 18 },
    { variant: 'text', width: '60%', height: 18 },
    {
      variant: 'rectangular',
      width: '100%',
      height: 36,
      sx: { borderRadius: 1.5, mt: 1 }
    }
  ]
};

const columnSkeleton: SkeletonConfig = {
  direction: 'column',
  spacing: 2,
  sx: {
    flex: '0 0 320px',
    minWidth: 300,
    height: 'fit-content',
    p: 1.5
  }
};

interface KanbanConfigOptions {
  columnCount?: number;
  cardsPerColumn?: number;
}

export const createKanbanSkeleton = (options: KanbanConfigOptions = {}): SkeletonConfig[] => {
  const { columnCount = 6, cardsPerColumn = 2 } = options;

  const singleColumn = {
    ...columnSkeleton,
    children: [
      {
        direction: 'row',
        spacing: 1,
        sx: { alignItems: 'center', px: 1, mb: 1 },
        children: [
          { variant: 'circular', width: 24, height: 24 },
          { variant: 'text', width: '40%', height: 28 }
        ]
      },
      { ...cardSkeleton, count: cardsPerColumn }
    ]
  };

  return [
    {
      direction: 'row',
      spacing: 2,
      sx: { width: '100%', overflow: 'hidden', p: 2 },
      children: Array(columnCount).fill(singleColumn)
    }
  ];
};
