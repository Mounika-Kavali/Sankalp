import { IconName } from "@/components/icons/iconsList";

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface MenuAction {
  label: string;
  icon?: IconName;
  onClick: (_employeeId: string) => void;
  disabled?: (_row: any) => boolean;
}

export interface EmployeePageHeaderProps {
  searchInput: string;
  setSearchInput: (_input: string) => void;
  isHrDepartment: boolean;
  onOpenDownloadPopup: () => void;
  onOpenUploadPopup: () => void;
}

export interface UseExcelOptions {
  onSuccess: () => void;
  onFailure: () => void;
}

export interface EmpDataExcelTemplateProps {
  open: boolean;
  onClose: () => void;
  onFail: () => void;
}
