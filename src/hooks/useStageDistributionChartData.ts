import { useMemo } from 'react';
import { Employee } from '../interfaces/employeePerformanceInterface';
import { STAGES } from '@/features/performance-overview/overview.constants';

interface ChartDataItem {
  name: string;
  value: number;
  color: string;
}

const useStageDistributionChartData = (employees: Employee[]): ChartDataItem[] => {
  const chartData = useMemo(() => {
    const stageCounts = employees.reduce((acc, emp) => {
      if (typeof emp.currentStage === 'number') {
        acc[emp.currentStage] = (acc[emp.currentStage] || 0) + 1;
      }
      return acc;
    }, {} as { [key: number]: number });

    return STAGES.map((stage) => ({
      name: stage.name,
      value: stageCounts[stage.id] || 0,
      color: stage.color
    }));
  }, [employees]);

  return chartData;
};

export default useStageDistributionChartData;
