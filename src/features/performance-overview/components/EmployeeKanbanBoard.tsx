import React, { useMemo } from 'react';
import { Box, Paper } from '@mui/material';
import PropTypes from 'prop-types';
import { KANBAN_BOARD_STYLES, KANBAN_COLUMNS_CONTAINER_STYLES } from '../overview.styles';
import { EmployeeKanbanBoardProps } from '../../../interfaces/kanbanInterface';
import { Employee } from '../../../interfaces/employeePerformanceInterface';
import EmployeeColumn from './EmployeeColumn';
import { EmployeesPropTypes } from '../../../constants/modules/propTypes';
import { STAGES } from '../overview.constants';

const EmployeeKanbanBoard: React.FC<EmployeeKanbanBoardProps> = React.memo(({
  employees,
  onViewAppraisal
}) => {
  const employeesByStage = useMemo(() => {
    const grouped: { [key: number]: Employee[] } = {};
    employees.forEach((emp) => {
      if (emp && typeof emp.currentStage === 'number') {
        grouped[emp.currentStage] = grouped[emp.currentStage] ?? [];
        grouped[emp.currentStage].push(emp);
      }
    });
    return grouped;
  }, [employees]);

  return (
    <Box sx={{ height: '100%' }}>
      <Paper
        elevation={3}
        sx={KANBAN_BOARD_STYLES}
      >
        <Box sx={KANBAN_COLUMNS_CONTAINER_STYLES}>
          {STAGES.map((stage) => {
            const stageEmployees = employeesByStage[stage.id] || [];
            return (
              <EmployeeColumn
                key={stage.id}
                stage={stage}
                employees={stageEmployees}
                onViewAppraisal={onViewAppraisal}
              />
            );
          })}
        </Box>
      </Paper>
    </Box>
  );
});

EmployeeKanbanBoard.propTypes = {
  employees: EmployeesPropTypes,
  onViewAppraisal: PropTypes.func.isRequired
};

export default EmployeeKanbanBoard;
