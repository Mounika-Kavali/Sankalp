import React from 'react';
import { useDispatch } from 'react-redux';
import { INVITES_TABLE_HEADERS, INVITES_TOAST_MESSAGES } from '../sharedPerformanceReviews.constants';
import { AppDispatch, useAppSelector } from '@/store';
import { useReviewInvitesList } from '../sharedPerformanceReviews.hooks';
import { ISharedPerformanceReview } from '@/interfaces/pms';
import { showToast } from '@/slices/toaster/toasterSlice';
import { ToasterReduxType } from '@/constants/enum';
import CustomTable from '@/common/customTable/CustomTable';
import useAppNavigation from '@/hooks/useAppNavigation';
import paths from '@/paths';
import { selectReviewInvitesList } from '@/slices/appraisal/appraisalSelectors';

export default function PerformanceReviewInvitesList() {
  const dispatch: AppDispatch = useDispatch();
  const reviewInvitesList = useAppSelector(selectReviewInvitesList);
  const { navigateTo } = useAppNavigation();

  const { transformedData } = useReviewInvitesList(reviewInvitesList);

  const handleRedirectClick = (
    _event: React.MouseEvent<HTMLElement>,
    _rowId: string,
    row: ISharedPerformanceReview
  ) => {
    if (row.isCancelled) {
      dispatch(showToast({
        message: INVITES_TOAST_MESSAGES.REVIEW_CANCELLED_ERROR,
        type: ToasterReduxType.ERROR
      }));
      return;
    }

    if (row.isSubmitted) {
      dispatch(showToast({
        message: INVITES_TOAST_MESSAGES.REVIEW_SUBMITTED_ERROR,
        type: ToasterReduxType.ERROR
      }));
      return;
    }

    navigateTo(paths.goal.sharedEmployeeGoalForm, row.appraisalId, row.sharedReviewId);
  };

  return (
    <CustomTable
      data={transformedData}
      headers={INVITES_TABLE_HEADERS}
      idField="sharedReviewId"
      currentSerial={1}
      iconName="redirectIcon"
      onActionClick={handleRedirectClick}
      onView={() => {}}
    />
  );
}
