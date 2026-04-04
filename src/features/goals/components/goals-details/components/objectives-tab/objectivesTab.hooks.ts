/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  useCallback, useEffect, useMemo, useState
} from "react";
import { FieldErrors, useForm } from "react-hook-form";
import dayjs from "dayjs";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { IObjectiveQuarterlyData, ReviewPeriod } from "@/interfaces/pms";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants/messages";
import {
  createObjectivePerformanceAction,
  createObjectivePerformanceReviewAction,
  fetchObjectivePerformanceEvaluationAction,
  fetchObjectivesAction,
  updateObjectivePerformanceAction,
  updateObjectivePerformanceReviewAction
} from "@/slices/objective";
import { IObjectiveData } from "@/interfaces/objectInterface";
import {
  objectiveSchema,
  objFormResolvers
} from "@/utils/validations/objectiveValidations";
import createLogger from "@/utils/logger";
import useToaster from "@/hooks/useToaster";
import { AppDispatch, useAppSelector } from "@/store";
import useAppNavigation from "@/hooks/useAppNavigation";
import useCurrentAppraisalQuarter from "@/hooks/useCurrentAppraisalQuarter";
import { ObjectiveFormProps, ObjAccordionProps, Objective } from "./objectivesTab.types";
import { DEFAULT_OBJ_FORM_VALUES } from "./objectivesTab.constants";
import { createItems, deleteItems } from "@/controllers/ApiController";
import { appraisalObjGoalAPI } from "@/constants/APIs";
import { EMPLOYEEID } from "@/constants/key-names";
import AuditDetails from "@/components/AuditDetails";
import { setCompetencyUpdateStatus } from "@/slices/appraisal/appraisalButtonSlice";
import { useQuarterAccess } from "../../goalsDetails.hooks";
import {
  selectSelectedAppraisalData,
  selectReviewPeriods,
  selectQuartersApprovedByManager
} from "@/slices/appraisal/appraisalSelectors";
import { selectAllObjectives, selectSelectedObjData } from "@/slices/objective/objectiveSelectors";
import { selectEmployeeId } from "@/slices/userDetails/userDetailsSelectors";

