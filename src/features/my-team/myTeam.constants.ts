import {
  EMP_FIELDS,
  EMP_LABELS
} from "@/constants/modules/employeeDetailsConstants";
import { MenuAction } from "./myTeam.types";
import paths from "@/paths";

export const EMPLOYEE_TABLE_HEADERS = [
  {
    id: 1,
    label: EMP_LABELS.EMPLOYEE_ID,
    value: EMP_FIELDS.EMPLOYEE_ID,
    width: "15%"
  },
  {
    id: 2,
    label: EMP_LABELS.FULL_NAME,
    value: EMP_FIELDS.FULL_NAME,
    width: "10%"
  },
  {
    id: 3,
    label: EMP_LABELS.DEPARTMENT,
    value: EMP_FIELDS.DEPARTMENT_NAME,
    width: "10%"
  },
  {
    id: 4,
    label: EMP_LABELS.DESIGNATION,
    value: EMP_FIELDS.DESIGNATION_NAME,
    width: "10%"
  },
  {
    id: 5,
    label: EMP_LABELS.GRADE,
    value: EMP_FIELDS.GRADE_NAME,
    width: "10%"
  },
  {
    id: 6,
    label: EMP_LABELS.EMAIL,
    value: EMP_FIELDS.EMAIL,
    width: "10%"
  },
  {
    id: 7,
    label: EMP_LABELS.DOJ,
    value: EMP_FIELDS.DOJ,
    width: "10%"
  },
  {
    id: 8,
    label: EMP_LABELS.CONTACT_NO,
    value: EMP_FIELDS.CONTACT_NO,
    width: "10%"
  },
  {
    id: 9,
    label: EMP_LABELS.ACTION,
    value: "",
    width: "15%"
  }
];

export const EMPLOYEE_MENU_ACTIONS: MenuAction[] = [
  {
    label: "Goals",
    icon: "targetIcon",
    onClick: (employeeId: string) => paths.empGoal.getById(employeeId)
  },
  {
    label: "One on One",
    icon: "peopleIcon",
    onClick: (employeeId: string) => paths.goal.employeeOneOnOne.getPath(employeeId),
    disabled: (row) => row.status === "inactive"
  }
];

export const EMPLOYEE_DATA_TEXT = "Employees Data";
export const DEFAULT_EXCEL_FILENAME = "ValidationResult.xlsx";

export const TOAST_MESSAGES = {
  FAILED_TO_DOWNLOAD_EXCEL: "employee-details excel template!",
  FAILED_TO_UPLOAD_EXCEL: "employee-details excel."
};

export const EXCEL_TEMPLATE_INFO_TEXT = `Click the button below to download the template.
        Fill it out and upload it to the tool. Once uploaded,
        our system will process the information and onboard the new employees.`;

export const FILE_UPLOAD_TEXT = {
  CHOOSE_OR_DRAG: 'Choose a file or drag & drop it here.',
  SUPPORTED_FORMATS: 'Supports only .xls and .xlsx Files'
};
