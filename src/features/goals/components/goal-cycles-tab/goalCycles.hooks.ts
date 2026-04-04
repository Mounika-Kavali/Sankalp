/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "@/store";
import { selectAllAppraisalRequests } from "@/slices/appraisal/appraisalSelectors";

import { fetchAllAppraisalsAction } from "@/slices/appraisal/appraisalActions";
import { fetchItems } from "@/controllers/ApiController";
import { empDetailsAPI } from "@/constants/APIs";
import createLogger from "@/utils/logger";
import { showToast } from "@/slices/toaster/toasterSlice";
import { ERROR_MESSAGES } from "@/constants/messages";
import { ToasterReduxType } from "@/constants/enum";
import useAppNavigation from "@/hooks/useAppNavigation";
import paths from "@/paths";

const useCareerGoalsCyclesData = () => {
  const { navigateTo } = useAppNavigation();
  const { employeeId } = useParams<{ employeeId: string }>();
  const dispatch: AppDispatch = useDispatch();
  const logger = createLogger('USE_CAREER_GOALS_CYCLES_HOOK');

  // const empAllAppraisalRequests = useSelector(
  //   (state: RootState) => state.appraisal.empAllAppraisalRequests
  // );
  const empAllAppraisalRequests = useAppSelector(selectAllAppraisalRequests);

  const [employeeName, setEmployeeName] = useState("");
  const [careerHistory, setCareerHistory] = useState<any[]>([]);

  useEffect(() => {
    const fetchAppraisals = async () => {
      try {
        await dispatch(fetchAllAppraisalsAction(employeeId));
      } catch (error) {
        logger.error('Error fetching appraisal goal cycle details', error);
        dispatch(showToast({
          message: ERROR_MESSAGES.FETCH("goal cyles"),
          type: ToasterReduxType.ERROR
        }));
      }
    };

    fetchAppraisals();
  }, [employeeId, dispatch]);

  useEffect(() => {
    if (empAllAppraisalRequests?.[0]?.name) {
      setEmployeeName(empAllAppraisalRequests[0].name);
    }
  }, [empAllAppraisalRequests]);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const empId = empAllAppraisalRequests?.[0]?.employeeId;
        if (empId) {
          const historyData = await fetchItems(`${empDetailsAPI}/history/${empId}`);
          setCareerHistory(historyData);
        }
      } catch (error) {
        logger.error('Error fetching career history', error);
        dispatch(showToast({
          message: ERROR_MESSAGES.FETCH("career history"),
          type: ToasterReduxType.ERROR
        }));
      }
    };

    fetchTimeline();
  }, [empAllAppraisalRequests]);

  const handleCellClick = useCallback(
    (appraisalId: string) => {
      const path = employeeId
        ? paths.goal.employeeGoalFormById.getPath(appraisalId)
        : paths.goal.selfGoalById.getPath(appraisalId);

      navigateTo(path);
    },
    [employeeId, navigateTo]
  );

  const isNavigateDisabled = useCallback(
    (row: any) => Boolean(employeeId && row.stage % 2 !== 0),
    [employeeId]
  );

  return {
    employeeId,
    employeeName,
    careerHistory,
    empAllAppraisalRequests,
    handleCellClick,
    isNavigateDisabled
  };
};

export default useCareerGoalsCyclesData;
