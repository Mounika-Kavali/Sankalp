import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { Employee } from '../interfaces/employeePerformanceInterface';
import { STAGES } from '@/features/performance-overview/overview.constants';
import { PERFORMANCE_OVERVIEW_CONSTANTS } from '../constants/modules/performanceOverview';

const exportEmployeeDataToExcel = (
  employees: Employee[],
  fileName: string = 'EmployeePerformanceReport.xlsx'
) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const WSData: any[][] = [];
  const columnHeaders: string[] = STAGES.map((stage) => stage.name);
  WSData.push(columnHeaders);

  let maxEmployeesInStage = 0;
  const employeesByStage: { [stageId: number]: Employee[] } = {};
  STAGES.forEach((stage) => {
    employeesByStage[stage.id] = [];
  });

  employees.forEach((emp) => {
    if (typeof emp.currentStage === 'number' && employeesByStage[emp.currentStage]) {
      employeesByStage[emp.currentStage].push(emp);
    }
  });

  STAGES.forEach((stage) => {
    if (employeesByStage[stage.id]) {
      maxEmployeesInStage = Math.max(maxEmployeesInStage, employeesByStage[stage.id].length);
    }
  });

  for (let i = 0; i < maxEmployeesInStage; i += 1) {
    const row: string[] = [];
    STAGES.forEach((stage) => {
      const employeeName = employeesByStage[stage.id]?.[i]?.name;
      if (employeeName) {
        row.push(employeeName);
      } else if (i === 0 && employeesByStage[stage.id]?.length === 0) {
        row.push(PERFORMANCE_OVERVIEW_CONSTANTS.NO_EMPLOYEES_MESSAGE);
      } else {
        row.push('');
      }
    });
    WSData.push(row);
  }

  const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(WSData);

  const colWidths = WSData[0].map((_, colIdx) => {
    const maxWidth = WSData.reduce((max, row) => {
      const cellValue = row[colIdx] ? String(row[colIdx]) : '';
      return Math.max(max, cellValue.length);
    }, 0);
    return { wch: maxWidth + 2 };
  });
  ws['!cols'] = colWidths;

  const wb: XLSX.WorkBook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Employee Stages');
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  saveAs(new Blob([wbout], { type: 'application/octet-stream' }), fileName);
};

export default exportEmployeeDataToExcel;
