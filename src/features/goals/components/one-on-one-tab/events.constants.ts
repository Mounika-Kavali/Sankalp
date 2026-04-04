import dayjs from "dayjs";
import { MeetingData } from "./events.types";

export const ONE_ON_ONE_LIST_LABELS = {
  CYCLE: "Cycle",
  MANAGER: "Manager",
  SCHEDULED_ON: "Scheduled On",
  STATUS: "Status",
  ACTION: "Action"
};

export const ONE_ON_ONE_LIST_FIELDS = {
  CYCLE_NAME: "cycleName",
  MANAGER_NAME: "managerName",
  SCHEDULED_ON: "scheduledOn",
  STATUS: "status"
};

export const ONE_ON_ONE_LABELS = {
  EMP_NOTES: 'Employee Notes',
  MGR_NOTES: 'Manager Notes',
  EMPLOYEE: 'Employee',
  MANAGER: 'Manager'
} as const;

export const ONEONONE_TABLE_HEADERS = [
  {
    id: 1,
    label: ONE_ON_ONE_LIST_LABELS.CYCLE,
    value: ONE_ON_ONE_LIST_FIELDS.CYCLE_NAME,
    width: "10%"
  },
  {
    id: 2,
    label: ONE_ON_ONE_LIST_LABELS.MANAGER,
    value: ONE_ON_ONE_LIST_FIELDS.MANAGER_NAME,
    width: "20%"
  },
  {
    id: 3,
    label: ONE_ON_ONE_LIST_LABELS.SCHEDULED_ON,
    value: ONE_ON_ONE_LIST_FIELDS.SCHEDULED_ON,
    width: "20%"
  },
  {
    id: 4,
    label: ONE_ON_ONE_LIST_LABELS.STATUS,
    value: ONE_ON_ONE_LIST_FIELDS.STATUS,
    width: "20%"
  },
  {
    id: 5,
    label: ONE_ON_ONE_LIST_LABELS.ACTION,
    value: "",
    width: "10%"
  }
];

export const EVENT_TITLE_TEXT = 'Scheduled 1:1 Discussions';
export const REPEAT_COUNTS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => ({
  value: count,
  label: count.toString()
}));
export const DEFAULT_DURATION_MINUTES = 45;

export const createInitialMeetingData = (): MeetingData => ({
  date: dayjs().format('DD-MM-YYYY'),
  startTime: dayjs().hour(10).minute(0),
  endTime: dayjs().hour(10).minute(30),
  isRecurring: false,
  notes: '',
  recurrence: {
    frequency: 'monthly' as const,
    interval: 1,
    startDate: dayjs().format('DD-MM-YYYY'),
    endDate: dayjs().add(6, 'month').format('DD-MM-YYYY')
  }
});

export const EVENT_PLACEHOLDERS = {
  empResponseField: 'Enter employee response...',
  notesField: 'Add any additional notes for this meeting...',
  FeedbackField: 'Share your overall feedback for this one-on-one session...'

};
export const CONFIRM_DELETE_MESSAGE = 'Are you sure you want to delete this 1:1 event';
export const EVENT_TOAST_MESSAGES = {
  whileDelete: "Only events with status SCHEDULED can be deleted.",
  whileEdit: "Editing is not allowed. The event is already COMPLETED.",
  qaResponseUpdate: "Failed to update the responses. Please try again!"
};

export const FIELD_PERMISSIONS = {
  employee: {
    canEditEmployeeFields: true,
    canEditManagerFields: false,
    canEditEmployeeFeedback: true,
    canEditManagerFeedback: false
  },
  manager: {
    canEditEmployeeFields: false,
    canEditManagerFields: true,
    canEditEmployeeFeedback: false,
    canEditManagerFeedback: true
  }
};
