export const STAGES = [
  { id: 1, name: "Employee Self-Assessment & Goal setting", color: "#2196F3" },
  { id: 2, name: "Manager Review", color: "#4CAF50" },
  { id: 3, name: "Employee Review of Manager's Feedback", color: "#FFCA28" },
  { id: 4, name: "Employee Accept Goals", color: "#757575" },
  { id: 5, name: "Employee Self-Rating", color: "#FF9800" },
  { id: 6, name: "Manager Rating", color: "#9C27B0" }
] as const;

export type Stage = (typeof STAGES)[number];

export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'employeeId-asc', label: 'Employee ID (Asc)' },
  { value: 'employeeId-desc', label: 'Employee ID (Desc)' },
  { value: 'cycle-asc', label: 'Appraisal Cycle (Oldest)' },
  { value: 'cycle-desc', label: 'Appraisal Cycle (Newest)' }
] as const;

// Just add this for more options to the STAGES array. Remember to update the sort options as well.
// { id: 7, name: "Assessment In Progress", color: "#00BCD4" },
//   { id: 8, name: "Manager Employee Discussion", color: "#E91E63" },
//   { id: 9, name: "Appraisal Acceptance", color: "#607D8B" }
