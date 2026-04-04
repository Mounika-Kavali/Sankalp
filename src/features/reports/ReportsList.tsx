import React, {
  useCallback, useEffect, useRef, useState
} from "react";
import { useLocation, useParams } from "react-router-dom";
import {
  Pagination, Paper, Box,
  Typography,
  useTheme
} from "@mui/material";
import * as XLSX from 'xlsx';
import CustomTable from "@/common/customTable/CustomTable";
import useToaster from "../../hooks/useToaster";
import Heading from "../../common/Heading";
import { ERROR_MESSAGES } from "../../constants/messages";
import { useAppDispatch, useAppSelector } from "../../store";
import { getItemFromStorage } from "../../utils/browserStorage";
import { REPORT_FIELDS, REPORT_LABELS } from "../../constants/modules/reportConstants";
import { fetchReportsAction as fetchReportsThunk } from "@/slices/reports";
import { selectReports, selectReportsLoading } from "@/slices/reports/reportsSelectors";
import ContainedButton from "../../common/buttons/ContainedButton";
import Icon from "../../components/icons/Icon";
import useSortableData from "../../hooks/useSortableData";
import Loader from "@/common/loaders/UiLoader/UiLoader";

function ReportsList() {
  const appraisalSummaryHeaders = [
    {
      id: 1,
      label: REPORT_LABELS.APPRAISAL,
      value: REPORT_FIELDS.APPRAISAL,
      width: "20%"
    },
    {
      id: 2,
      label: REPORT_LABELS.APPRAISAL_STATUS,
      value: REPORT_FIELDS.APPRAISAL_STATUS,
      width: "20%"
    },
    {
      id: 3,
      label: REPORT_LABELS.APPRAISAR_NAME,
      value: REPORT_FIELDS.APPRAISAR_NAME,
      width: "20%"
    },
    {
      id: 4,
      label: REPORT_LABELS.DETAIL,
      value: REPORT_FIELDS.DETAIL,
      width: "40%"
    }
  ];

  const objectivePerformanceHeaders = [
    {
      id: 1,
      label: REPORT_LABELS.OBJECTIVE_NAME,
      value: REPORT_FIELDS.OBJECTIVE_NAME,
      width: "30%"
    },
    {
      id: 2,
      label: REPORT_LABELS.APPRAISAL,
      value: REPORT_FIELDS.APPRAISAL,
      width: "25%"
    },
    {
      id: 3,
      label: REPORT_LABELS.SUBMITTED,
      value: REPORT_FIELDS.SUBMITTED,
      width: "25%"
    }
  ];

  const competencyGrowthHeaders = [
    {
      id: 1,
      label: REPORT_LABELS.COMPETENCY_NAME,
      value: REPORT_FIELDS.COMPETENCY_NAME,
      width: "30%"
    },
    {
      id: 2,
      label: REPORT_LABELS.APPRAISAL,
      value: REPORT_FIELDS.APPRAISAL,
      width: "15%"
    },
    {
      id: 3,
      label: REPORT_LABELS.STATUS,
      value: REPORT_FIELDS.STATUS,
      width: "15%"
    },
    {
      id: 4,
      label: REPORT_LABELS.APPROVED,
      value: REPORT_FIELDS.APPROVED,
      width: "15%"
    },
    {
      id: 5,
      label: REPORT_LABELS.CREATED_AT,
      value: REPORT_FIELDS.CREATED_AT,
      width: "25%"
    }
  ];

  const managerAppraisalCompletionHeaders = [
    {
      id: 1,
      label: REPORT_LABELS.EMPLOYEE_NAME,
      value: REPORT_FIELDS.EMPLOYEE_NAME,
      width: "25%"
    },
    {
      id: 2,
      label: REPORT_LABELS.APPRAISAL_STATUS,
      value: REPORT_FIELDS.APPRAISAL_STATUS,
      width: "15%"
    },
    {
      id: 3,
      label: REPORT_LABELS.APPROVED,
      value: REPORT_FIELDS.APPROVED,
      width: "15%"
    },
    {
      id: 4,
      label: REPORT_LABELS.APPLY_DATE,
      value: REPORT_FIELDS.APPLY_DATE,
      width: "30%"
    }
  ];

  const appraisalStageProgressHeaders = [
    {
      id: 1,
      label: REPORT_LABELS.EMPLOYEE_NAME,
      value: REPORT_FIELDS.EMPLOYEE_NAME,
      width: "25%"
    },
    {
      id: 2,
      label: REPORT_LABELS.APPRAISAR_NAME,
      value: REPORT_FIELDS.APPRAISAR_NAME,
      width: "25%"
    },
    {
      id: 3,
      label: REPORT_LABELS.APPRAISAL_STATUS,
      value: REPORT_FIELDS.APPRAISAL_STATUS,
      width: "15%"
    },
    {
      id: 4,
      label: REPORT_LABELS.APPROVED,
      value: REPORT_FIELDS.APPROVED,
      width: "15%"
    },
    {
      id: 4,
      label: REPORT_LABELS.APPLY_DATE,
      value: REPORT_FIELDS.APPLY_DATE,
      width: "30%"
    }
  ];

  const ratingConsistencyHeaders = [
    {
      id: 1,
      label: REPORT_LABELS.EMPLOYEE_NAME,
      value: REPORT_FIELDS.EMPLOYEE_NAME,
      width: "25%"
    },
    {
      id: 2,
      label: REPORT_LABELS.APPRAISAR_NAME,
      value: REPORT_FIELDS.APPRAISAR_NAME,
      width: "25%"
    },
    {
      id: 2,
      label: REPORT_LABELS.EMP_OBJECTIVES_RATING,
      value: REPORT_FIELDS.EMP_OBJECTIVES_RATING,
      width: "25%"
    },
    {
      id: 3,
      label: REPORT_LABELS.MGR_OBJECTIVES_RATING,
      value: REPORT_FIELDS.MGR_OBJECTIVES_RATING,
      width: "25%"
    },
    {
      id: 4,
      label: REPORT_LABELS.EMP_COMPETEMICES_RATING,
      value: REPORT_FIELDS.EMP_COMPETEMICES_RATING,
      width: "25%"
    },
    {
      id: 5,
      label: REPORT_LABELS.MGR_COMPETEMICES_RATING,
      value: REPORT_FIELDS.MGR_COMPETEMICES_RATING,
      width: "25%"
    },
    {
      id: 6,
      label: REPORT_LABELS.COMMENTS,
      value: REPORT_FIELDS.COMMENTS,
      width: "25%"
    }
  ];

  const location = useLocation();
  const theme = useTheme();
  const queryParams = new URLSearchParams(location.search);
  const { reportPath } = useParams<{ reportPath: string }>();

  const dispatch = useAppDispatch();
  const prevLocation = useRef(location);
  const reports = useAppSelector(selectReports);
  const loading = useAppSelector(selectReportsLoading);
  const { showToast } = useToaster();
  const [currentPage, setCurrentPage] = useState(parseInt(queryParams.get('page') || '1', 10));
  const [pageSize] = useState(parseInt(queryParams.get('pageSize') || '10', 10));
  const [totalCount, setTotalCount] = useState(0);

  const { sortConfig, handleSort } = useSortableData();

  const getHeaders = () => {
    switch (reportPath) {
      case 'employee-appraisal-summary':
        return appraisalSummaryHeaders;
      case 'employee-objective-performance':
        return objectivePerformanceHeaders;
      case 'employee-competency-growth':
        return competencyGrowthHeaders;
      case 'manager-appraisal-completion':
        return managerAppraisalCompletionHeaders;
      case 'manager-feedback-quality':
        return competencyGrowthHeaders;
      case 'appraisal-stage-progress':
        return appraisalStageProgressHeaders;
      case 'rating-consistency':
        return ratingConsistencyHeaders;
      case 'goal-alignment-completion':
        return ratingConsistencyHeaders;
      default:
        return [];
    }
  };

  const getIdField = () => {
    switch (reportPath) {
      case 'employee-appraisal-summary':
        return 'empAppraisalRequestId';
      case 'employee-objective-performance':
        return 'objectiveId';
      case 'employee-competency-growth':
        return 'empComProImprovementId';
      case 'manager-appraisal-completion':
        return 'empAppraisalRequestId';
      case 'manager-feedback-quality':
        return 'empComProImprovementId';
      case 'appraisal-stage-progress':
        return 'empAppraisalRequestId';
      case 'rating-consistency':
        return 'empAppraisalRequestId';
      case 'goal-alignment-completion':
        return 'empAppraisalRequestId';
      default:
        return 'objectiveId';
    }
  };

  useEffect(() => {
    if (reports?.[0]?.totalCount) {
      setTotalCount(Number(reports[0]?.totalCount));
    }
  }, [reports]);

  const fetchReports = useCallback(async () => {
    const params: Record<string, string> = {
      employeeId: getItemFromStorage('employeeId') || '',
      page: String(currentPage),
      pageSize: String(pageSize),
      ...(sortConfig && { sortKey: sortConfig.key, sort: sortConfig.direction })
    };
    const searchParams = new URLSearchParams(params);
    try {
      dispatch(fetchReportsThunk(reportPath ?? '', searchParams.toString()));
    } catch (err) {
      showToast(ERROR_MESSAGES.FETCH('appraisal summary report'), 'error');
    }
  }, [currentPage, pageSize, sortConfig, showToast]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  useEffect(() => {
    queryParams.set('page', currentPage.toString());
    queryParams.set('pageSize', pageSize.toString());
    if (sortConfig?.key) {
      queryParams.set('sortKey', sortConfig.key);
      queryParams.set('sort', sortConfig.direction);
    }
    prevLocation.current = location;
    window.history.replaceState({}, '', `${window.location.pathname}?${queryParams.toString()}`);
  }, [currentPage, pageSize, location, sortConfig]);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value);
  };

  const exportReportsToExcel = () => {
    if (!reports || reports.length === 0) return;
    const headers = getHeaders().filter((h) => h?.label && h?.value);
    // Prepare data rows with header labels as keys
    const data = reports.map((row) => {
      const formattedRow: Record<string, unknown> = {};
      headers.forEach((h) => {
        formattedRow[h.label] = row[h.value] ?? '';
      });
      return formattedRow;
    });

    // Create worksheet from data
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Optional: Set column widths based on label length
    worksheet['!cols'] = headers.map((h) => {
      const maxLength = Math.max(
        h.label.length,
        ...data.map((row) => String(row[h.label] || '').length)
      );
      return { wch: maxLength }; // add padding
    });

    // Create and export workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');

    const fileName = `${reportPath || 'report'}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <>
      {loading && <Loader />}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Heading level="h5" variant="main" align="left" sxProp={{ fontSize: '25px', fontWeight: '600', color: '#092455' }}>
          {reportPath?.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
        </Heading>
        {reports && reports.length > 0
          && (
            <ContainedButton
              sx={{
                padding: "6px 24px",
                textTransform: "none",
                background: theme.palette.primary.main,
                borderRadius: "8px",
                fontWeight: 600,
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)'
                },
                '&.Mui-disabled': {
                  background: '#ccc',
                  color: '#666',
                  boxShadow: 'none'
                }
              }}
              endIcon={<Icon name="download" fontSize="small" />}
              onClick={exportReportsToExcel}
            >
              Export
            </ContainedButton>
          )}
      </div>
      <CustomTable
        data={reports ?? []}
        headers={getHeaders()}
        idField={getIdField()}
        isEditDisabled
        isDeleteDisabled
        currentSerial={((currentPage - 1) * pageSize) + 1}
        onSort={handleSort}
        sortConfig={sortConfig || { key: '', direction: 'asc' }}
      />
      {totalCount > 0 && (
        <Box component={Paper} sx={{ display: 'flex', justifyContent: 'space-between', padding: '1% 4% 1% 2%' }}>
          <Typography sx={{ color: '#B5B7C0' }}>
            Showing data
            {' '}
            {((currentPage - 1) * pageSize) + 1}
            {' '}
            to
            {' '}
            {Math.min(totalCount, currentPage * pageSize)}
            {' '}
            of
            {' '}
            {totalCount}
          </Typography>
          <Pagination
            count={Math.ceil(totalCount / pageSize)}
            page={currentPage}
            onChange={handlePageChange}
            variant="outlined"
            shape="rounded"
            sx={{
              '& .MuiPaginationItem-root': {
                outline: 'none'
              },
              '& .Mui-selected': {
                backgroundColor: '#3B6CE3',
                color: '#FFFFFF'
              },
              '& .MuiPaginationItem-root:hover': {
                backgroundColor: '#1E4C9E'
              }
            }}
          />
        </Box>
      )}
    </>
  );
}

export default ReportsList;
