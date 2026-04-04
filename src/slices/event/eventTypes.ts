import {
  IEmpEventQA,
  IEmployeeEvent,
  IEventData
} from '@/interfaces/eventInterface';

export interface EventState {
  loading: boolean;
  error: string | null;
  eventRelatedData: IEventData | null;
  employeeEvents: IEmployeeEvent[];
  oneOnOneEvents: { empEventId: string }[];
  oneOnOneEventQA: IEmpEventQA;
}
