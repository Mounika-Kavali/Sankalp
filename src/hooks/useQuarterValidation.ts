import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ToasterReduxType } from '@/constants/enum';
import { showToast } from '@/slices/toaster/toasterSlice';
import { useAppSelector } from '@/store';
import useCurrentAppraisalQuarter from './useCurrentAppraisalQuarter';
import { QuarterActionType, QuarterCompletionFlag } from '@/interfaces/goalsInterface';
import { selectComProDetails } from '@/slices/competency/competencySelectors';
import { selectAllObjectives } from '@/slices/objective/objectiveSelectors';
import { selectReviewPeriods } from '@/slices/appraisal/appraisalSelectors';

function useQuarterValidation() {
  const dispatch = useDispatch();
  const location = useLocation();
  const isSharedEmployeeAppraisalForm = location.pathname.includes('/shared_employee_goal_form/');

  const comProDetails = useAppSelector(selectComProDetails);
  const fetchedObjectives = useAppSelector(selectAllObjectives);
  const reviewPeriods = useAppSelector(selectReviewPeriods);

  const empCurrentAppraisalQuarter = useCurrentAppraisalQuarter();

  const nextQuarter = useMemo(() => {
    if (!reviewPeriods || reviewPeriods.length === 0) return null;
    return reviewPeriods.find(
      (quarter) => quarter.reviewPeriodId === empCurrentAppraisalQuarter?.reviewPeriodId
    ) || null;
  }, [reviewPeriods, empCurrentAppraisalQuarter]);

  const validateQuarterReadiness = (
    completionFlag: QuarterCompletionFlag,
    actionType: QuarterActionType
  ): boolean => {
    if (!nextQuarter) {
      dispatch(showToast({
        message: `No quarters available for ${actionType}.`,
        type: ToasterReduxType.ERROR
      }));
      return false;
    }

    if (isSharedEmployeeAppraisalForm) {
      // For shared reviewers, allow partial completion (at least one competency OR goal)
      const hasAnyCompetencyReady = comProDetails?.some((c) => c?.[completionFlag]);
      const hasAnyGoalReady = fetchedObjectives?.some((g) => g?.[completionFlag]);

      if (!hasAnyCompetencyReady && !hasAnyGoalReady) {
        dispatch(showToast({
          message: `Please provide feedback on at least one competency or goal for ${nextQuarter.periodName}.`,
          type: ToasterReduxType.ERROR
        }));
        return false;
      }

      return true;
    }

    // For reporting manager, require ALL competencies and goals to be completed
    const allCompetenciesReady = comProDetails?.length > 0
    && comProDetails.every((c) => c?.[completionFlag]);
    const allGoalsReady = fetchedObjectives?.length > 0
    && fetchedObjectives.every((g) => g?.[completionFlag]);

    if (!allCompetenciesReady && !allGoalsReady) {
      dispatch(showToast({
        message: `All competency & goal performance details must be completed for ${nextQuarter.periodName}.`,
        type: ToasterReduxType.ERROR
      }));
      return false;
    }

    if (!allCompetenciesReady) {
      dispatch(showToast({
        message: `All competency performance details must be completed for ${nextQuarter.periodName}.`,
        type: ToasterReduxType.ERROR
      }));
      return false;
    }

    if (!allGoalsReady) {
      dispatch(showToast({
        message: `All goal performance details must be completed for ${nextQuarter.periodName}.`,
        type: ToasterReduxType.ERROR
      }));
      return false;
    }

    return true;
  };

  const isAtleastOneMgrCompetencyReviewed = useMemo(
    () => comProDetails?.some((c) => c?.isMgrReviewedQuarter),
    [comProDetails]
  );

  const isAtleastOneMgrGoalReviewed = useMemo(
    () => fetchedObjectives?.some((g) => g?.isMgrReviewedQuarter),
    [fetchedObjectives]
  );

  return {
    nextQuarter,
    isAtleastOneMgrCompetencyReviewed,
    isAtleastOneMgrGoalReviewed,
    validateQuarterReadiness
  };
}

export default useQuarterValidation;
