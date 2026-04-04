import PropTypes from 'prop-types';

import type { Employee, ManagerOption } from '../../interfaces/employeePerformanceInterface';
import { STAGES } from '@/features/performance-overview/overview.constants';

export const EmployeeShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  employeeId: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  currentStage: PropTypes.number.isRequired,
  appraisalCycle: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  appraisalStatusName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  appraisalStatusId: PropTypes.oneOfType([PropTypes.number, PropTypes.oneOf([null])]),
  empAppraisalRequestsId: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  reportingManagerName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  reportingManagerId: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  isEmployeeAlsoAManager: PropTypes.oneOf(['Yes', 'No']).isRequired,
  employeeDirectReportsCount: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string
  ]).isRequired,
  email: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  avatar: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  departmentName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  designationName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  gradeType: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  dateOfJoining: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  contactNo: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])])
}).isRequired as PropTypes.Validator<Employee>;

export const StageShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired
}).isRequired as PropTypes.Validator<(typeof STAGES)[number]>;

export const EmployeesPropTypes = PropTypes.arrayOf(EmployeeShape).isRequired;

export const ManagerOptionShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired
}).isRequired as PropTypes.Validator<ManagerOption>;

export const ManagerPerformanceViewPropTypes = {
  employees: EmployeesPropTypes,
  onViewAppraisal: PropTypes.func.isRequired,
  managersList: PropTypes.arrayOf(ManagerOptionShape).isRequired,
  collapsedManagers: PropTypes.instanceOf(Set).isRequired as PropTypes.Validator<Set<string>>,
  setCollapsedManagers: PropTypes.func.isRequired,
  stages: StageShape
};

export const EmployeeColoumnShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  employeeId: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  currentStage: PropTypes.number.isRequired,
  appraisalCycle: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  appraisalStatusName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  appraisalStatusId: PropTypes.oneOfType([PropTypes.number, PropTypes.oneOf([null])]),
  empAppraisalRequestsId: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  reportingManagerName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  reportingManagerId: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  isEmployeeAlsoAManager: PropTypes.oneOf(['Yes', 'No']).isRequired,
  employeeDirectReportsCount: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  email: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  avatar: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  departmentName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  designationName: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  gradeType: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  dateOfJoining: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])]),
  contactNo: PropTypes.oneOfType([PropTypes.string, PropTypes.oneOf([null])])
}).isRequired as PropTypes.Validator<Employee>;

export const PerformanceHeaderPropTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  sortOption: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  selectedManager: PropTypes.string.isRequired,
  onManagerChange: PropTypes.func.isRequired,
  onShowChart: PropTypes.func.isRequired,
  showChartToggle: PropTypes.bool.isRequired,
  managersList: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired
    }).isRequired
  ).isRequired,
  onDownload: PropTypes.func.isRequired
};
