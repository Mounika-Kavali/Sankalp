export interface IEventData {
  eventsData: { eventId: string; eventName: string }[];
  daysOptions: { dayId: string; dayName: string }[];
  recurrencePatternOptions: { eventRecurrPatternId: string; eventRecurrName: string }[];
}

export interface IEmpEventSchedule {
  empEventId?: string;
  eventId: string;
  empId: string;
  mgrId: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  description?: string;
  isRecurringEvent: boolean;
  recurringData?: {
    nthDay: number;
    repeatEvery: number;
    recurrencePatternId: string;
    repeatedDayIds: string[];
  };
  createdBy: string;
  createdIp: string;
  modifiedBy: string;
  modifiedIp: string;
}

export interface IEmployeeEvent {
  eventDate: string | number | Date;
  empEventId: string;
  mgrId: string;
  mgrName: string;
  description: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  repeatEvery?: number;
  nthDay?: number;
  eventRecurrencePatternId?: string;
  recurrencePatternName?: string;
  recurringDays: string[];
  empEventStatusId?: string;
  scheduledOn?: string;
  status?: string;
  isCanceled?: boolean;
}

export interface IEmpEventQA {
  empEventStatusId: string;
  empFeedback: string;
  mgrFeedback: string;
  eventDate: string;
  eventStatus: string;
  managerId: string;
  managerName: string;
  employeeName: string;
  responseDetails: {
    empEventResponseId: string;
    empResponse: string;
    questionDetails?: {
      questionId: string;
      name: string;
      description: string;
    };
  }[];
}
