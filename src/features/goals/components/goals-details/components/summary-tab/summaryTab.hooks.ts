import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { AppDispatch, useAppSelector } from "@/store";
import { fetchAppraisalCommentsAction, fetchReviewersByAppraisalIdAction } from "@/slices/appraisal";
import {
  selectEmpPerformanceReviewersList,
  selectOverallRatingsData
} from "@/slices/appraisal/appraisalSelectors";
import transformOverallRatingsData from "@/utils/dataTransformerUtils/transformOverallRatingsData";
import { formatShortDate } from "@/utils/commonUtils";
import { ISharedPerformanceReview } from "@/interfaces/pms";

export const useEmpPerformanceReviewers = () => {
  const empPerformanceReviewersList = useAppSelector(selectEmpPerformanceReviewersList);
  const [empAppraisalReviewers, setEmpAppraisalReviewers] = useState<
    ISharedPerformanceReview[]
  >([]);

  useEffect(() => {
    if (empPerformanceReviewersList?.length > 0) {
      setEmpAppraisalReviewers(empPerformanceReviewersList);
    }
  }, [empPerformanceReviewersList]);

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
  const overallRatingsData = useAppSelector(selectOverallRatingsData);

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
