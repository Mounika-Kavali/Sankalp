import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { AppDispatch, RootState } from "@/store";
import { fetchAppraisalCommentsAction, fetchReviewersByAppraisalIdAction } from "@/slices/appraisal";
import transformOverallRatingsData from "@/utils/dataTransformerUtils/transformOverallRatingsData";
import { formatShortDate } from "@/utils/commonUtils";
import { ISharedPerformanceReview } from "@/interfaces/pms";

export const useEmpPerformanceReviewers = () => {
  const { sharedPerformanceData } = useSelector((state: RootState) => state.appraisal);
  const [empAppraisalReviewers, setEmpAppraisalReviewers] = useState<
    ISharedPerformanceReview[]
  >([]);

  useEffect(() => {
    if (sharedPerformanceData?.empPerformanceReviewersList?.length > 0) {
      setEmpAppraisalReviewers(sharedPerformanceData.empPerformanceReviewersList);
    }
  }, [sharedPerformanceData?.empPerformanceReviewersList]);

  const transformedData = empAppraisalReviewers
    .filter((reviewer) => reviewer.isCancelled === false)
    .map((reviewer) => {
      let reviewStatus = 'Pending';

      if (reviewer.isCancelled && reviewer.canceledDate) {
        reviewStatus = `Cancelled on ${formatShortDate(reviewer.canceledDate)}`;
      } else if (reviewer.isSubmitted && reviewer.submittedDate) {
        reviewStatus = `Submitted on ${formatShortDate(reviewer.submittedDate)}`;
      }

      return {
        ...reviewer,
        reviewerName: reviewer.invitedManager.displayName,
        reviewStatus
      };
    });

  return {
    transformedData
  };
};

export const useOverallPerformanceRatings = () => {
  const { overallRatingsData } = useSelector((state: RootState) => state.appraisal);

  const transformedData = transformOverallRatingsData(overallRatingsData || []);

  return {
    transformedData
  };
};

export const useSummaryTabData = () => {
  const { appraisalId } = useParams<{ appraisalId: string }>();
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    if (appraisalId) {
      dispatch(fetchAppraisalCommentsAction(appraisalId));
    }
  }, [appraisalId, dispatch]);

  useEffect(() => {
    if (appraisalId) {
      dispatch(fetchReviewersByAppraisalIdAction(appraisalId));
    }
  }, [appraisalId, dispatch]);
};
