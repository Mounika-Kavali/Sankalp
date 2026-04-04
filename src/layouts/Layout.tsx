import {
  ReactNode, useState, useCallback, useEffect
} from "react";
import { Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import VerticalLayout from "./vertical-layout/Vertical-layout";
import HorizontalLayout from "./horizontal-layout/Horizontal-layout";
import {
  appLayoutContainerStyles,
  appLayoutSidebarStyles,
  contentWrapperStyles,
  mainContentAreaStyles
} from "./layout.styles";
import getSideNavSections from "./vertical-layout/getSideNavSections";
import getTopNavSections from "./horizontal-layout/getTopNavSections";
import useResponsiveDimensions from "@/hooks/useResponsiveDimensions";
import useIdleTimer from "@/hooks/useIdleTimer";
import { logout } from "@/slices/auth/authSlice";
import { RootState } from "@/store";
import { SessionExpiredOverlay } from "@/common/SessionExpiredOverlay";
import paths from "@/paths";

type LayoutProps = {
  children: ReactNode;
};

function Layout({ children }: Readonly<LayoutProps>) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isIdle, setIsIdle] = useState(false);
  const { height: responsiveHeight } = useResponsiveDimensions({ xlHeight: "10vh" });
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthenticated = useSelector((state: RootState) => !!state.auth.tokenData);

  // Check if current route should have other background
  const isReporteeRoute = location.pathname.includes(paths.empGoal.path.split('/:')[0])
                     || location.pathname.includes(paths.goal.employeeGoalFormById.path.split('/:')[0])
                     || location.pathname.includes(paths.goal.employeeOneOnOne.path.split('/:')[0])
                     || location.pathname.includes(paths.goal.sharedEmployeeGoalForm.path.split('/:')[0]);

  const backgroundColor = isReporteeRoute ? '#e9f7e3ff' : '#F2FBFF';

  const IDLE_TIMEOUT_SECONDS = 30;
  const IDLE_TIMEOUT_MS = IDLE_TIMEOUT_SECONDS * 60 * 1000;

  const handleIdle = useCallback(() => {
    if (isAuthenticated) {
      dispatch(logout());
      setIsIdle(true);
    }
  }, [isAuthenticated, dispatch]);

  useIdleTimer(handleIdle, IDLE_TIMEOUT_MS, { disabled: !isAuthenticated });

  useEffect(() => {
    if (isAuthenticated && isIdle) {
      setIsIdle(false);
    }
  }, [isAuthenticated, isIdle]);

  if (isIdle) {
    return <SessionExpiredOverlay />;
  }

  const sideNavSections = getSideNavSections();
  const topNavSections = getTopNavSections();

  return (
    <Box sx={appLayoutContainerStyles}>
      <Box sx={appLayoutSidebarStyles(backgroundColor)}>
        <VerticalLayout
          sections={sideNavSections}
          setIsExpanded={setIsSidebarExpanded}
        />
      </Box>
      <Box sx={contentWrapperStyles}>
        <Box sx={{ height: responsiveHeight, backgroundColor, flexShrink: 0 }}>
          <HorizontalLayout
            sections={topNavSections}
            isExpanded={isSidebarExpanded}
          />
        </Box>
        <Box sx={mainContentAreaStyles(backgroundColor)}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default Layout;
