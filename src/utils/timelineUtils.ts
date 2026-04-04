import { formatShortDate } from "./commonUtils";
import {
  DesignationDetails,
  GradeDetails,
  ReportingManagerDetails,
  TimelineEntry,
  TimelineType
} from "@/interfaces/goalsInterface";
import {
  TIMELINE_TYPE_LABELS,
  TIMELINE_TYPE_COLORS,
  PRESENT_LABEL,
  INITIAL_LABEL,
  DURATION_PARTS
} from "@/features/goals/components/goal-cycles-tab/goalCycles.constants";

export const getDisplayName = (entry: TimelineEntry): string => {
  switch (entry.type) {
    case "reporting_manager":
      return (entry.details as ReportingManagerDetails).fullName;
    case "designation":
      return (entry.details as DesignationDetails).designationName;
    case "grade":
      return (entry.details as GradeDetails).gradeType;
    default:
      return "";
  }
};

export const getTypeLabel = (type: keyof typeof TIMELINE_TYPE_LABELS)
: string => TIMELINE_TYPE_LABELS[type] || type;

export const getTypeColor = (type: keyof typeof TIMELINE_TYPE_COLORS)
: string => TIMELINE_TYPE_COLORS[type] || TIMELINE_TYPE_COLORS.default;

export const formatDuration = (startDate: string, endDate?: string): string => {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts = [];
  if (years > 0) {
    parts.push(
      `${years} ${years === 1 ? DURATION_PARTS.year : DURATION_PARTS.years}`
    );
  }
  if (months > 0) {
    parts.push(
      `${months} ${months === 1 ? DURATION_PARTS.month : DURATION_PARTS.months}`
    );
  }
  if (days > 0) {
    parts.push(
      `${days} ${days === 1 ? DURATION_PARTS.day : DURATION_PARTS.days}`
    );
  }

  return parts.length > 0 ? parts.join(", ") : DURATION_PARTS.zeroDays;
};

export const getTransitionText = (
  entries: TimelineEntry[],
  index: number
) => {
  const currentEntry = entries[index];

  const current = getDisplayName(currentEntry);
  const currentStartDate = formatShortDate(currentEntry.startDate);

  const currentEndDate = currentEntry.endDate
    ? formatShortDate(currentEntry.endDate)
    : PRESENT_LABEL;

  const currentDuration = formatDuration(
    currentEntry.startDate,
    currentEntry.endDate ?? undefined
  );

  let primaryTextStart = "";
  let primaryTextEnd = "";

  if (index === entries.length - 1) {
    primaryTextStart = INITIAL_LABEL;
    primaryTextEnd = current;
  } else {
    primaryTextStart = getDisplayName(entries[index + 1]);
    primaryTextEnd = current;
  }

  return {
    startLabel: primaryTextStart,
    endLabel: primaryTextEnd,
    startDate: currentStartDate,
    endDate: currentEndDate,
    duration: currentDuration
  };
};

export const filterAndSortTimelineData = (
  timelineData: TimelineEntry[],
  type: TimelineType
): TimelineEntry[] => timelineData
  .filter((entry) => entry.type === type)
  .sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
