/* eslint-disable react/function-component-definition */
/* eslint-disable react/prop-types */
import React from "react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps
} from "recharts";
import {
  Box, Typography, Collapse, Paper
} from "@mui/material";

const MAX_XAXIS_LABEL_LENGTH = 15;

interface ChartData {
  name: string;
  value: number;
  color: string;
}

interface RechartsTooltipPayloadData extends ChartData {}

const CustomTooltip: React.FC<TooltipProps<number, string>> = ({
  active,
  payload,
  label
}) => {
  if (active && payload && payload.length > 0) {
    const dataPoint = payload[0].payload as RechartsTooltipPayloadData;

    if (!dataPoint) {
      return null;
    }

    return (
      <Box
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.9)",
          border: "1px solid #ccc",
          p: 1.5,
          borderRadius: "8px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
          color: "#333"
        }}
      >
        <Typography
          variant="body2"
          fontWeight="bold"
          sx={{ color: dataPoint.color, mb: 0.5 }}
        >
          {label}
        </Typography>
        <Typography variant="body2">
          Employees:
          {dataPoint.value}
        </Typography>
      </Box>
    );
  }
  return null;
};
export interface EmployeeStageDistributionChartProps {
  data: ChartData[];
}

const EmployeeStageDistributionChart: React.FC<EmployeeStageDistributionChartProps> = React
  .memo(({ data }) => {
    const formatXAxisLabel = (tickItem: string): string => {
      if (tickItem.length > MAX_XAXIS_LABEL_LENGTH) {
        return `${tickItem.substring(0, MAX_XAXIS_LABEL_LENGTH)}...`;
      }
      return tickItem;
    };

    return (
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2
          }}
        >
          <Typography variant="h6">
            Employee Distribution Across Appraisal Stages
          </Typography>
        </Box>
        <Collapse in={true}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              borderRadius: "12px",
              overflow: "hidden",
              bgcolor: "background.paper",
              py: 3,
              px: 3
            }}
          >
            <Box sx={{ height: 350, width: "100%" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  margin={{
                    top: 20,
                    right: 20,
                    left: 0,
                    bottom: 20
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f0f0f0"
                  />
                  <XAxis
                    dataKey="name"
                    angle={0}
                    textAnchor="middle"
                    interval={0}
                    tick={{ fontSize: 12, fill: "#555" }}
                    tickFormatter={formatXAxisLabel}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: "#555" }}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(0,0,0,0.05)" }}
                    content={<CustomTooltip />}
                  />
                  <Bar
                    dataKey="value"
                    name="Employees"
                    barSize={70}
                    radius={[5, 5, 0, 0]}
                  >
                    {data.map(
                      (
                        entry,
                        index // Added index for key if name is not unique
                      ) => (
                        <Cell key={entry.name || index} fill={entry.color} />
                      )
                    )}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Collapse>
      </Box>
    );
  });

export default EmployeeStageDistributionChart;
