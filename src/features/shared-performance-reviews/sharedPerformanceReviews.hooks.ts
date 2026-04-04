import React, { useCallback, useEffect, useState } from "react";
import { AppDispatch } from "@/store";
import { getItemFromStorage } from "@/utils/browserStorage";
import { formatShortDate } from "@/utils/commonUtils";
import { ISharedPerformanceReview } from "@/interfaces/pms";
import {
  cancelSharedReviewAction, fetchAllReviewersByEmpIdAction,
  fetchReviewInvitesAction
} from "@/slices/appraisal";

export const useSharedReviewsData = (dispatch: AppDispatch) => {
  const empId = getItemFromStorage("employeeId");

  useEffect(() => {
    if (empId) {
      dispatch(fetchReviewInvitesAction(empId));
      dispatch(fetchAllReviewersByEmpIdAction(empId));
    }
  }, [empId, dispatch]);

  return { empId };
};

export const useTabManagement = (initialTab: number) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = useCallback((_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  }, []);

  return { activeTab, handleTabChange };
};

export const useReviewerList = (
  allReviewersList: ISharedPerformanceReview[]
) => {
  const [reviewersData, setReviewersData] = useState<ISharedPerformanceReview[]>([]);

  useEffect(() => {
    if (allReviewersList?.length > 0) {
      setReviewersData(allReviewersList);
    }
  }, [allReviewersList]);

  const transformedData = reviewersData.map((reviewer) => {
    let reviewStatus = 'Pending';
    if (reviewer.isCancelled && reviewer.canceledDate) {
      reviewStatus = `Cancelled on ${formatShortDate(reviewer.canceledDate)}`;
    } else if (reviewer.isSubmitted && reviewer.submittedDate) {
      reviewStatus = `Submitted on ${formatShortDate(reviewer.submittedDate)}`;
    }
    return {
      ...reviewer,
      sharedDate: formatShortDate(reviewer.sharedDate),
      reviewerName: reviewer.invitedManager.displayName,
      revieweeName: reviewer.appraisalEmployee.displayName,
      reviewStatus
    };
  });

  return { reviewersData, transformedData };
};

export const useCancelReview = (dispatch: AppDispatch, empId: string) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  const handleClose = () => {
    setIsPopupOpen(false);
    setComment('');
    setSelectedReviewId(null);
  };

  const handleProceed = async () => {
    if (!selectedReviewId || !comment.trim()) return;

    setIsCancelling(true);
    await dispatch(cancelSharedReviewAction({
      sharedReviewId: selectedReviewId,
      reasonForCancellation: comment.trim()
    }));
    await dispatch(fetchAllReviewersByEmpIdAction(empId));
    setIsCancelling(false);
    handleClose();
  };

  return {
    isPopupOpen,
    selectedReviewId,
    comment,
    isCancelling,
    setComment,
    setSelectedReviewId,
    setIsPopupOpen,
    handleClose,
    handleProceed
  };
};

export const useReviewInvitesList = (
  reviewInvitesList: ISharedPerformanceReview[]
) => {
  const [reviewInvitesData, setReviewInvitesData] = useState<ISharedPerformanceReview[]>([]);

  useEffect(() => {
    if (reviewInvitesList?.length > 0) {
      setReviewInvitesData(reviewInvitesList);
    } else {
      setReviewInvitesData([]);
    }
  }, [reviewInvitesList]);

  const transformedData = reviewInvitesData?.map((reviewer) => {
    let reviewStatus = 'Pending';

    if (reviewer.isCancelled && reviewer.canceledDate) {
      reviewStatus = `Cancelled on ${formatShortDate(reviewer.canceledDate)}`;
    } else if (reviewer.isSubmitted && reviewer.submittedDate) {
      reviewStatus = `Submitted on ${formatShortDate(reviewer.submittedDate)}`;
    }
    return {
      ...reviewer,
      sharedDate: formatShortDate(reviewer.sharedDate),
      revieweeName: reviewer.appraisalEmployee.displayName,
      sharedBy: reviewer.invitedByManager.displayName,
      reviewStatus
    };
  }) || [];

  return { reviewInvitesData, transformedData };
};
