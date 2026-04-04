import dayjs from "dayjs";
import { IEmpEventSchedule, IEmployeeEvent, IEventData } from "@/interfaces/eventInterface";

export interface MeetingSchedulerProps {
  open: boolean;
  onClose: () => void;
  onSchedule: (_payload: IEmpEventSchedule) => void;
  empEventRelatedData: IEventData;
  editingEvent?: IEmployeeEvent | null;
  isEditing?: boolean;
  empId: string;
  mgrId: string;
}

export interface MeetingData {
  date: string;
  startTime: dayjs.Dayjs;
  endTime: dayjs.Dayjs;
  isRecurring: boolean;
  notes: string;
  recurrence: {
    frequency: string;
    interval: number;
    startDate: string;
    endDate: string;
  };
}

export interface OrdinalDayInfo {
  ordinalWeek: number;
  weekDay: string;
}
