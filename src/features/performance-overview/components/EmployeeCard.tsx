import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Tooltip,
  useTheme
} from '@mui/material';
import { EmployeeCardProps } from '../../../interfaces/kanbanInterface';
import { EMPLOYEE_CARD_UI_STYLES } from '../overview.styles';
import {
  EMPLOYEE_CARD_TEXT_CONSTANTS
} from '../../../constants/modules/performanceOverview';
import { EmployeeColoumnShape } from '../../../constants/modules/propTypes';

const EmployeeCard: React.FC<EmployeeCardProps> = React.memo(({
  employee,
  stageColor,
  onViewAppraisal
}) => {
  const theme = useTheme();

  const employeeName = employee?.name ?? EMPLOYEE_CARD_TEXT_CONSTANTS.DEFAULT_EMPLOYEE_NAME;
  const employeeId = employee?.employeeId ?? EMPLOYEE_CARD_TEXT_CONSTANTS.DEFAULT_EMPLOYEE_ID;
  const appraisalCycle = employee?.appraisalCycle
    ?? EMPLOYEE_CARD_TEXT_CONSTANTS.DEFAULT_APPRAISAL_CYCLE;
  const empAppraisalRequestsId = employee?.empAppraisalRequestsId ?? '';

  const appraisalUrl = empAppraisalRequestsId
    ? `/goal/employee_goal_form/${empAppraisalRequestsId}`
    : '#';

  const isButtonDisabled = !empAppraisalRequestsId;
  const displayEmployeeName = employeeName.length
    > EMPLOYEE_CARD_TEXT_CONSTANTS.NAME_TRUNCATE_LENGTH
    ? `${employeeName.substring(
      0,
      EMPLOYEE_CARD_TEXT_CONSTANTS.NAME_TRUNCATE_LENGTH
    )}...`
    : employeeName;
  const handleViewAppraisalClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button === 1 || e.ctrlKey || e.metaKey) {
      return;
    }
    e.preventDefault();
    if (!isButtonDisabled) {
      onViewAppraisal(empAppraisalRequestsId);
    }
  };

  return (
    <Card sx={EMPLOYEE_CARD_UI_STYLES.CARD_CONTAINER(stageColor)}>
      <CardContent sx={EMPLOYEE_CARD_UI_STYLES.CARD_CONTENT_SECTION}>
        <Tooltip
          title={employeeName}
          placement="top"
          arrow
          disableHoverListener={
            employeeName.length
            <= EMPLOYEE_CARD_TEXT_CONSTANTS.NAME_TRUNCATE_LENGTH
          }
        >
          <Typography
            variant="body2"
            color="text.primary"
            noWrap
            sx={EMPLOYEE_CARD_UI_STYLES.EMPLOYEE_NAME_TEXT}
          >
            {displayEmployeeName}
          </Typography>
        </Tooltip>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={EMPLOYEE_CARD_UI_STYLES.ID_TEXT}
        >
          {EMPLOYEE_CARD_TEXT_CONSTANTS.ID_LABEL}
          {' '}
          {employeeId}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={EMPLOYEE_CARD_UI_STYLES.CYCLE_TEXT}
        >
          {EMPLOYEE_CARD_TEXT_CONSTANTS.CYCLE_LABEL}
          {' '}
          <Typography
            component="span"
            variant="caption"
            fontWeight="medium"
            color="text.primary"
          >
            {appraisalCycle}
          </Typography>
        </Typography>

        <Box sx={EMPLOYEE_CARD_UI_STYLES.BUTTON_CONTAINER_BOX}>
          <Tooltip
            title={
              isButtonDisabled
                ? EMPLOYEE_CARD_TEXT_CONSTANTS.NO_APPRAISAL_TOOLTIP_TEXT
                : ''
            }
            placement="top"
            arrow
          >
            <span>
              <Button
                component="a"
                href={appraisalUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="small"
                fullWidth
                disabled={isButtonDisabled}
                onClick={handleViewAppraisalClick}
                sx={EMPLOYEE_CARD_UI_STYLES.APPRAISAL_BUTTON(
                  stageColor,
                  theme
                )}
                type="button"
              >
                {EMPLOYEE_CARD_TEXT_CONSTANTS.VIEW_APPRAISAL_BUTTON_LABEL}
              </Button>
            </span>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
});

EmployeeCard.propTypes = {
  employee: EmployeeColoumnShape,
  stageColor: PropTypes.string.isRequired,
  onViewAppraisal: PropTypes.func.isRequired
};

export default EmployeeCard;
