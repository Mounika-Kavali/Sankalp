/* eslint-disable no-shadow */
import {
  useEffect,
  useCallback,
  useState,
  useMemo,
  ChangeEvent,
  SyntheticEvent
} from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppDispatch, useAppSelector } from "@/store";
import {
  selectSelectedAppraisalData,
  selectAppraisalLoading,
  selectOverallRatingsData,
  selectReviewPeriods,
  selectQuartersApprovedByManager,
  selectEmpPerformanceReviewersList
} from "@/slices/appraisal/appraisalSelectors";
import { selectAllObjectives } from "@/slices/objective/objectiveSelectors";
import { selectUserData } from "@/slices/userDetails/userDetailsSelectors";
import { selectAllEmployees, selectEmployeeDetailsLoading } from "@/slices/employeeDetails/employeeSelectors";

import useToaster from "@/hooks/useToaster";
import createLogger from "@/utils/logger";
import paths from "@/paths";
import useAppNavigation from "@/hooks/useAppNavigation";

import { ToasterReduxType } from "@/constants/enum";
import { createItems } from "@/controllers/ApiController";
import {
  appraisalQuarterApprovalAPI,
  appraisalSubmissionAPI
} from "@/constants/APIs";
import { showToast } from "@/slices/toaster/toasterSlice";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants/messages";

import {
  clearSelectedAppraisalDetail,
  createSharedReviewAction,
  fetchAppraisalCommentsAction,
  fetchAppraisalDetailsAction,
  fetchOverallPerformanceRatingsAction,
  fetchReviewersByAppraisalIdAction,
  fetchReviewPeriodsAction,
  submitSharedReviewAction
} from "@/slices/appraisal";
import { fetchAllCompetencyRelatedDataAction } from "@/slices/competency";
import { fetchObjectivesAction } from "@/slices/objective";
import {
  fetchAllEmpDetailsAction,
  IEmployeeDetails
} from "@/slices/employeeDetails";
import {
  GOALS_TOAST_MESSAGES,
  STAGES,
  TRANSITION_TEMPLATES
} from "./goalsDetails.constants";
import {
  CommentDialogProps,
  DetailedGoalsActionProps,
  DetailedGoalsDataProps,
  SharePerformanceModalProps,
  StageTransitionMetaProps
} from "./goalsDetails.types";
import {
  internalCommentSchema,
  InternalCommentSchema
} from "@/utils/validations/internalCommentValidation";
import { EMPLOYEEID } from "@/constants/key-names";
import { getItemFromStorage } from "@/utils/browserStorage";
import AuditDetails from "@/components/AuditDetails";
import { ISharePerformanceData, ReviewPeriod } from "@/interfaces/pms";

export const useDetailedGoalsData = ({
  empCurrentAppraisalQuarter,
  appraisalId
}: Omit<DetailedGoalsDataProps, "loginId">) => {
  const dispatch: AppDispatch = useDispatch();
  const loginId = localStorage.getItem(EMPLOYEEID) || '';

  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);
  const fetchedObjectives = useAppSelector(selectAllObjectives);
  const empPerformanceReviewersList = useAppSelector(selectEmpPerformanceReviewersList);
  const userDetails = useAppSelector(selectUserData);

  // Fetch appraisal details first using the ID from the URL
  useEffect(() => {
    if (appraisalId) {
      dispatch(fetchAppraisalDetailsAction(appraisalId));
      dispatch(fetchOverallPerformanceRatingsAction(appraisalId));
    }
    return () => {
      dispatch(clearSelectedAppraisalDetail());
    };
  }, [appraisalId, dispatch]);

  const getCompetencyObjectiveGoalsData = useCallback(async () => {
    // Only fetch if we have the necessary IDs
    if (appraisalId && loginId && empCurrentAppraisalQuarter?.reviewPeriodId) {
      const params = {
        employeeId: loginId,
        reviewPeriodId: empCurrentAppraisalQuarter.reviewPeriodId
      };
      dispatch(fetchAllCompetencyRelatedDataAction(appraisalId, params));
      dispatch(fetchObjectivesAction(appraisalId, params));
    }
  }, [
    appraisalId,
    loginId,
    empCurrentAppraisalQuarter?.reviewPeriodId,
    dispatch
  ]);

  // Effect to run the fetch function once the targetEmployeeId is available
  useEffect(() => {
    getCompetencyObjectiveGoalsData();
  }, [getCompetencyObjectiveGoalsData]);

  useEffect(() => {
    if (empSelectedAppraisalData?.appraisalCycleId) {
      dispatch(
        fetchReviewPeriodsAction(empSelectedAppraisalData?.appraisalCycleId)
      );
    }
  }, [empSelectedAppraisalData?.appraisalCycleId, dispatch]);

  return {
    empSelectedAppraisalData,
    fetchedObjectives,
    userDetails,
    empPerformanceReviewersList,
    getCompetencyObjectiveGoalsData
  };
};

