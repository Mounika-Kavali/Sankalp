/* eslint-disable import/prefer-default-export */
import { SkeletonConfig } from '@/common/loaders/SkeletonLoader/DynamicSkeleton';

interface TableConfigOptions {
  rowCount?: number;
  columnCount?: number;
}

export const createTableSkeleton = (options: TableConfigOptions = {}): SkeletonConfig[] => {
  const { rowCount = 5, columnCount = 4 } = options;

  const tableRow: SkeletonConfig = {
    direction: 'row',
    spacing: 2,
    sx: { alignItems: 'center', p: 1.5, borderBottom: (theme) => `1px solid ${theme.palette.divider}` },
    children: Array(columnCount).fill({
      variant: 'text',
      height: 20,
      sx: { flex: 1 }
    })
  };

  return [
    {
      direction: 'column',
      sx: { width: '100%' },
      children: [{ ...tableRow, count: rowCount }]
    }
  ];
};
