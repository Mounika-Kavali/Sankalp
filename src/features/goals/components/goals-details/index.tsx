import { useState } from "react";
import { useParams } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import { Tab } from "@/features/dashboard/Dashboard.types";
import DashboardTabs from "@/features/dashboard/DashboardTabs";
import CommentDialog from "./components/CommentDialog";
import GoalsHeaderIndex from "./components/goalsHeader";
import Icon from "@/components/icons/Icon";
import useCurrentAppraisalQuarter from "@/hooks/useCurrentAppraisalQuarter";
import useQuarterValidation from "@/hooks/useQuarterValidation";
import { useDetailedGoalsActions, useDetailedGoalsData } from "./goalsDetails.hooks";
import SummaryTabIndex from "./components/summary-tab";
import ObjectivesTabIndex from "./components/objectives-tab";
import CompetenciesTabIndex from "./components/competencies-tab";

export default function GoalsDetailsIndex() {
  const {
    appraisalId, sharedReviewId
  } = useParams<{ appraisalId: string, sharedReviewId: string }>();

  // This line has been removed as it was the source of the issue.
  // const loginId = localStorage?.getItem(EMPLOYEEID) || '';

  const safeAppraisalId: string = appraisalId ?? '';
  const safeSharedReviewId: string = sharedReviewId ?? '';

  const empCurrentAppraisalQuarter = useCurrentAppraisalQuarter();
  const {
    nextQuarter, isAtleastOneMgrCompetencyReviewed,
    isAtleastOneMgrGoalReviewed, validateQuarterReadiness
  } = useQuarterValidation();

  // The call to useDetailedGoalsData is updated, no longer passing loginId.
  const {
    empSelectedAppraisalData, fetchedObjectives, userDetails,
    empPerformanceReviewersList, getCompetencyObjectiveGoalsData
  } = useDetailedGoalsData({ empCurrentAppraisalQuarter, appraisalId: safeAppraisalId });

  const methods = useForm({ defaultValues: { competencies: [], objectives: [] } });

  const actions = useDetailedGoalsActions({
    appraisalId: safeAppraisalId,
    empSelectedAppraisalData,
    userDetails,
    fetchedObjectives,
    nextQuarter,
    isAtleastOneMgrCompetencyReviewed,
    isAtleastOneMgrGoalReviewed,
    validateQuarterReadiness,
    getCompetencyObjectiveGoalsData,
    sharedReviewId: safeSharedReviewId,
    empPerformanceReviewersList
  });

  const {
    submitToAppraiser,
    QuarterApprovalClick,
    handleStartSelfRating,
    isAtLeastOneFeedbackGiven,
    handleSubmit,
    commentDialogOpen,
    setCommentDialogOpen,
    isApproved,
    setIsApproved,
    isRejected,
    setIsRejected
  } = actions;

  const tabs: Tab[] = [
    {
      id: 1,
      label: "Summary",
      component: <SummaryTabIndex />,
      icon: <Icon name="summaryIcon" fontSize="small" />
    },
    {
      id: 2,
      label: "Competencies",
      component: <CompetenciesTabIndex />,
      icon: <Icon name="MainDachIcon" fontSize="small" />
    },
    {
      id: 3,
      label: "Goals",
      component: <ObjectivesTabIndex />,
      icon: <Icon name="listIcon" fontSize="small" />
    }
  ];

  const [selectedTab, setSelectedTab] = useState<Tab>(tabs[0]);

  const handleTabClick = (tab: Tab) => setSelectedTab(tab);

  return (
    <FormProvider {...methods}>
      <GoalsHeaderIndex
        onSubmitToAppraiser={submitToAppraiser}
        onApproveClick={() => { setIsApproved(true); setCommentDialogOpen(true); }}
        onQuarterApproveClick={QuarterApprovalClick}
        onRejectClick={() => { setIsRejected(true); setCommentDialogOpen(true); }}
        nextQuarterForApproval={nextQuarter}
        onStartSelfRating={handleStartSelfRating}
        isAtLeastOneFeedbackGiven={isAtLeastOneFeedbackGiven}
        onShareRatingsClick={(isFeedbackSkipped = false) => {
          setIsRejected(false);
          setIsApproved(false);
          if (isFeedbackSkipped || validateQuarterReadiness('isMgrReviewedQuarter', 'approval')) {
            setCommentDialogOpen(true);
          }
        }}
      />

      <DashboardTabs
        tabs={tabs}
        onTabClick={handleTabClick}
        selectedTabId={selectedTab.id ?? 0}
      />
      <div style={{ marginTop: "20px" }}>{selectedTab.component}</div>

      <CommentDialog
        open={commentDialogOpen}
        onClose={() => { setCommentDialogOpen(false); setIsApproved(false); setIsRejected(false); }}
        isAtLeastOneFeedbackGiven={isAtLeastOneFeedbackGiven}
        onSubmit={handleSubmit}
        isApproved={isApproved}
        isRejected={isRejected}
      />
    </FormProvider>
  );
}