export const useDetailedGoalsActions = ({
  appraisalId,
  sharedReviewId,
  empSelectedAppraisalData,
  empPerformanceReviewersList,
  fetchedObjectives,
  userDetails,
  nextQuarter,
  isAtleastOneMgrCompetencyReviewed,
  isAtleastOneMgrGoalReviewed,
  validateQuarterReadiness,
  getCompetencyObjectiveGoalsData
}: DetailedGoalsActionProps) => {
  const dispatch: AppDispatch = useDispatch();
  const { navigateTo } = useAppNavigation();
  const { showToast } = useToaster();
  const logger = createLogger("GOALS_ACTION_HOOK");

  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [isRejected, setIsRejected] = useState(false);
  const [isAtLeastOneFeedbackGiven, setIsAtLeastOneFeedbackGiven] = useState(false);

  useEffect(() => {
    if (empSelectedAppraisalData?.appraisalStatusStage === 6) {
      const result = isAtleastOneMgrCompetencyReviewed || isAtleastOneMgrGoalReviewed;
      setIsAtLeastOneFeedbackGiven(result);
    }
  }, [
    empSelectedAppraisalData?.appraisalStatusStage,
    isAtleastOneMgrCompetencyReviewed,
    isAtleastOneMgrGoalReviewed
  ]);

  const showToastAndRefresh = async (
    message: string,
    type: ToasterReduxType
  ) => {
    showToast(message, type);
    // Refresh the appraisal details after showing the toast
    dispatch(fetchAppraisalDetailsAction(appraisalId ?? ""));
    if (type === ToasterReduxType.SUCCESS) {
      dispatch(fetchAppraisalCommentsAction(appraisalId ?? ""));
      dispatch(fetchOverallPerformanceRatingsAction(appraisalId ?? ""));
      await getCompetencyObjectiveGoalsData();
    }
  };

  const handleStageTransition = async (
    params: Record<string, unknown>,
    successMessage: string,
    errorMessage: string
  ) => {
    try {
      const res = await createItems(
        `${appraisalSubmissionAPI}/${appraisalId}`,
        params
      );
      if (res) {
        await showToastAndRefresh(successMessage, ToasterReduxType.SUCCESS);
      }
    } catch (err) {
      logger.error("Error in stage transition", err);
      showToast(errorMessage, ToasterReduxType.ERROR);
    }
  };

  const submitToAppraiser = useCallback(async () => {
    if (empSelectedAppraisalData?.appraisalStatusStage === 1) {
      const hasNoProficiencies = empSelectedAppraisalData?.improvements?.length === 0;
      const hasNoObjectives = fetchedObjectives?.length === 0;
      if (hasNoProficiencies && hasNoObjectives) {
        showToast(
          GOALS_TOAST_MESSAGES.EMPTY_PROFICIENCIES_AND_OBJECTIVES,
          ToasterReduxType.ERROR
        );
        return;
      }
      if (hasNoProficiencies) {
        showToast(
          GOALS_TOAST_MESSAGES.EMPTY_PROFICIENCIES,
          ToasterReduxType.ERROR
        );
        return;
      }
      if (hasNoObjectives) {
        showToast(
          GOALS_TOAST_MESSAGES.EMPTY_OBJECTIVES,
          ToasterReduxType.ERROR
        );
        return;
      }
      setCommentDialogOpen(true);
    }
    if (
      empSelectedAppraisalData?.appraisalStatusStage === 5
      && validateQuarterReadiness("isEmpSubmittedQuarter", "Submission")
    ) {
      setCommentDialogOpen(true);
    }
  }, [empSelectedAppraisalData, fetchedObjectives, validateQuarterReadiness]);

  const QuarterApprovalClick = () => {
    const pendingReviewers = empPerformanceReviewersList?.filter(
      (reviewer) => !reviewer.isSubmitted && !reviewer.isCancelled
    ) || [];

    if (pendingReviewers.length > 0) {
      showToast(
        GOALS_TOAST_MESSAGES.REVIEW_PENDING(pendingReviewers.length),
        ToasterReduxType.ERROR
      );
      return;
    }
    if (validateQuarterReadiness("isMgrReviewedQuarter", "approval")) {
      setIsApproved(false);
      setIsRejected(false);
      setCommentDialogOpen(true);
    }
  };

  const handleQuarterApproval = async (comments: string, ratings: number) => {
    if (!nextQuarter) return;

    try {
      const quarterParams = {
        appraisalId,
        reviewPeriodId: nextQuarter.reviewPeriodId
      };
      const quarterRes = await createItems(
        appraisalQuarterApprovalAPI,
        quarterParams
      );

      if (quarterRes) {
        const stageTransitionParams = {
          assignedBy: userDetails?.employeeId,
          assignedTo: empSelectedAppraisalData?.employeeId,
          statusId: 5,
          comments,
          ratings,
          reviewPeriodId: nextQuarter.reviewPeriodId,
          isReportingManager: true,
          isEmployee: false,
          isAcceptDisabled: false
        };
        await handleStageTransition(
          stageTransitionParams,
          `Successfully Approved ${nextQuarter.periodName} Competencies and Goals.`,
          ERROR_MESSAGES.APPROVE(nextQuarter.periodName)
        );
      }
    } catch (err) {
      logger.error("Error approving quarter", err);
      showToast(
        ERROR_MESSAGES.APPROVE("Performance Quarter"),
        ToasterReduxType.ERROR
      );
    }
  };

  const handleStartSelfRating = () => {
    setIsApproved(false);
    setIsRejected(false);
    setCommentDialogOpen(true);
  };

  const getMessageKey = (
    stageId: number,
    approved: boolean,
    rejected: boolean
  ) => {
    if (approved) return stageId === 3 || stageId === 7 ? "ACCEPT" : "APPROVE";
    if (rejected) return stageId === 3 ? "RESUBMIT" : "REJECT";
    return "SUBMIT";
  };

  function getStatusId(
    stageId: number,
    isManagerAction: boolean,
    isApproved: boolean,
    isRejected: boolean
  ) {
    if (isManagerAction) {
      return isApproved ? stageId + 1 : stageId - 1;
    }

    if (stageId === 3) {
      return isRejected ? stageId - 1 : stageId + 1;
    }

    return stageId + 1;
  }

  function getActionType(
    stageId: number,
    isManagerAction: boolean,
    isApproved: boolean,
    isRejected: boolean
  ): "submit" | "approve" | "reject" {
    if (isManagerAction) {
      return isApproved ? "approve" : "reject";
    }

    if (stageId === 3) {
      return isRejected ? "reject" : "approve";
    }

    return "submit";
  }

  const getStageTransitionMeta = ({
    stageId,
    isManagerAction,
    isApproved,
    isRejected,
    empSelectedAppraisalData,
    userDetails,
    ratings,
    nextQuarter
  }: StageTransitionMetaProps) => {
    const additionalFields: { isApproved?: boolean; isRejected?: boolean } = {};
    const specialParams = stageId === 5 && ratings && nextQuarter
      ? {
        ratings,
        reviewPeriodId: nextQuarter.reviewPeriodId,
        isReportingManager: false,
        isEmployee: true
      }
      : {};

    const assignedTo = isManagerAction
      ? empSelectedAppraisalData?.employeeId
      : userDetails?.managerId;

    const statusId = getStatusId(
      stageId,
      isManagerAction,
      isApproved,
      isRejected
    );
    const actionType = getActionType(
      stageId,
      isManagerAction,
      isApproved,
      isRejected
    );

    if (isManagerAction || stageId < 2) {
      Object.assign(additionalFields, { isApproved, isRejected });
    }

    return {
      assignedTo,
      statusId,
      actionType,
      additionalFields,
      specialParams
    };
  };

  const handleSubmit = async (comments: string, ratings?: number) => {
    const stageId = empSelectedAppraisalData?.appraisalStatusStage;
    if (!stageId) return;

    const successMsgKey = getMessageKey(stageId, isApproved, isRejected);
    const errorMsgKey = successMsgKey;

    if (stageId === 4) {
      await handleStageTransition(
        {
          assignedBy: userDetails?.employeeId,
          assignedTo: userDetails?.managerId,
          statusId: 5,
          comments,
          isAcceptDisabled: false,
          templateName: TRANSITION_TEMPLATES[4]?.submit,
          goalCycleName: empSelectedAppraisalData?.appraisalCycles,
          previousStage: STAGES.find((s) => s.id === 4)?.name,
          newStage: STAGES.find((s) => s.id === 5)?.name
        },
        SUCCESS_MESSAGES.SUBMIT("Self Rating"),
        ERROR_MESSAGES.CREATE("Self Rating")
      );
      return;
    }

    if (stageId === 6 && comments && nextQuarter) {
      if (sharedReviewId) {
        const result = await dispatch(
          submitSharedReviewAction({
            appraisalId,
            sharedReviewId,
            comments,
            assignedBy: userDetails?.employeeId,
            ratings,
            reviewPeriodId: nextQuarter.reviewPeriodId
          })
        );
        if (result.type.endsWith('/fulfilled')) navigateTo(paths.sharedReviews);
      } else if (ratings) {
        await handleQuarterApproval(comments, ratings);
      }
      return;
    }

    const isManagerAction = stageId % 2 === 0;
    const {
      assignedTo,
      statusId,
      actionType,
      additionalFields,
      specialParams
    } = getStageTransitionMeta({
      stageId,
      isManagerAction,
      isApproved,
      isRejected,
      empSelectedAppraisalData,
      userDetails,
      ratings,
      nextQuarter
    });

    const params = {
      assignedBy: userDetails?.employeeId,
      comments,
      ratings,
      isAcceptDisabled: false,
      ...specialParams,
      assignedTo,
      statusId,
      ...additionalFields,
      templateName: TRANSITION_TEMPLATES[stageId]?.[actionType],
      goalCycleName: empSelectedAppraisalData?.appraisalCycles,
      previousStage: STAGES.find((s) => s.id === stageId)?.name,
      newStage: STAGES.find((s) => s.id === statusId)?.name
    };

    await handleStageTransition(
      params,
      SUCCESS_MESSAGES[successMsgKey]("Competencies & Goals"),
      ERROR_MESSAGES[errorMsgKey]("Competencies & Goals")
    );
  };

  return {
    commentDialogOpen,
    setCommentDialogOpen,
    isApproved,
    setIsApproved,
    isRejected,
    setIsRejected,
    submitToAppraiser,
    QuarterApprovalClick,
    isAtLeastOneFeedbackGiven,
    handleSubmit,
    handleQuarterApproval,
    handleStartSelfRating
  };
};

