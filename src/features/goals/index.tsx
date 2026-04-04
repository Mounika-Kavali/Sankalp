import { useState, useEffect } from 'react';
import { Box } from "@mui/material";
import { useLocation } from 'react-router-dom';

import DashboardTabs from '../dashboard/DashboardTabs';
import { Tab } from '../dashboard/Dashboard.types';
import GoalCyclesIndex from './components/goal-cycles-tab';
import OneOnOneIndex from './components/one-on-one-tab';
import Icon from '@/components/icons/Icon';
import { EMPLOYEEID } from '@/constants/key-names';
import { getItemFromStorage } from '@/utils/browserStorage';
import useAppNavigation from '@/hooks/useAppNavigation';
import paths from '@/paths';

const getGoalTabs = (isEmployeeGoalPage: boolean): Tab[] => [
  {
    id: 0,
    label: "About Goals",
    component: <GoalCyclesIndex />,
    icon: <Icon name="targetIcon" fontSize="small" />
  },
  {
    id: 1,
    label: '1:1 Events',
    component: <OneOnOneIndex />,
    icon: <Icon name="peopleIcon" fontSize="small" />,
    disabled: isEmployeeGoalPage
  }
];

export default function GoalsIndex() {
  const location = useLocation();
  const { navigateTo } = useAppNavigation();
  const empId = getItemFromStorage(EMPLOYEEID);

  const isEmployeeGoalPage = location.pathname.includes('/employee_goal/') || location.pathname.includes('/employee_goal_form/');
  const GOAL_TABS = getGoalTabs(isEmployeeGoalPage);

  const getInitialTab = () => {
    if (location.pathname.includes('/one_on_one/')) {
      return GOAL_TABS[1]; // 1:1 Events tab
    }
    return GOAL_TABS[0]; // About Goals tab
  };

  const [selectedTab, setSelectedTab] = useState<Tab>(getInitialTab());

  useEffect(() => {
    setSelectedTab(getInitialTab());
  }, [location.pathname]);

  const handleTabClick = (tab: Tab) => {
    setSelectedTab(tab);

    if (tab.id === 0) {
      navigateTo(paths.goal);
    }
    if (tab.id === 1 && empId) {
      navigateTo(paths.goal.oneOnOne.getPath(empId));
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <DashboardTabs
        tabs={GOAL_TABS}
        onTabClick={handleTabClick}
        selectedTabId={selectedTab.id}
      />

      <div style={{ marginTop: "20px" }}>
        {selectedTab.component}
      </div>
    </Box>
  );
}
