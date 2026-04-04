import React from "react";
import { Box, ButtonBase, useTheme } from "@mui/material";
import { Tab } from "@/features/dashboard/Dashboard.types";
import Heading from "@/common/Heading";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import {
  dashboardTabsContainer,
  tabButton,
  tabIconStyle,
  tabHeadingStyle
} from "./Dashboard.styles";

interface DashboardTabsProps {
  tabs: Tab[];
  onTabClick?: (_tab: Tab) => void;
  selectedTabId?: number;
}

function DashboardTabs({ tabs, onTabClick, selectedTabId }: Readonly<DashboardTabsProps>) {
  const theme = useTheme();
  const baseFontSize = "0.6em";
  const responsiveFontSizes = useResponsiveFontSizes(baseFontSize);

  return (
    <Box sx={dashboardTabsContainer(theme)}>
      {tabs.map((tab) => {
        const isSelected = selectedTabId === tab.id;

        return (
          <ButtonBase
            key={tab.id}
            onClick={() => onTabClick && !tab.disabled && onTabClick(tab)}
            sx={tabButton(theme, isSelected)}
            disabled={tab.disabled}
          >
            {React.isValidElement(tab.icon)
              && React.cloneElement(tab.icon as React.ReactElement, {
                sx: tabIconStyle(theme, isSelected)
              })}

            <Heading
              level="h6"
              variant="sub"
              align="left"
              sxProp={tabHeadingStyle(theme, responsiveFontSizes, isSelected)}
            >
              {tab.label}
            </Heading>
          </ButtonBase>
        );
      })}
    </Box>
  );
}

export default DashboardTabs;

DashboardTabs.defaultProps = {
  selectedTabId: 0
};