export const useCommentDialogLogic = ({
  open,
  onClose,
  isAtLeastOneFeedbackGiven,
  onSubmit,
  isApproved,
  isRejected
}: CommentDialogProps) => {
  const { currentPath } = useAppNavigation();
  const loading = useAppSelector(selectAppraisalLoading);
  const appraisalData = useAppSelector(selectSelectedAppraisalData);
  const stageId = appraisalData?.appraisalStatusStage;

  const isSharedEmployeeAppraisalForm = currentPath.includes(
    "/shared_employee_goal_form/"
  );
  const isRatingFieldRequired = stageId === 5 || (stageId === 6 && isAtLeastOneFeedbackGiven);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid }
  } = useForm<InternalCommentSchema>({
    resolver: zodResolver(
      internalCommentSchema(
        isRatingFieldRequired && !isSharedEmployeeAppraisalForm
      )
    ),
    mode: "onChange",
    defaultValues: {
      comment: "",
      overallRating: undefined
    }
  });

  useEffect(() => {
    if (open) {
      reset({
        comment: "",
        overallRating: undefined
      });
    }
  }, [open, reset]);

  const onValidSubmit = async (data: InternalCommentSchema) => {
    const rating = data.overallRating
      ? parseInt(data.overallRating, 10)
      : undefined;

    await onSubmit?.(data.comment.trim(), rating);
    reset();
    onClose();
  };

  const handleCancel = () => {
    reset();
    onClose();
  };

  const dialogTitle = useMemo(() => {
    if (isApproved) {
      return stageId === 2 || stageId === 6 ? "Approve Goals" : "Accept Goals";
    }
    if (isRejected) {
      return stageId === 2 ? "Reject Goals" : "Resubmit Goals";
    }
    return "Add Comment";
  }, [isApproved, isRejected, stageId]);

  return {
    control,
    handleSubmit,
    isValid,
    loading,
    dialogTitle,
    handleCancel,
    onValidSubmit,
    isRatingFieldRequired,
    isSharedEmployeeAppraisalForm
  };
};

