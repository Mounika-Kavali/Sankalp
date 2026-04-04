import { Stage, STAGES } from '@/features/performance-overview/overview.constants';

export interface StageDistribution {
  stage: Stage;
  count: number;
  onToggle?: () => void;
}

export const generateMockDistribution = (): StageDistribution[] => STAGES.map((stage) => ({
  stage,
  count: Math.floor(Math.random() * 20) + 1 // Random count between 1-20
}));
