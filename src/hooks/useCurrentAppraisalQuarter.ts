import { useEffect, useState } from "react";
import { useAppSelector } from "../store";
import { ReviewPeriod } from "../interfaces/pms";
import { selectReviewPeriods, selectQuartersApprovedByManager } from "../slices/appraisal/appraisalSelectors";

const useCurrentAppraisalQuarter = (): ReviewPeriod | undefined => {
  const [currentQuarter, setCurrentQuarter] = useState<ReviewPeriod | undefined>(undefined);

  const reviewPeriods = useAppSelector(selectReviewPeriods);
  const quartersApprovedByManager = useAppSelector(selectQuartersApprovedByManager);

  useEffect(() => {
    const determineCurrentQuarter = () => {
      if (!reviewPeriods || reviewPeriods.length === 0) {
        setCurrentQuarter(undefined);
        return;
      }

      const approvedQuarters = quartersApprovedByManager ?? [];
      let currentReviewPeriodId = "";

      if (approvedQuarters.length > 0) {
        const notYetAcceptedQuarter = approvedQuarters.find(
          (q) => q.acceptanceOfAppraisal !== "Accepted"
        );

        if (notYetAcceptedQuarter) {
          // Use the quarter that's not yet accepted
          currentReviewPeriodId = notYetAcceptedQuarter.reviewPeriodId;
        } else {
          // All quarters are accepted, find the next available one
          const approvedIds = new Set(approvedQuarters.map((q) => q.reviewPeriodId));
          const nextAvailable = reviewPeriods.find(
            (q) => !approvedIds.has(q.reviewPeriodId)
          );
          currentReviewPeriodId = nextAvailable?.reviewPeriodId ?? "";
        }
      } else {
        // No approved quarters, use the first one
        currentReviewPeriodId = reviewPeriods[0]?.reviewPeriodId ?? "";
      }

      // Find and set the current quarter
      const foundQuarter = reviewPeriods.find(
        (q) => q.reviewPeriodId === currentReviewPeriodId
      );

      setCurrentQuarter(foundQuarter);
    };

    determineCurrentQuarter();
  }, [reviewPeriods, quartersApprovedByManager]);

  return currentQuarter;
};

export default useCurrentAppraisalQuarter;
