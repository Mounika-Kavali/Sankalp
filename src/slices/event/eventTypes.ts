import {
  IEmpEventQA,
  IEmployeeEvent,
  IEventData
} from '@/interfaces/eventInterface';

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface EventState {
  loading: LoadingState;
  error: string | null;
  eventRelatedData: IEventData | null;
  employeeEvents: IEmployeeEvent[];
  oneOnOneEvents: { empEventId: string }[];
  oneOnOneEventQA: IEmpEventQA;
}
