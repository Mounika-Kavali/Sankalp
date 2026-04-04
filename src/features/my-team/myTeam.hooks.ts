import React, {
  useCallback, useEffect, useState,
  ChangeEvent, DragEvent
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { SelectChangeEvent } from "@mui/material";
import { AppDispatch, useAppSelector } from "@/store";
import { getItemFromStorage } from "@/utils/browserStorage";
import { fetchAllEmpDetailsAction } from "@/slices/employeeDetails/employeeActions";
import { selectAllEmployees, selectEmployeeDetailsLoading } from "@/slices/employeeDetails/employeeSelectors";
import { selectUserData } from "@/slices/userDetails/userDetailsSelectors";
import { ERROR_MESSAGES } from "@/constants/messages";
import createLogger from "@/utils/logger";
import { showToast } from "@/slices/toaster/toasterSlice";
import { ToasterReduxType } from "@/constants/enum";
import { UseExcelOptions } from "./myTeam.types";
import { downloadExcelAPI, uploadedExcelValidationAPI } from "@/constants/APIs";
import { downloadFile, uploadFile } from "@/controllers/FilesController";
import VALID_EXCEL_MIME_TYPES from "@/constants/common";
import { DEFAULT_EXCEL_FILENAME } from "./myTeam.constants";

export const useEmployeeData = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch: AppDispatch = useDispatch();
  const logger = createLogger("USE_EMPLOYEE_DATA");

  const queryParams = new URLSearchParams(location.search);

  const employees = useAppSelector(selectAllEmployees);
  const loading = useAppSelector(selectEmployeeDetailsLoading);
  const userDetails = useAppSelector(selectUserData);

  const [currentPage, setCurrentPage] = useState(parseInt(queryParams.get('page') || '1', 10));
  const [pageSize, setPageSize] = useState(parseInt(queryParams.get('pageSize') || '10', 10));
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState(queryParams.get("search") ?? "");
  const [searchInput, setSearchInput] = useState(queryParams.get("search") ?? "");

  const isHrDepartment = userDetails?.departmentName === "HR";
  const roleMenus = userDetails?.roleMenus || [];

  useEffect(() => {
    if (employees?.[0]?.totalCount) {
      setTotalCount(Number(employees[0]?.totalCount));
    } else if (!loading && employees?.length === 0) {
      setTotalCount(0);
    }
  }, [employees, loading]);

  const fetchEmployeeList = useCallback(async () => {
    const params = new URLSearchParams({
      employeeId: getItemFromStorage("employeeId") || "",
      search: searchQuery || "",
      page: String(currentPage),
      pageSize: String(pageSize)
    });
    try {
      await dispatch(fetchAllEmpDetailsAction(params.toString()));
    } catch (err) {
      logger.error("Failed to fetch employee list", err);
      dispatch(showToast({
        message: ERROR_MESSAGES.FETCH("employees"),
        type: ToasterReduxType.ERROR
      }));
    }
  }, [currentPage, pageSize, searchQuery, dispatch]);

  useEffect(() => {
    fetchEmployeeList();
  }, [fetchEmployeeList]);

  const handlePageChange = useCallback((
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setCurrentPage(value);
  }, []);

  const handlePageSizeChange = useCallback((event: SelectChangeEvent<number>) => {
    setPageSize(event.target.value as number);
    setCurrentPage(1);
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchInput !== searchQuery) {
        setSearchQuery(searchInput);
        setCurrentPage(1);
      }
    }, 1000);
    return () => {
      clearTimeout(handler);
    };
  }, [searchInput, searchQuery]);

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("search", searchQuery);
    params.set("page", currentPage.toString());
    params.set("pageSize", pageSize.toString());

    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  }, [currentPage, pageSize, searchQuery, navigate, location.pathname]);

  return {
    employees,
    loading,
    totalCount,
    currentPage,
    pageSize,
    searchInput,
    setSearchInput,
    handlePageChange,
    handlePageSizeChange,
    isHrDepartment,
    roleMenus,
    fetchEmployeeList
  };
};

export const useExcelDownload = (options: UseExcelOptions) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const logger = createLogger('USE_EXCEL_DOWNLOAD_HOOK');

  const handleDownload = useCallback(async () => {
    setIsDownloading(true);
    try {
      await downloadFile(downloadExcelAPI, 'Employee-Details.xlsx');
      options.onSuccess();
    } catch (err) {
      logger.error('Excel download failed:', err);
      options.onFailure();
    } finally {
      setIsDownloading(false);
    }
  }, [options]);

  return { isDownloading, handleDownload };
};

export const useExcelUpload = (options: UseExcelOptions) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const logger = createLogger('USE_EXCEL_UPLOAD_HOOK');

  const validateAndSetFile = useCallback((file: File) => {
    if (VALID_EXCEL_MIME_TYPES.includes(file.type)) {
      setSelectedFile(file);
      setError(null);
    } else {
      setSelectedFile(null);
      setError('Please select a valid Excel file.');
    }
  }, []);

  const handleFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      validateAndSetFile(event.target.files[0]);
    }
  }, [validateAndSetFile]);

  const handleDragEvents = useCallback((event: DragEvent<HTMLDivElement>, isActive: boolean) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(isActive);
  }, []);

  const handleDrop = useCallback((event: DragEvent<HTMLDivElement>) => {
    handleDragEvents(event, false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      validateAndSetFile(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  }, [handleDragEvents, validateAndSetFile]);

  const handleUpload = useCallback(async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    try {
      const response = await uploadFile(selectedFile, uploadedExcelValidationAPI);
      const fileName = response?.headers['content-disposition']?.match(/filename="(.+)"/)?.[1] || DEFAULT_EXCEL_FILENAME;
      await downloadFile(response.data, fileName);
      options.onSuccess();
    } catch (err) {
      logger.error('Excel upload failed:', err);
      options.onFailure();
    } finally {
      setIsUploading(false);
    }
  }, [selectedFile, options]);

  return {
    selectedFile,
    isUploading,
    error,
    isDragActive,
    handleFileChange,
    handleDragEvents,
    handleDrop,
    handleUpload
  };
};