export const useEvaluatedPerformanceDisplay = () => {
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);

  const fromFifthStage = (empSelectedAppraisalData?.appraisalStatusStage ?? 0) >= 5;

  return { fromFifthStage };
};

export const useSharePerformanceLogic = ({
  open,
  onClose,
  currentReviewPeriodId
}: SharePerformanceModalProps) => {
  const dispatch: AppDispatch = useDispatch();
  const logger = createLogger("SHARE_PERFORMANCE_MODAL_HOOK");

  const allEmployee = useAppSelector(selectAllEmployees);
  const isLoading = useAppSelector(selectEmployeeDetailsLoading);
  const empPerformanceReviewersList = useAppSelector(selectEmpPerformanceReviewersList);
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);

  const empId = getItemFromStorage(EMPLOYEEID) || "";

  const [selectedReviewers, setSelectedReviewers] = useState<
    IEmployeeDetails[]
  >([]);
  const [comment, setComment] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState<
    IEmployeeDetails[]
  >([]);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    const params: Record<string, string> = {
      employeeId: empId || "",
      getAllRecords: "true"
    };
    const searchParams = new URLSearchParams(params);
    dispatch(fetchAllEmpDetailsAction(searchParams?.toString()));
  }, [dispatch]);

  const getAlreadyInvitedEmployeeIds = useMemo(() => {
    if (
      !empPerformanceReviewersList
      || !Array.isArray(empPerformanceReviewersList)
    ) return [];
    return empPerformanceReviewersList
      .filter((reviewer) => reviewer?.periodId === currentReviewPeriodId)
      .map((reviewer) => reviewer?.invitedManager?.employeeId)
      .filter(Boolean);
  }, [empPerformanceReviewersList, currentReviewPeriodId]);

  useEffect(() => {
    if (!allEmployee || !Array.isArray(allEmployee)) {
      setFilteredEmployees([]);
      return;
    }

    const filterTimeout = setTimeout(() => {
      // Only show options when user is searching
      if (!searchTerm.trim()) {
        setFilteredEmployees([]);
        return;
      }

      const alreadyInvitedIds = getAlreadyInvitedEmployeeIds;
      const managerId = empSelectedAppraisalData?.managerId;

      const filtered = allEmployee.filter((employee: IEmployeeDetails) => {
        // Exclude already invited employees and manager
        if (
          alreadyInvitedIds.includes(employee.employeeId)
          || employee.employeeId === managerId
        ) {
          return false;
        }

        const searchLower = searchTerm.toLowerCase();
        return (
          employee?.firstName?.toLowerCase().includes(searchLower)
          || employee?.lastName?.toLowerCase().includes(searchLower)
          || employee?.employeeNumber?.includes(searchTerm)
          || employee?.email?.toLowerCase().includes(searchLower)
        );
      });
      setFilteredEmployees(filtered);
    }, 300);

    // eslint-disable-next-line consistent-return
    return () => {
      clearTimeout(filterTimeout);
    };
  }, [
    allEmployee,
    searchTerm,
    getAlreadyInvitedEmployeeIds,
    empSelectedAppraisalData
  ]);

  useEffect(() => {
    if (open) {
      setFilteredEmployees([]);
      setSearchTerm("");
    }
  }, [open]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleCommentChange = (event: ChangeEvent<HTMLInputElement>) => {
    setComment(event.target.value);
  };

  const handleReviewerSelect = (
    _event: SyntheticEvent,
    newValue: IEmployeeDetails[]
  ) => {
    setSelectedReviewers(newValue);
  };

  const resetState = () => {
    setSelectedReviewers([]);
    setComment("");
    setSearchTerm("");
    setFilteredEmployees([]);
  };

  const handleShare = async () => {
    setIsSharing(true);
    try {
      const auditDetailsObj = await AuditDetails(empId, false);
      const payload: ISharePerformanceData = {
        appraisalId: empSelectedAppraisalData?.empAppraisalRequestId || "",
        reviewPeriodId: currentReviewPeriodId,
        employeeName: empSelectedAppraisalData?.displayName || "",
        reportingManagerName: empSelectedAppraisalData?.manager || "",
        comments: comment.trim(),
        portalUrl: window.location.href,
        reviewers: selectedReviewers.map((emp) => ({
          reviewerId: emp.employeeId,
          reviewerName: emp.fullName || emp.displayName,
          email: emp.email
        })),
        createdBy: auditDetailsObj.createdBy ?? "",
        createdIp: auditDetailsObj.createdIp ?? "",
        modifiedBy: auditDetailsObj.modifiedBy ?? "",
        modifiedIp: auditDetailsObj.modifiedIp ?? ""
      };
      await dispatch(createSharedReviewAction(payload));
      resetState();
      await dispatch(
        fetchReviewersByAppraisalIdAction(
          empSelectedAppraisalData?.empAppraisalRequestId || ""
        )
      );
      onClose();
    } catch (error) {
      logger.error("Error sharing performance review:", error);
      dispatch(
        showToast({
          message: ERROR_MESSAGES.SHARE("employee performance for review"),
          type: ToasterReduxType.ERROR
        })
      );
    } finally {
      setIsSharing(false);
    }
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const isShareDisabled = isSharing || selectedReviewers.length === 0 || !comment.trim();
  const getAlreadyInvitedCount = () => getAlreadyInvitedEmployeeIds.length;

  return {
    selectedReviewers,
    comment,
    searchTerm,
    filteredEmployees,
    isLoading,
    isSharing,
    isShareDisabled,
    getAlreadyInvitedCount,
    handleSearchChange,
    handleCommentChange,
    handleShare,
    handleClose,
    handleReviewerSelect
  };
};

export function useCurrentEditableQuarterId(
  reviewPeriods: ReviewPeriod[] | undefined,
  quartersApprovedByManager:
    | {
        reviewPeriodId: string;
        acceptanceOfAppraisal: string;
      }[]
    | undefined
): string | null {
  if (!reviewPeriods || reviewPeriods.length === 0) return null;

  let lastAcceptedIndex = -1;

  for (let i = 0; i < reviewPeriods.length; i += 1) {
    const period = reviewPeriods[i];
    const approval = quartersApprovedByManager?.find(
      (q) => q.reviewPeriodId === period.reviewPeriodId
        && q.acceptanceOfAppraisal === "Accepted"
    );

    if (approval) lastAcceptedIndex = i;
  }

  // Get the next editable quarter after the last accepted one
  const nextEditableIndex = lastAcceptedIndex + 1;
  if (nextEditableIndex < reviewPeriods.length) {
    return reviewPeriods[nextEditableIndex].reviewPeriodId;
  }

  // Fallback: If none accepted, return the first one
  return reviewPeriods.length > 0 ? reviewPeriods[0].reviewPeriodId : null;
}

export const useQuarterAccess = () => {
  const reviewPeriods = useAppSelector(selectReviewPeriods);
  const quartersApprovedByManager = useAppSelector(selectQuartersApprovedByManager);

  const isQuarterAccessible = (quarterIndex: number): boolean => {
    if (quarterIndex === 0) return true;

    for (let i = 0; i < quarterIndex; i += 1) {
      const prevReviewPeriodId = reviewPeriods[i]?.reviewPeriodId;
      const isAccepted = quartersApprovedByManager.some(
        (q) => q.reviewPeriodId === prevReviewPeriodId
          && q.acceptanceOfAppraisal === "Accepted"
      );
      if (!isAccepted) return false;
    }
    return true;
  };

  return isQuarterAccessible;
};
