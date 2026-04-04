import { EmployeePerformanceRecord, Employee } from "../../interfaces/employeePerformanceInterface";
import { STAGES } from "@/features/performance-overview/overview.constants";

const getStageIdFromAppraisalStatusId = (statusId: number | null): number => STAGES
  .find((stage) => stage.id === statusId)?.id ?? 1;

const transformEmployeePerformanceRecords = (
  rawData: EmployeePerformanceRecord[]
): Employee[] => rawData.map((rawEmp) => ({
  id: rawEmp.employee_number,
  name: rawEmp.employee_name,
  employeeId: rawEmp.employee_number,
  currentStage: getStageIdFromAppraisalStatusId(rawEmp.appraisal_status_id),
  appraisalCycle: rawEmp.cycle_name,
  appraisalStatusName: rawEmp.appraisal_status_name,
  appraisalStatusId: rawEmp.appraisal_status_id,
  empAppraisalRequestsId: rawEmp.emp_appraisal_requests_id,
  reportingManagerId: rawEmp.reporting_manager_id,
  reportingManagerName: rawEmp.reporting_manager_name,
  isEmployeeAlsoAManager: rawEmp.is_employee_also_a_manager,
  employeeDirectReportsCount: rawEmp.employee_direct_reports_count,
  avatar: undefined,
  empId: rawEmp.emp_id,
  departmentName: rawEmp.department_name,
  designationName: rawEmp.designation_name,
  gradeType: rawEmp.grade_type,
  emailId: rawEmp.emailid,
  dateOfJoining: rawEmp.date_of_joining,
  contactNo: rawEmp.contact_no
}));

export default transformEmployeePerformanceRecords;
