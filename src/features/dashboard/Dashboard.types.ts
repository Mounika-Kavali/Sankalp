import React from "react";

export interface Tab {
  id?: number;
  label?: string;
  component?: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}
