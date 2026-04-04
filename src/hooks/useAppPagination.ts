import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const useAppPagination = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [currentPage, setCurrentPage] = useState(() => parseInt(queryParams.get('page') || '1', 10) || 1);
  const [pageSize, setPageSize] = useState(() => parseInt(queryParams.get('pageSize') || '10', 10));

  useEffect(() => {
    queryParams.set('page', currentPage.toString());
    queryParams.set('pageSize', pageSize.toString());
    window.history.replaceState({}, '', `${location.pathname}?${queryParams.toString()}`);
  }, [currentPage, pageSize, location.pathname]);

  return {
    currentPage, pageSize, setCurrentPage, setPageSize
  };
};

export default useAppPagination;
