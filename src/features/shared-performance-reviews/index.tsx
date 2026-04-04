import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { useState } from 'react';
import { Tab } from '@/features/dashboard/Dashboard.types';
import DashboardTabs from '@/features/dashboard/DashboardTabs';

import PerformanceReviewInvitesList from './components/PerformanceReviewInvitesList';
import PerformanceReviewersList from './components/PerformanceReviewersList';
import { useSharedReviewsData } from './sharedPerformanceReviews.hooks';
import { SHARED_REVIEWS_TABS } from './sharedPerformanceReviews.constants';

function SharedPerformanceIndex() {
  const dispatch = useDispatch<AppDispatch>();
  useSharedReviewsData(dispatch);

  const tabs: Tab[] = [
    {
      id: 0,
      label: SHARED_REVIEWS_TABS.INVITES
    },
    {
      id: 1,
      label: SHARED_REVIEWS_TABS.REVIEWERS
    }
  ];

  const [selectedTab, setSelectedTab] = useState<Tab>(tabs[0]);

  const handleTabClick = (tab: Tab) => setSelectedTab(tab);

  return (
    <Box>
      <DashboardTabs
        tabs={tabs}
        onTabClick={handleTabClick}
        selectedTabId={selectedTab.id ?? 0}
      />

      <Box sx={{ mt: 2 }}>
        {selectedTab.id === 0 && <PerformanceReviewInvitesList />}
        {selectedTab.id === 1 && <PerformanceReviewersList />}
      </Box>
    </Box>
  );
}

export default SharedPerformanceIndex;
