import { ReportDetails } from '@/interfaces/reportsInterface';
import { MenuItem } from './reportsActions';

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface ReportsState {
  loading: LoadingState;
  reports: ReportDetails[] | null;
  menuItems: MenuItem[];
  error: string | null;
}
