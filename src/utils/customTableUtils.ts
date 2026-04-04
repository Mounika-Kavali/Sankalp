import React from "react";
import { dateStrWithFormat } from "@/utils/commonUtils";

export function formatCellValue(
  value: string | number | Date | boolean | null | undefined,
  dateFormatType?: "monthYear" | "fullDate"
): React.ReactNode {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (value instanceof Date) {
    if (dateFormatType) {
      return dateStrWithFormat(value.toISOString(), dateFormatType);
    }
    return value.toLocaleDateString();
  }

  if (dateFormatType) {
    return dateStrWithFormat(value, dateFormatType);
  }

  return value;
}

export function isClickableCell<T>(
  fieldValue: string,
  row: T,
  clickableFields: string[],
  isNavigateDisabled?: (_row: T) => boolean
): boolean {
  const isDisabled = isNavigateDisabled ? isNavigateDisabled(row) : false;
  return clickableFields.includes(fieldValue) && !isDisabled;
}

export const getFormatType = (
  label: string
): "monthYear" | "fullDate" | undefined => {
  switch (label) {
    case "Cycle":
      return "monthYear";
    case "Event On":
      return "fullDate";
    default:
      return undefined;
  }
};
