import React, { useState, useCallback, useMemo } from 'react';
import { ManagerOption } from '../interfaces/employeePerformanceInterface';
import { PERFORMANCE_OVERVIEW_STRINGS } from '../constants/modules/performanceOverview';

interface UseManagerCollapseResult {
  collapsedManagers: Set<string>;
  setCollapsedManagers: React.Dispatch<React.SetStateAction<Set<string>>>;
  handleCollapseAll: () => void;
  handleExpandAll: () => void;
  toggleButtonText: string;
  handleToggleButtonClick: () => void;
}

const useManagerCollapse = (uniqueManagers: ManagerOption[]): UseManagerCollapseResult => {
  const [collapsedManagers, setCollapsedManagers] = useState<Set<string>>(new Set());

  const handleCollapseAll = useCallback(() => {
    const allManagerIds = new Set(uniqueManagers.map((m) => m.id));
    setCollapsedManagers(allManagerIds);
  }, [uniqueManagers]);

  const handleExpandAll = useCallback(() => {
    setCollapsedManagers(new Set());
  }, []);

  const isAllCollapsed = useMemo(() => {
    if (uniqueManagers.length === 0) return false;
    return collapsedManagers.size === uniqueManagers.length;
  }, [collapsedManagers.size, uniqueManagers.length]);

  const toggleButtonText = isAllCollapsed
    ? PERFORMANCE_OVERVIEW_STRINGS.BUTTON_EXPAND_ALL
    : PERFORMANCE_OVERVIEW_STRINGS.BUTTON_COLLAPSE_ALL;

  const handleToggleButtonClick = isAllCollapsed
    ? handleExpandAll
    : handleCollapseAll;

  return {
    collapsedManagers,
    setCollapsedManagers,
    handleCollapseAll,
    handleExpandAll,
    toggleButtonText,
    handleToggleButtonClick
  };
};

export default useManagerCollapse;