export const useObjectivesIndex = () => {
  const dispatch: AppDispatch = useDispatch();
  const { appraisalId } = useParams<{ appraisalId: string }>();
  const { currentPath } = useAppNavigation();
  const { showToast } = useToaster();
  const logger = createLogger("OBJECTIVES_INDEX_HOOK");

  const fetchedObjectives = useAppSelector(selectAllObjectives);
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);

  const [addWindow, setAddWindow] = useState(false);
  const [expandedAccordionIds, setExpandedAccordionIds] = useState<string[]>([]);
  const [allExpanded, setAllExpanded] = useState<boolean>(true);
  const [confirmDeleteModal, setConfirmDeleteModal] = useState(false);
  const [objectiveToDelete, setObjectiveToDelete] = useState<string | null>(null);

  const empCurrentAppraisalQuarter = useCurrentAppraisalQuarter();
  const loginId = localStorage?.getItem(EMPLOYEEID) || '';

  const isUserEmployee = useMemo(() => !currentPath.includes('/employee_goal_form/'), [currentPath]);
  const isUserSharedManager = useMemo(() => currentPath.includes('/shared_employee_goal_form/'), [currentPath]);

  const disableObjectiveActions = useMemo(
    () => (isUserEmployee && empSelectedAppraisalData?.appraisalStatusStage === 2)
        || (!isUserEmployee && (empSelectedAppraisalData?.appraisalStatusStage === 3
            || empSelectedAppraisalData?.appraisalStatusStage === 1)),
    [isUserEmployee, empSelectedAppraisalData]
  );

  const disableObjectiveEditing = useMemo(
    () => (isUserEmployee && empSelectedAppraisalData?.appraisalStatusStage === 2)
        || ((empSelectedAppraisalData?.appraisalStatusStage ?? 0) >= 4)
        || (!isUserEmployee && (empSelectedAppraisalData?.appraisalStatusStage === 3
            || empSelectedAppraisalData?.appraisalStatusStage === 1)),
    [isUserEmployee, empSelectedAppraisalData]
  );

  const fetchObjectives = useCallback(async () => {
    if (appraisalId && loginId) {
      const queryParams = {
        employeeId: loginId,
        reviewPeriodId: empCurrentAppraisalQuarter?.reviewPeriodId ?? ''
      };
      dispatch(fetchObjectivesAction(appraisalId, queryParams));
    }
  }, [appraisalId, loginId, empCurrentAppraisalQuarter, dispatch]);

  useEffect(() => {
    fetchObjectives();
  }, [fetchObjectives]);

  useEffect(() => {
    if (fetchedObjectives?.length > 0) {
      const allIds = fetchedObjectives.map((obj) => obj.empAppObjMappingId)
        .filter((id): id is string => id !== undefined);
      setExpandedAccordionIds(allIds);
      setAllExpanded(true);
    }
  }, [fetchedObjectives]);

  const handleAddObjective = useCallback(() => {
    setAddWindow((prev) => !prev);
  }, []);

  const handleSuccess = useCallback((message: string) => async () => {
    await fetchObjectives();
    showToast(message, 'success');
  }, [fetchObjectives, showToast]);

  const handleFail = useCallback((errorMessage: string) => {
    showToast(errorMessage, 'error');
  }, [showToast]);

  const handleDeleteClick = useCallback((empAppObjMappingId: string) => {
    setObjectiveToDelete(empAppObjMappingId);
    setConfirmDeleteModal(true);
  }, []);

  const closeConfirmModal = useCallback(() => {
    setConfirmDeleteModal(false);
    setObjectiveToDelete(null);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (objectiveToDelete) {
      try {
        await deleteItems(`${appraisalObjGoalAPI}/${objectiveToDelete}`);
        showToast(SUCCESS_MESSAGES.DELETE('Goal'), 'warning');
        await fetchObjectives();
      } catch (error) {
        logger.error("Error deleting objective:", error);
        showToast(ERROR_MESSAGES.DELETE('Goal'), 'error');
      } finally {
        closeConfirmModal();
      }
    }
  }, [objectiveToDelete, fetchObjectives, showToast, closeConfirmModal]);

  const toggleAllAccordions = useCallback(() => {
    const newExpandedState = !allExpanded;
    setAllExpanded(newExpandedState);

    if (newExpandedState) {
      const allIds = fetchedObjectives.map((obj) => obj.empAppObjMappingId)
        .filter((id): id is string => id !== undefined);
      setExpandedAccordionIds(allIds);
    } else {
      setExpandedAccordionIds([]);
    }
  }, [allExpanded, fetchedObjectives]);

  const isObjQuarterPending = useCallback((item: Objective): boolean => {
    const stageId = empSelectedAppraisalData?.appraisalStatusStage;
    if (stageId === 6 && (!isUserEmployee || isUserSharedManager)) {
      return item?.isMgrReviewedQuarter === false;
    }
    if (stageId === 5 && isUserEmployee) {
      return item?.isEmpSubmittedQuarter === false;
    }
    return false;
  }, [empSelectedAppraisalData, isUserEmployee, isUserSharedManager]);

  const handleAccordionToggle = useCallback((id: string | undefined, expanded: boolean) => {
    if (!id) return;
    setExpandedAccordionIds((prevIds) => {
      const newIds = expanded ? [...prevIds, id] : prevIds.filter((prevId) => prevId !== id);

      // Update allExpanded state based on whether all accordions are expanded
      const totalAccordions = fetchedObjectives?.length || 0;
      setAllExpanded(newIds.length === totalAccordions);

      return newIds;
    });
  }, [fetchedObjectives]);

  return {
    addWindow,
    fetchedObjectives,
    appraisalId,
    disableObjectiveActions,
    disableObjectiveEditing,
    allExpanded,
    toggleAllAccordions,
    handleAddObjective,
    handleSuccess,
    handleFail,
    handleDeleteClick,
    confirmDeleteModal,
    closeConfirmModal,
    handleDeleteConfirm,
    isObjQuarterPending,
    handleAccordionToggle,
    expandedAccordionIds
  };
};

