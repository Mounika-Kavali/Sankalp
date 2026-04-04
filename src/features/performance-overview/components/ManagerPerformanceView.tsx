/* eslint-disable react/prop-types */
import React, { useMemo, useCallback } from "react";
import {
  Box, Typography, Paper, IconButton,
  Tooltip
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import EmployeeCard from "./EmployeeCard";
import { InfoDisplay } from "../../../components/InfoDisplay";
import { ManagerPerformanceViewComponentStyles } from "../overview.styles";
import { ManagerPerformanceViewProps } from "../overview.types";
import { Employee } from "../../../interfaces/employeePerformanceInterface";
import { PERFORMANCE_OVERVIEW_CONSTANTS } from "../../../constants/modules/performanceOverview";
import { STAGES } from "../overview.constants";

const ManagerPerformanceView: React.FC<ManagerPerformanceViewProps> = React.memo(
  ({
    employees,
    onViewAppraisal,
    managersList,
    collapsedManagers,
    setCollapsedManagers
  }) => {
    const handleToggleCollapse = useCallback(
      (managerId: string) => {
        setCollapsedManagers((prev) => {
          const newSet = new Set(prev);
          if (newSet.has(managerId)) {
            newSet.delete(managerId);
          } else {
            newSet.add(managerId);
          }
          return newSet;
        });
      },
      [setCollapsedManagers]
    );

    const groupedEmployees = useMemo(() => {
      const managersMap = new Map<
        string,
        {
          name: string;
          stages: { [stageId: number]: Employee[] };
        }
      >();

      managersList.forEach((manager) => {
        const managerEntry = {
          name: manager.name,
          stages: {} as { [stageId: number]: Employee[] }
        };
        STAGES.forEach((stage) => {
          managerEntry.stages[stage.id] = [];
        });
        managersMap.set(manager.id, managerEntry);
      });

      const unassignedManagerId = PERFORMANCE_OVERVIEW_CONSTANTS.UNASSIGNED_MANAGER_ID;
      const hasUnassignedEmployees = employees.some((emp) => emp.reportingManagerId === null);

      if (hasUnassignedEmployees && !managersMap.has(unassignedManagerId)) {
        const unassignedManagerEntry = {
          name: PERFORMANCE_OVERVIEW_CONSTANTS.UNASSIGNED_MANAGER_NAME,
          stages: {} as { [stageId: number]: Employee[] }
        };
        STAGES.forEach((stage) => {
          unassignedManagerEntry.stages[stage.id] = [];
        });
        managersMap.set(unassignedManagerId, unassignedManagerEntry);
      }

      employees.forEach((emp) => {
        const managerId = emp.reportingManagerId ?? unassignedManagerId;
        const { currentStage } = emp;

        if (typeof currentStage === "number" && managersMap.has(managerId)) {
          const managerData = managersMap.get(managerId)!;
          if (!managerData.stages[currentStage]) {
            managerData.stages[currentStage] = [];
          }
          managerData.stages[currentStage].push(emp);
        }
      });

      return Array.from(managersMap.entries()).sort(
        ([, a], [, b]) => a.name.localeCompare(b.name)
      );
    }, [employees, managersList]);

    return (
      <Box sx={ManagerPerformanceViewComponentStyles.container}>
        {groupedEmployees.map(([managerId, managerData]) => {
          const isCollapsed = collapsedManagers.has(managerId);
          return (
            <Paper
              key={managerId}
              elevation={2}
              sx={ManagerPerformanceViewComponentStyles.managerSection}
            >
              <Typography
                variant="h6"
                sx={{
                  ...ManagerPerformanceViewComponentStyles.managerHeader,
                  cursor: 'pointer',
                  p: 1,
                  '&:hover': {
                    backgroundColor: '#e3e8fdff'
                  }
                }}
                onClick={() => handleToggleCollapse(managerId)}
              >
                {managerData.name}
                <IconButton
                  aria-label={
                    isCollapsed
                      ? PERFORMANCE_OVERVIEW_CONSTANTS.EXPAND_ARIA_LABEL
                      : PERFORMANCE_OVERVIEW_CONSTANTS.COLLAPSE_ARIA_LABEL
                  }
                  size="small"
                >
                  {isCollapsed ? <ExpandMoreIcon /> : <ExpandLessIcon />}
                </IconButton>
              </Typography>
              {!isCollapsed && (
              <Box
                sx={ManagerPerformanceViewComponentStyles.stagesContainer}
              >
                {STAGES.map((stage) => {
                  const employeesInStage = managerData.stages[stage.id] || [];
                  return (
                    <Box
                      key={stage.id}
                      sx={ManagerPerformanceViewComponentStyles.stageColumn}
                    >
                      <Tooltip title={stage.name} placement="top" arrow disableHoverListener={stage.name.length <= 10}>
                        <Typography
                          variant="subtitle2"
                          sx={ManagerPerformanceViewComponentStyles.stageHeader(
                            stage.color
                          )}
                        >
                          {stage.name.length > 10
                            ? `${stage.name.substring(0, 10)}...`
                            : stage.name}
                          {" "}
                          (
                          {employeesInStage.length}
                          )
                        </Typography>
                      </Tooltip>
                      {employeesInStage.length > 0 ? (
                        employeesInStage.map((employee) => (
                          <EmployeeCard
                            key={employee.id}
                            employee={employee}
                            stageColor={stage.color}
                            onViewAppraisal={onViewAppraisal}
                          />
                        ))
                      ) : (
                        <Typography
                          variant="caption"
                          sx={
                              ManagerPerformanceViewComponentStyles.noEmployeesMessage
                            }
                        >
                          {
                              PERFORMANCE_OVERVIEW_CONSTANTS.NO_EMPLOYEES_MESSAGE
                            }
                        </Typography>
                      )}
                    </Box>
                  );
                })}
              </Box>
              )}
            </Paper>
          );
        })}
        {groupedEmployees.length === 0 && (
        <InfoDisplay
          message={
              PERFORMANCE_OVERVIEW_CONSTANTS.NO_MANAGERS_OR_EMPLOYEES_FOUND
            }
        />
        )}
      </Box>
    );
  }
);

export default ManagerPerformanceView;
