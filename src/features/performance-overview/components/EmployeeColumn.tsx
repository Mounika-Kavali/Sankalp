import React from 'react';
import { Box, Typography, Tooltip } from '@mui/material';
import { PeopleOutline } from '@mui/icons-material';
import PropTypes from 'prop-types';
import EmployeeCard from './EmployeeCard';
import { EmployeeColumnProps } from '../../../interfaces/kanbanInterface';
import { EmployeesPropTypes, StageShape } from '../../../constants/modules/propTypes';
import {
  EMPLOYEE_COLUMN_STYLES,
  COLUMN_HEADER_STYLES,
  COLUMN_INDICATOR_STYLES,
  COLUMN_COUNT_BADGE_STYLES,
  NO_EMPLOYEES_BOX_STYLES,
  NO_EMPLOYEES_ICON_STYLES,
  EMPLOYEES_LIST_STYLES
} from '../overview.styles';

const EmployeeColumn: React.FC<EmployeeColumnProps> = React.memo(({
  stage,
  employees,
  onViewAppraisal
}) => {
  if (!stage) {
    return null;
  }

  return (
    <Box sx={EMPLOYEE_COLUMN_STYLES}>
      <Box sx={COLUMN_HEADER_STYLES(stage.color)}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box component="span" sx={COLUMN_INDICATOR_STYLES(stage.color)} />
          <Tooltip title={stage.name} placement="top" arrow disableHoverListener={stage.name.length <= 10}>
            <Typography variant="body2" fontWeight="bold">
              {stage.name.length > 10 ? `${stage.name.substring(0, 10)}...` : stage.name}
            </Typography>
          </Tooltip>
        </Box>
        <Typography component="span" sx={COLUMN_COUNT_BADGE_STYLES(stage.color)}>
          {employees.length}
          {' '}
          Total
        </Typography>
      </Box>

      <Box sx={EMPLOYEES_LIST_STYLES}>
        {employees.length > 0 ? (
          employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              stageColor={stage.color}
              onViewAppraisal={onViewAppraisal}
            />
          ))
        ) : (
          <Box sx={NO_EMPLOYEES_BOX_STYLES}>
            <PeopleOutline sx={NO_EMPLOYEES_ICON_STYLES} />
            <Typography variant="caption" color="text.secondary" fontWeight="medium" textAlign="center">
              No employees in this stage
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
});

EmployeeColumn.propTypes = {
  stage: StageShape,
  employees: EmployeesPropTypes,
  onViewAppraisal: PropTypes.func.isRequired
};

export default EmployeeColumn;
