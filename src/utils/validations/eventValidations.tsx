import { z } from "zod";
import dayjs, { Dayjs } from "dayjs";

const parseDate = (date: string) => dayjs(date, "DD-MM-YYYY", true);

export const recurrenceSchema = z.object({
  frequency: z.string().min(1, "Frequency is required"),
  interval: z.number().min(1, "Min interval is 1").max(9, "Max interval is 9"),
  startDate: z
    .string()
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Invalid date format! Use DD-MM-YYYY")
    .refine((date) => parseDate(date).isValid(), { message: "Invalid start date!" }),
  endDate: z
    .string()
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Invalid date format! Use DD-MM-YYYY")
    .refine((date) => parseDate(date).isValid(), { message: "Invalid end date!" })
})
  .refine((data) => parseDate(data.startDate).isBefore(parseDate(data.endDate)), {
    message: "Start date must be before end date",
    path: ["startDate"]
  })
  .refine((data) => parseDate(data.endDate).isBefore(dayjs().add(6, "month").add(1, "day")), {
    message: "Recurring meetings can only be scheduled up to 6 months",
    path: ["endDate"]
  });

export const meetingDataSchema = z.object({
  date: z
    .string()
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Invalid date format! Use DD-MM-YYYY")
    .refine((date) => parseDate(date).isValid(), { message: "Invalid date!" })
    .refine((date) => {
      const parsed = parseDate(date);
      const today = dayjs();
      return parsed.isAfter(today, "day") || parsed.isSame(today, "day");
    }, {
      message: "Date must be today or in the future!"
    }),
  startTime: z.custom<Dayjs>((val) => dayjs.isDayjs(val) && val.isValid(), {
    message: "Invalid start time"
  }),
  endTime: z.custom<Dayjs>((val) => dayjs.isDayjs(val) && val.isValid(), {
    message: "Invalid end time"
  }),
  isRecurring: z.boolean(),
  notes: z.string().optional(),
  recurrence: recurrenceSchema.optional()
})
  .refine((data) => data.startTime.isBefore(data.endTime), {
    message: "Start time must be before end time",
    path: ["startTime"]
  })
  .refine((data) => data.endTime.diff(data.startTime, "minute") >= 15, {
    message: "Meeting duration must be at least 15 minutes",
    path: ["endTime"]
  })
  .refine((data) => data.endTime.diff(data.startTime, "minute") <= 480, {
    message: "Meeting duration cannot exceed 8 hours",
    path: ["endTime"]
  })
  .refine((data) => !(data.isRecurring && !data.recurrence), {
    message: "Recurrence settings are required when recurring is enabled",
    path: ["recurrence"]
  })
  .refine((data) => {
    if (data.isRecurring && data.recurrence) {
      const meetingDate = parseDate(data.date);
      const recurrenceStart = parseDate(data.recurrence.startDate);
      return meetingDate.isSame(recurrenceStart, "day");
    }
    return true;
  }, {
    message: "Meeting date must match recurrence start date",
    path: ["date"]
  });

export type MeetingData = z.infer<typeof meetingDataSchema>;
export type RecurrenceData = z.infer<typeof recurrenceSchema>;