export const useObjAccordion = (props: ObjAccordionProps) => {
  const {
    objective,
    expanded,
    onToggle
    // appraisalId
  } = props;

  const { showToast } = useToaster();
  const dispatch: AppDispatch = useDispatch();
  const { currentPath } = useAppNavigation();
  const logger = createLogger("OBJ_ACCORDION_HOOK");

  const isSharedEmployeeAppraisalForm = currentPath.includes("/shared_employee_goal_form/");
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);
  const reviewPeriods = useAppSelector(selectReviewPeriods);
  const quartersApprovedByManager = useAppSelector(selectQuartersApprovedByManager);
  const selectedObjData = useAppSelector(selectSelectedObjData);

  const loginId = localStorage?.getItem(EMPLOYEEID) || '';
  const isHighlighted = objective.modifiedBy !== loginId && !objective?.isDefault;

  const [isEditing, setIsEditing] = useState(false);
  const [quarterlyData, setQuarterlyData] = useState<
    Record<string, IObjectiveQuarterlyData>
  >({});
  const [expandedQuarter, setExpandedQuarter] = useState<string>("");
  const [isRatingNotApplicable, setIsRatingNotApplicable] = useState<boolean>(false);

  const objData = useMemo(
    () => (objective?.empAppraisalObjectiveId
      && selectedObjData[objective?.empAppraisalObjectiveId]
      ? (selectedObjData[objective?.empAppraisalObjectiveId])
      : {}),
    [objective, selectedObjData]
  );

  const objectiveData = useMemo(
    () => (expandedQuarter
      ? objData?.[expandedQuarter] ?? ({} as IObjectiveData)
      : ({} as IObjectiveData)),
    [expandedQuarter, objData]
  );

  const appraisalStage = empSelectedAppraisalData?.appraisalStatusStage ?? 0;
  const fromFifthStage = appraisalStage >= 5;

  const formatDate = (date?: string) => (date ? dayjs(date).format("DD-MM-YYYY") : "");
  const isValidRating = (rating?: string) => rating && ["5", "4", "3", "2", "1", "0"].includes(rating);
  const getDefaultValue = (value?: string) => value ?? "";

  const getFormResolver = useCallback(() => {
    if (appraisalStage === 5) {
      return objFormResolvers[5](isRatingNotApplicable);
    }
    return objFormResolvers[appraisalStage] || objectiveSchema;
  }, [appraisalStage, isRatingNotApplicable]);

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset,
    watch
  } = useForm({
    resolver: getFormResolver(),
    defaultValues: DEFAULT_OBJ_FORM_VALUES,
    mode: "onChange"
  });

  useEffect(() => {
    if (!objective?.empAppraisalObjectiveId || !expandedQuarter) return;
    dispatch(
      fetchObjectivePerformanceEvaluationAction(
        objective.empAppraisalObjectiveId,
        expandedQuarter
      )
    );
  }, [dispatch, objective?.empAppraisalObjectiveId, expandedQuarter]);

  useEffect(() => {
    const subscription = watch((value) => {
      const watchedRating = value.rating;
      setIsRatingNotApplicable(watchedRating === "0");
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  useEffect(() => {
    if (!expandedQuarter) return;

    if (objectiveData && Object.keys(objectiveData)?.length > 0) {
      const appraiserReview = objectiveData?.appraiserReviews?.find(
        (review: { appraiserId: string; }) => review.appraiserId === loginId
      );
      const updatedData: IObjectiveQuarterlyData = {
        achievementDate: formatDate(objectiveData.achievementDate),
        howDidYouAchieve: getDefaultValue(objectiveData.howDidYouAchieve),
        whatWentWell: getDefaultValue(objectiveData.whatWentWell),
        whatCouldHaveGoneBetter: getDefaultValue(
          objectiveData.whatCouldHaveGoneBetter
        ),
        comments: getDefaultValue(objectiveData?.comments),
        rating: isValidRating(objectiveData.rating)
          ? objectiveData.rating
          : undefined,
        appraiserComments: getDefaultValue(appraiserReview?.appraiserComments),
        appraiserRating: isValidRating(appraiserReview?.appraiserRating)
          ? appraiserReview?.appraiserRating
          : undefined,
        empObjectivesCommentId: objectiveData.empObjectivesCommentId || "",
        mgrObjectivesCommentId: appraiserReview?.mgrObjectivesCommentId || "",
        reviewPeriodId: expandedQuarter
      };
      setQuarterlyData((prev: any) => ({
        ...prev,
        [expandedQuarter]: updatedData
      }));
      reset(updatedData, {
        keepErrors: false,
        keepDirty: false,
        keepTouched: false,
        keepIsValid: false
      });
    } else {
      const emptyData: IObjectiveQuarterlyData = {
        ...DEFAULT_OBJ_FORM_VALUES,
        reviewPeriodId: expandedQuarter,
        rating: (["1", "2", "3", "4", "5"].includes(DEFAULT_OBJ_FORM_VALUES.rating as string)
          ? DEFAULT_OBJ_FORM_VALUES.rating as "1" | "2" | "3" | "4" | "5"
          : undefined)
      };
      setQuarterlyData((prev) => ({ ...prev, [expandedQuarter]: emptyData }));
      reset(emptyData, {
        keepErrors: false,
        keepDirty: false,
        keepTouched: false,
        keepIsValid: false
      });
    }
  }, [
    selectedObjData,
    expandedQuarter,
    reset,
    objective.empAppraisalObjectiveId,
    loginId,
    quartersApprovedByManager
  ]);

  const handlePerformanceEvaluation = async (
    params: IObjectiveData,
    reviewPeriodId: string
  ) => {
    const performancePayload = {
      reviewPeriodId: expandedQuarter,
      employeeObjectiveDetailId: objective?.empAppraisalObjectiveId || "",
      achievementDate: params.achievementDate
        ? dayjs(params.achievementDate, "DD-MM-YYYY").format("YYYY-MM-DD")
        : "",
      comment: params.comments || "",
      rating: params.rating || "1",
      ...(isRatingNotApplicable
        ? {
          howDidYouAchieve: "",
          whatWentWell: "",
          whatCouldHaveGoneBetter: ""
        }
        : {
          howDidYouAchieve: params.howDidYouAchieve || "",
          whatWentWell: params.whatWentWell || "",
          whatCouldHaveGoneBetter: params.whatCouldHaveGoneBetter || ""
        })
    };

    try {
      if (quarterlyData[reviewPeriodId]?.empObjectivesCommentId) {
        await dispatch(
          updateObjectivePerformanceAction(
            quarterlyData[reviewPeriodId]?.empObjectivesCommentId ?? "",
            performancePayload
          )
        );
      } else {
        await dispatch(createObjectivePerformanceAction(performancePayload));
      }
    } catch (err) {
      logger.error("Error handling employee performance evaluation: ", err);
      showToast(ERROR_MESSAGES.CREATE("Goal Performance Evaluation"), "error");
    }
  };

  const handleManagerReview = async (params: any, reviewPeriodId: string) => {
    const performancePayload = {
      reviewPeriodId: expandedQuarter,
      empAppraisalObjectiveId: objective?.empAppraisalObjectiveId || "",
      comment: params.appraiserComments || "",
      rating: params.appraiserRating || "",
      isReportingMgr: !isSharedEmployeeAppraisalForm
    };

    try {
      if (quarterlyData[reviewPeriodId]?.mgrObjectivesCommentId) {
        await dispatch(
          updateObjectivePerformanceReviewAction(
            quarterlyData[reviewPeriodId].mgrObjectivesCommentId,
            performancePayload
          )
        );
      } else {
        await dispatch(
          createObjectivePerformanceReviewAction(performancePayload)
        );
      }
    } catch (err) {
      logger.error("Error handling manager review: ", err);
      showToast(ERROR_MESSAGES.CREATE("Manager Review for Goal"), "error");
    }
  };

  const onSubmit = (reviewPeriodId: string) => (data: any) => {
    if (appraisalStage === 5) {
      handlePerformanceEvaluation(data, reviewPeriodId);
    } else if (appraisalStage === 6) {
      handleManagerReview(data, reviewPeriodId);
    }
  };

  const onError = (err: FieldErrors<any>) => {
    logger.error("Obj Performance Validation Errors: ", err);

    const errorMessages: string[] = [];
    if (err.appraiserRating) {
      errorMessages.push('Appraiser Rating is required');
    }
    if (err.appraiserComments) {
      errorMessages.push('Appraiser Comments are required');
    }
    if (err.rating) {
      errorMessages.push('Rating is required');
    }
    if (err.comments) {
      errorMessages.push('Comments are required');
    }
    if (err.achievementDate) {
      errorMessages.push('Achievement Date is required');
    }
    if (err.howDidYouAchieve) {
      errorMessages.push('How Did You Achieve is required');
    }
    if (err.whatWentWell) {
      errorMessages.push('What Went Well is required');
    }
    if (err.whatCouldHaveGoneBetter) {
      errorMessages.push('What Could Have Gone Better is required');
    }

    const message = errorMessages.length > 0
      ? errorMessages.join(', ')
      : 'Please fill in all required fields';

    showToast(message, "error");
  };

  const handleFail = () => {
    showToast(ERROR_MESSAGES.UPDATE("Goal Performance"), "error");
  };

  const isQuarterAccessible = useQuarterAccess();

  const handleQuarterChange = (quarterId: string, quarterIndex: number) => (
    _: React.SyntheticEvent,
    newExpandedState: boolean
  ) => {
    if (!isQuarterAccessible(quarterIndex)) return;

    if (newExpandedState) {
      setExpandedQuarter(quarterId);
    } else if (expandedQuarter === quarterId) {
      setExpandedQuarter("");
    }
  };

  const allDefaultValues = useMemo(() => {
    const values: Record<string, any> = {};
    reviewPeriods?.forEach((quarter: ReviewPeriod) => {
      const qData = quarterlyData[quarter.reviewPeriodId];
      values[quarter.reviewPeriodId] = {
        achievementDate: qData?.achievementDate ?? null,
        howDidYouAchieve: qData?.howDidYouAchieve ?? "",
        whatWentWell: qData?.whatWentWell ?? "",
        whatCouldHaveGoneBetter: qData?.whatCouldHaveGoneBetter ?? "",
        comments: qData?.comments ?? "",
        rating: qData?.rating ?? undefined,
        appraiserComments: qData?.appraiserComments ?? "",
        appraiserRating: qData?.appraiserRating ?? undefined
      };
    });
    return values;
  }, [quarterlyData, reviewPeriods]);

  return {
    objectiveData,
    control,
    errors,
    trigger,
    setValue,
    isExpanded: expanded,
    handleToggle: onToggle,
    isHighlighted,
    isEditing,
    setIsEditing,
    handleFail,
    fromFifthStage,
    reviewPeriods,
    expandedQuarter,
    isQuarterAccessible,
    quartersApprovedByManager,
    handleQuarterChange,
    handleSubmit,
    onSubmit,
    onError,
    allDefaultValues,
    appraisalStage,
    quarterlyData
  };
};

export const useAddObjective = (props: ObjectiveFormProps) => {
  const {
    onClose, operation, onSuccess, onFail, appraisalId, objDetails, disableActions
  } = props;

  const dispatch: AppDispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const employeeId = useAppSelector(selectEmployeeId);
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);

  const isEditMode = operation === "edit";
  const logger = createLogger("ADD_OBJECTIVE_HOOK");

  const getInitialFormData = useCallback((): IObjectiveData => ({
    appraisalId,
    objectiveName: objDetails?.objectiveName ?? "",
    planOfAction: objDetails?.planOfAction ?? "",
    successCriteria: objDetails?.successCriteria ?? "",
    targetCompletionDate: objDetails?.targetCompletionDate ? dayjs(objDetails.targetCompletionDate).format("DD-MM-YYYY") : "",
    prerequisites: objDetails?.prerequisites ?? ""
  }), [appraisalId, objDetails]);

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    reset
  } = useForm({
    resolver: zodResolver(objectiveSchema),
    defaultValues: getInitialFormData(),
    mode: "onChange"
  });

  useEffect(() => {
    const fetchAuditDetails = async () => {
      try {
        const auditDetailsObj = await AuditDetails(employeeId, isEditMode);
        reset((prev) => ({ ...prev, ...auditDetailsObj }));
      } catch (err) {
        logger.error("Error fetching audit details:", err);
        onFail(ERROR_MESSAGES.UNEXPECTED_ERROR);
      }
    };

    if (employeeId) {
      fetchAuditDetails();
    }
  }, [employeeId, isEditMode, onFail, reset]);

  const handleFormSubmission = useCallback(async (data: IObjectiveData) => {
    setIsSubmitting(true);
    try {
      const params = { ...data, appraisalId };

      if (params.targetCompletionDate) {
        params.targetCompletionDate = dayjs(params.targetCompletionDate, "DD-MM-YYYY").format("YYYY-MM-DD");
      }
      if (objDetails?.empAppObjMappingId) {
        params.empAppObjMappingId = objDetails.empAppObjMappingId;
      }

      const res = await createItems(appraisalObjGoalAPI, params);
      if (res) {
        onSuccess();
        dispatch(setCompetencyUpdateStatus(true));
        onClose();
      }
    } catch (err) {
      setIsSubmitting(false);
      logger.error("Error in new goal submission:", err);
      onFail((err as Error)?.message || ERROR_MESSAGES.CREATE("New Goal"));
    }
  }, [dispatch, onClose, onFail, onSuccess, objDetails, appraisalId]);

  const onSubmit = useCallback((data: IObjectiveData) => {
    handleFormSubmission(data);
  }, [handleFormSubmission]);

  const handleValidation = useCallback(async (fieldName: string) => {
    try {
      await trigger(fieldName as any);
    } catch (error) {
      logger.error("Validation error for field:", fieldName, error);
    }
  }, [trigger]);

  const onError = useCallback((err: FieldErrors<IObjectiveData>) => {
    logger.error("Add Objective Validation Errors: ", err);
  }, []);

  return {
    control,
    handleSubmit,
    errors,
    trigger: handleValidation,
    onSubmit,
    onError,
    isSubmitting,
    empSelectedAppraisalData,
    onClose,
    disableActions,
    isEditMode
  };
};
