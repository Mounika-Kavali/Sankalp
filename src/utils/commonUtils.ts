import dayjs from "dayjs";

export const formatDate = (dateString: string | number | Date) => {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return "Invalid Date";
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
};

export const formatShortDate = (dateString: string): string => {
  if (!dateString || dateString === '0' || dateString === 'null') {
    return 'Invalid Date';
  }
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return 'Invalid Date';
  }
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });
};

export const formatShortDateTime = (date: string | Date): string => {
  if (!date) return '';
  const dateObj = new Date(date);
  return dateObj.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const dateStrWithFormat = (
  value: string | number | boolean | null,
  format: 'monthYear' | 'fullDate' = 'monthYear'
) => {
  if (typeof value === 'string' || typeof value === 'number') {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value; // Invalid date fallback

    if (format === 'monthYear') {
      return date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    }

    if (format === 'fullDate') {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    }
  }

  return value;
};

export const getOrdinalSuffix = (number: number) => {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const remainder = number % 100;
  return number + (suffixes[(remainder - 20) % 10] || suffixes[remainder] || suffixes[0]);
};

export const getWeekdayOrdinal = (dateStr: string) => {
  const parsedDate = dayjs(dateStr, 'DD-MM-YYYY', true);

  const dayOfWeek = parsedDate.format('dddd');
  const month = parsedDate.month();
  const year = parsedDate.year();
  const day = parsedDate.date();

  // Count how many times the same weekday has occurred before or on the current date
  let count = 0;
  for (let d = 1; d <= day; d += 1) {
    const current = dayjs(`${d}-${month + 1}-${year}`, 'D-M-YYYY');
    if (current.isValid() && current.format('dddd') === dayOfWeek) {
      count += 1;
    }
  }

  return {
    ordinalWeek: count,
    weekDay: dayOfWeek
  };
};

export function stripHtmlTags(input: string): string {
  return input
    ?.replace(/<[^>]*>/g, "")
    ?.replace(/&nbsp;/g, "")
    ?.trim();
}

export const getRatingOptions = (haveNA: boolean) => {
  const baseRatings = [
    { value: "1", label: "1 - Poor" },
    { value: "2", label: "2 - Below Average" },
    { value: "3", label: "3 - Average" },
    { value: "4", label: "4 - Good" },
    { value: "5", label: "5 - Excellent" }
  ];

  if (haveNA) {
    return [{ value: "0", label: "Not Applicable" }, ...baseRatings];
  }

  return baseRatings;
};
