/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLocation, useNavigate } from "react-router-dom";
import { getBreadcrumbChain, getPath } from "@/utils/pathUtils";

const useAppNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigateTo = (pathConfig: any, ...args: (string | number)[]) => {
    const path = getPath(pathConfig, ...args);
    navigate(path);
  };

  const isCurrentPath = (pathConfig: any, exact: boolean = false) => {
    const targetPath = typeof pathConfig === 'string' ? pathConfig : pathConfig.path;
    return exact ? location.pathname === targetPath : location.pathname.startsWith(targetPath);
  };

  const getCurrentBreadcrumbs = () => getBreadcrumbChain(location.pathname);

  return {
    navigateTo,
    isCurrentPath,
    getCurrentBreadcrumbs,
    currentPath: location.pathname
  };
};

export default useAppNavigation;
