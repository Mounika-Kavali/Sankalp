import { ReportDetails } from '@/interfaces/reportsInterface';

export interface ReportsState {
  loading: boolean;
  reports: ReportDetails[] | null;
  error: string | null;
}
