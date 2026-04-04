/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-shadow */
import React, {
  useCallback, useEffect, useMemo, useState
} from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  FieldErrors, useFieldArray, useForm
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SelectChangeEvent } from '@mui/material';
import { AppDispatch, useAppSelector } from '@/store';
import {
  selectSelectedAppraisalData,
  selectReviewPeriods,
  selectQuartersApprovedByManager
} from '@/slices/appraisal/appraisalSelectors';
import {
  selectComProDetails,
  selectSelectedCompetencyData,
  selectCompetencyCategories,
  selectCategoriesLoading
} from '@/slices/competency/competencySelectors';
import { selectUserData } from '@/slices/userDetails/userDetailsSelectors';
import {
  createCompetencyPerformanceAction, createCompetencyPerformanceReviewAction,
  fetchAllCompetencyRelatedDataAction, fetchCompetencyCategoriesAction,
  fetchCompetencyPerformanceEvaluationAction, updateCompetencyPerformanceAction,
  updateCompetencyPerformanceReviewAction
} from '@/slices/competency';
import useCurrentAppraisalQuarter from '@/hooks/useCurrentAppraisalQuarter';
import {
  EmpProficiencyData, ICompetencyQuarterlyData, ProficiencyData, ReviewPeriod
} from '@/interfaces/pms';
import { EMPLOYEEID } from '@/constants/key-names';
import { ComProFormValues, ControlledAccordionsType, ExtendedComProMapType } from './competenciesTab.types';
import processCompetencyData from '@/utils/dataTransformerUtils/transformCompetencyData';
import { showToast } from '@/slices/toaster/toasterSlice';
import { DEFAULT_COMP_FORM_VALUES, TOAST_MESSAGES } from './competenciesTab.constants';
import { ToasterReduxType } from '@/constants/enum';
import { fetchAppraisalDetailsAction } from '@/slices/appraisal';
import { setCompetencyUpdateStatus } from '@/slices/appraisal/appraisalButtonSlice';
import httpService from '@/services/httpService';
import createLogger from '@/utils/logger';
import useAppNavigation from '@/hooks/useAppNavigation';
import useToaster from '@/hooks/useToaster';
import { comFormResolvers, competencySchema } from '@/utils/validations/competencyValidations';
import { useCurrentEditableQuarterId, useQuarterAccess } from '../../goalsDetails.hooks';
import { ERROR_MESSAGES } from '@/constants/messages';

export const useCompetencyAccordionState = (
  initialList: ExtendedComProMapType[]
) => {
  const [comProList, setComProList] = useState<ExtendedComProMapType[]>(initialList);
  const [allExpanded, setAllExpanded] = useState<boolean>(true);

  useEffect(() => {
    setComProList(initialList.map((item) => ({ ...item, isExpanded: true })));
    setAllExpanded(true);
  }, [initialList]);

  const handleAccordionChange = useCallback(
    (id: string, expanded: boolean) => {
      let allAreNowExpanded = true;
      const updatedList = comProList.map((item) => {
        const isCurrentItem = item.competencyId === id;
        const newExpandedState = isCurrentItem ? expanded : item.isExpanded;
        if (!newExpandedState) {
          allAreNowExpanded = false;
        }
        return isCurrentItem ? { ...item, isExpanded: expanded } : item;
      });

      setComProList(updatedList);
      setAllExpanded(allAreNowExpanded);
    },
    [comProList]
  );

  const toggleAllAccordions = useCallback(() => {
    const newExpandedState = !allExpanded;
    setAllExpanded(newExpandedState);
    setComProList((prevList) => prevList.map((item) => ({
      ...item,
      isExpanded: newExpandedState
    })));
  }, [allExpanded]);

  return {
    comProList,
    allExpanded,
    handleAccordionChange,
    toggleAllAccordions
  };
};
export const useCompetenciesIndex = () => {
  const dispatch: AppDispatch = useDispatch();
  const { appraisalId } = useParams<{ appraisalId: string }>();
  const { currentPath } = useAppNavigation();
  const logger = createLogger("COMPETENCIES_INDEX_HOOK");

  const loginId = localStorage.getItem(EMPLOYEEID) || '';
  const competencyDetails = useAppSelector(selectUserData)?.competencyDetails;
  const comProDetails = useAppSelector(selectComProDetails);
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);
  const reviewPeriods = useAppSelector(selectReviewPeriods);
  const empCurrentAppraisalQuarter = useCurrentAppraisalQuarter();

  useEffect(() => {
    if (loginId && empSelectedAppraisalData?.empAppraisalRequestId) {
      const queryParams = {
        employeeId: loginId,
        reviewPeriodId: empCurrentAppraisalQuarter?.reviewPeriodId ?? ""
      };
      dispatch(
        fetchAllCompetencyRelatedDataAction(
          empSelectedAppraisalData.empAppraisalRequestId,
          queryParams
        )
      );
    }
  }, [dispatch, loginId, empSelectedAppraisalData?.empAppraisalRequestId,
    empCurrentAppraisalQuarter?.reviewPeriodId]);

  // Data processing memoization
  const processedData = useMemo(
    () => processCompetencyData(competencyDetails, comProDetails),
    [competencyDetails, comProDetails]
  );

  const {
    comProList, allExpanded, handleAccordionChange, toggleAllAccordions
  } = useCompetencyAccordionState(processedData);

  const formMethods = useForm<ComProFormValues>({
    defaultValues: { competencies: [] }
  });
  const {
    control, handleSubmit, getValues, setValue
  } = formMethods;
  const { fields } = useFieldArray({ control, name: "competencies" });

  // Initialize form with existing improvements or empty array
  useEffect(() => {
    const existingImprovements = empSelectedAppraisalData?.improvements || [];
    const initialCompetencies = existingImprovements.map((improvement) => ({
      competencyId: improvement.competencyId,
      proficiencyId: improvement.proficiencyId,
      comProBehMapId: improvement.comProMapId,
      empComProImprovementId: improvement.empComProImprovementId
    }));
    setValue('competencies', initialCompetencies);
  }, [empSelectedAppraisalData?.improvements, setValue]);

  const isEmployeeAppraisalForm = currentPath.includes("/employee_goal_form/");
  const isSharedEmployeeAppraisalForm = currentPath.includes("/shared_employee_goal_form/");

  const stage = empSelectedAppraisalData?.appraisalStatusStage ?? 0;
  const isDisabled = useMemo(() => (
    stage >= 4
      || (stage === 2 && !isEmployeeAppraisalForm)
      || ([1, 3].includes(stage) && isEmployeeAppraisalForm)
  ), [stage, isEmployeeAppraisalForm]);

  const isUpdateMode = useMemo(
    () => (empSelectedAppraisalData?.improvements?.length ?? 0) > 0,
    [empSelectedAppraisalData?.improvements]
  );

  const isComQuarterPending = useCallback(
    (item: ExtendedComProMapType): boolean => {
      if (!reviewPeriods || reviewPeriods.length === 0) return false;
      if (stage === 6 && (isEmployeeAppraisalForm || isSharedEmployeeAppraisalForm)) {
        return item?.isMgrReviewedQuarter === false;
      }
      if (stage === 5 && !isEmployeeAppraisalForm) {
        return item?.isEmpSubmittedQuarter === false;
      }
      return false;
    },
    [reviewPeriods, stage, isEmployeeAppraisalForm, isSharedEmployeeAppraisalForm]
  );

  const onSave = useCallback(
    async (data: ComProFormValues) => {
      try {
        if (!appraisalId) {
          dispatch(showToast({
            message: TOAST_MESSAGES.NO_APPRAISAL_ID,
            type: ToasterReduxType.WARNING
          }));
          return;
        }

        const { competencies = [] } = data;
        let payload: any[] = [];

        if (isUpdateMode) {
          if (competencies.length === 0) {
            dispatch(showToast({
              message: TOAST_MESSAGES.NO_CHANGES_MADE,
              type: ToasterReduxType.INFO
            }));
            return;
          }
          payload = competencies.map((comp) => ({
            employeeRequestId: appraisalId,
            competencyProficiencyMapId: comp.comProBehMapId,
            employeeCompetencyProficiencyImprovementId: comp.empComProImprovementId,
            isApproved: false,
            status: "In Progress"
          }));
        } else {
          const changedCompetenciesMap = new Map(
            competencies.map((comp) => [comp.competencyId, comp])
          );
          const allCompetenciesPayload = comProList
            .map((item) => {
              const changed = changedCompetenciesMap.get(item.competencyId);
              if (changed) return changed;

              // Use default proficiency if no current proficiency is selected
              const proficiencyId = item.currentProId || item.defaultProficencyId || "";
              const comProBehMapId = item.currentComProMapid
                || (item.defaultProficencyId
                  ? item.proficiencies?.find((p) => p.proficiencyId === item.defaultProficencyId)?.comProBehMapId || ""
                  : "");

              return {
                competencyId: item.competencyId,
                proficiencyId,
                comProBehMapId
              };
            })
            .filter((p: { proficiencyId: string; comProBehMapId: string; }) => p
              .proficiencyId && p.comProBehMapId);

          if (allCompetenciesPayload.length === 0) {
            dispatch(showToast({
              message: TOAST_MESSAGES.NO_DATA_AVAILABLE,
              type: ToasterReduxType.WARNING
            }));
            return;
          }
          payload = allCompetenciesPayload.map((comp: EmpProficiencyData) => ({
            employeeRequestId: appraisalId,
            competencyProficiencyMapId: comp.comProBehMapId,
            isApproved: false,
            status: "In Progress"
          }));
        }

        const response = await httpService.post(
          "/employee/emp_com_pro_improvement/bulk",
          { improvements: payload }
        );

        if (response.status >= 201) {
          dispatch(showToast({
            message: `Competencies proficiency ${isUpdateMode ? 'updated' : 'saved'} successfully.`,
            type: ToasterReduxType.SUCCESS
          }));
          dispatch(fetchAppraisalDetailsAction(appraisalId));
          dispatch(setCompetencyUpdateStatus(true));
        } else {
          logger.error("Failed to save competencies: ", response);
          throw new Error("Failed to save competencies");
        }
      } catch (error) {
        dispatch(showToast({
          message: `Failed to ${isUpdateMode ? 'update' : 'save'} competency proficiencies.`,
          type: ToasterReduxType.ERROR
        }));
      }
    },
    [appraisalId, comProList, dispatch, isUpdateMode]
  );

  const updateCompetencyInForm = useCallback((
    competencyId: string,
    proficiencyId: string,
    comProBehMapId: string,
    empComProImprovementId?: string
  ) => {
    const currentCompetencies = getValues('competencies') || [];

    const updatedCompetencies = [
      ...currentCompetencies.filter((c: EmpProficiencyData) => c.competencyId !== competencyId),
      {
        competencyId,
        proficiencyId,
        comProBehMapId,
        ...(empComProImprovementId && { empComProImprovementId })
      }
    ];

    setValue('competencies', updatedCompetencies, { shouldDirty: true });
  }, [getValues, setValue]);

  return {
    control,
    handleSubmit,
    onSave,
    comProList,
    allExpanded,
    toggleAllAccordions,
    handleAccordionChange,
    isDisabled,
    isUpdateMode,
    empSelectedAppraisalData,
    isComQuarterPending,
    fields,
    formMethods,
    updateCompetencyInForm
  };
};

export const useCompetencyDetails = (open: boolean, competencyId: string) => {
  const dispatch: AppDispatch = useDispatch();
  const competencyCategories = useAppSelector(selectCompetencyCategories);
  const categoriesLoading = useAppSelector(selectCategoriesLoading);

  useEffect(() => {
    if (open && competencyId) {
      dispatch(fetchCompetencyCategoriesAction(competencyId));
    }
  }, [open, competencyId, dispatch]);

  return { competencyCategories, categoriesLoading };
};

export const useComProAccordion = (props: ControlledAccordionsType) => {
  const {
    compId: competencyId,
    summary,
    description,
    proficiencyList,
    defaultProficiency,
    currentProId,
    onAccordionChange,
    disabled,
    defaultValues,
    isExpanded: initialIsExpanded,
    isComQuarterPending,
    updateCompetencyInForm
  } = props;

  const logger = createLogger("COMPETENCY_ACCORDION_HOOK");
  const { showToast } = useToaster();
  const dispatch: AppDispatch = useDispatch();
  const empCurrentAppraisalQuarter = useCurrentAppraisalQuarter();

  const { appraisalId } = useParams<{ appraisalId: string }>();
  const loginId = localStorage.getItem(EMPLOYEEID) || "";
  const empComProImprovementId = defaultValues?.empComProImprovementId ?? '';
  const proficiencyId = defaultValues?.proficiencyId || currentProId || "";

  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);
  const reviewPeriods = useAppSelector(selectReviewPeriods);
  const quartersApprovedByManager = useAppSelector(selectQuartersApprovedByManager);
  const selectedCompetencyData = useAppSelector(selectSelectedCompetencyData);
  const appraisalStage = empSelectedAppraisalData?.appraisalStatusStage ?? 0;
  const fromFifthStage = appraisalStage >= 5;

  const [expanded, setExpanded] = useState<boolean>(initialIsExpanded);
  const [expandedQuarter, setExpandedQuarter] = useState<string>("");
  const [comProDescription, setComProDescription] = useState("");
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);

  // Initialize description with current proficiency description
  useEffect(() => {
    const currentProficiencyId = defaultValues?.proficiencyId || currentProId;
    if (currentProficiencyId) {
      const selectedProf = proficiencyList.find(
        (prof: ProficiencyData) => prof.proficiencyId === currentProficiencyId
      );
      setComProDescription(selectedProf?.description || "");
    }
  }, [defaultValues?.proficiencyId, currentProId, proficiencyList]);

  const getFormResolver = () => comFormResolvers[appraisalStage] || zodResolver(competencySchema);

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset
  } = useForm({
    resolver: getFormResolver(),
    defaultValues: DEFAULT_COMP_FORM_VALUES(proficiencyId),
    mode: "onChange"
  });

  const quarterlyData = useMemo(() => {
    if (!empComProImprovementId) return {};
    const compData = selectedCompetencyData?.[empComProImprovementId];
    return compData ?? {};
  }, [selectedCompetencyData, empComProImprovementId]);

  const proficiencyOptions = useMemo(
    () => proficiencyList.map((prof: ProficiencyData) => ({
      value: prof.proficiencyId,
      label: `${prof.proficiencyLevel}.${prof.proficiencyType}`
    })),
    [proficiencyList]
  );

  const defaultProDescription = useMemo(
    () => proficiencyList.find((p: ProficiencyData) => p.proficiencyId === defaultProficiency)?.description || "",
    [proficiencyList, defaultProficiency]
  );

  const isHighlighted = useMemo(
    () => defaultValues?.modifiedBy !== loginId,
    [defaultValues, loginId]
  );

  const allDefaultValues = useMemo(() => {
    const values: Record<string, any> = {};
    reviewPeriods.forEach((quarter: ReviewPeriod) => {
      const qData = quarterlyData[quarter.reviewPeriodId];
      if (qData) {
        const appraiserReview = qData.appraiserReviews
          ?.find((review: any) => review.appraiserId === loginId);
        values[quarter.reviewPeriodId] = {
          comments: qData.comments,
          rating: qData.rating,
          appraiserComments: appraiserReview?.appraiserComments,
          appraiserRating: appraiserReview?.appraiserRating
        };
      }
    });
    return values;
  }, [quarterlyData, reviewPeriods, loginId]);

  useEffect(() => {
    // Fetch data when a quarter is expanded
    if (empComProImprovementId && expandedQuarter) {
      dispatch(fetchCompetencyPerformanceEvaluationAction(empComProImprovementId, expandedQuarter));
    }
  }, [dispatch, empComProImprovementId, expandedQuarter]);

  useEffect(() => {
    // Reset form with new data when quarter data or quarter changes
    if (!expandedQuarter) {
      reset(DEFAULT_COMP_FORM_VALUES(proficiencyId));
      return;
    }

    const qData = quarterlyData[expandedQuarter];
    if (qData) {
      const appraiserReview = qData.appraiserReviews
        ?.find((review: any) => review.appraiserId === loginId);
      reset({
        comments: qData?.comments || "",
        rating: qData?.rating || undefined,
        appraiserComments: appraiserReview?.appraiserComments || "",
        appraiserRating: appraiserReview?.appraiserRating || undefined,
        proficiencyId: qData?.proficiencyId || proficiencyId
      } as any);
    } else {
      reset(DEFAULT_COMP_FORM_VALUES(proficiencyId));
    }
  }, [expandedQuarter, quarterlyData, reset, loginId]);

  useEffect(() => {
    setExpanded(initialIsExpanded);
  }, [initialIsExpanded]);

  const handleProficiencyChange = (_: SelectChangeEvent<unknown>, value: unknown) => {
    const selectedProfId = value as string;
    const selectedProf = proficiencyList.find(
      (prof: ProficiencyData) => prof.proficiencyId === selectedProfId
    );

    setComProDescription(selectedProf?.description || "");

    if (selectedProf && updateCompetencyInForm) {
      updateCompetencyInForm(
        competencyId,
        selectedProfId,
        selectedProf.comProBehMapId,
        defaultValues?.empComProImprovementId
      );
    }
  };

  const handleQuarterlySubmit = useCallback(
    async (formData: ICompetencyQuarterlyData, reviewPeriodId: string) => {
      try {
        const payload = {
          comment: appraisalStage === 6 ? (formData.appraiserComments || "") : (formData.comments || ""),
          rating: appraisalStage === 6 ? (formData.appraiserRating || "1") : (formData.rating || "1"),
          employeeCompetencyProficiencyImprovementId: empComProImprovementId,
          reviewPeriodId,
          isEmployee: appraisalStage === 5,
          isReportingManager: appraisalStage === 6
        };

        if (appraisalStage === 5) {
          const empCommentId = quarterlyData[reviewPeriodId]?.empCompetencyCommentId;
          if (empCommentId) {
            await dispatch(updateCompetencyPerformanceAction(empCommentId, payload));
          } else {
            await dispatch(createCompetencyPerformanceAction(payload));
          }
        } else if (appraisalStage === 6) {
          const mgrCommentId = quarterlyData[reviewPeriodId]?.mgrCompetencyCommentId;
          if (mgrCommentId) {
            await dispatch(updateCompetencyPerformanceReviewAction(mgrCommentId, payload));
          } else {
            await dispatch(createCompetencyPerformanceReviewAction(payload));
          }
        }
        dispatch(fetchCompetencyPerformanceEvaluationAction(
          empComProImprovementId,
          expandedQuarter
        ));
        // Refresh competency related data to get the status of quarters
        if (appraisalId && loginId && empCurrentAppraisalQuarter?.reviewPeriodId) {
          const queryParams = {
            employeeId: loginId,
            reviewPeriodId: empCurrentAppraisalQuarter.reviewPeriodId
          };
          dispatch(fetchAllCompetencyRelatedDataAction(appraisalId, queryParams));
        }
      } catch (error) {
        logger.error("Failed to submit quarterly evaluation", error);
        showToast(ERROR_MESSAGES.SUBMIT('Competency Performance'), ToasterReduxType.ERROR);
      }
    },
    [dispatch, empComProImprovementId, appraisalStage,
      quarterlyData, expandedQuarter, empSelectedAppraisalData,
      appraisalId, logger, showToast, loginId, empCurrentAppraisalQuarter]
  );

  const onSubmit = useCallback((reviewPeriodId: string) => (data: any) => {
    handleQuarterlySubmit(data, reviewPeriodId);
  }, [handleQuarterlySubmit]);

  const onError = useCallback((err: FieldErrors<any>) => {
    logger.error("Quarterly Evaluation Validation Errors: ", err);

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

    const message = errorMessages.length > 0
      ? errorMessages.join(', ')
      : 'Please fill in all required fields';

    showToast(message, ToasterReduxType.ERROR);
  }, [logger, showToast]);

  const isQuarterAccessible = useQuarterAccess();

  const handleQuarterChange = useCallback((
    quarterId: string,
    quarterIndex: number
  ) => (_: React.SyntheticEvent, newExpandedState: boolean) => {
    if (!isQuarterAccessible(quarterIndex)) return;
    setExpandedQuarter(newExpandedState ? quarterId : "");
  }, [isQuarterAccessible]);

  const handleOpenDetailsModal = () => setDetailsModalOpen(true);
  const handleCloseDetailsModal = () => setDetailsModalOpen(false);
  const handleMainAccordionChange = (_: React.SyntheticEvent, newExpandedState: boolean) => {
    if (onAccordionChange) {
      onAccordionChange(competencyId, newExpandedState);
    }
  };
  const currentEditableQuarterId = useCurrentEditableQuarterId(
    reviewPeriods,
    quartersApprovedByManager
  );

  return {
    // Component props
    summary,
    description,
    competencyId,
    disabled,
    onAccordionChange,
    isComQuarterPending,
    // Derived values
    isHighlighted,
    expanded,
    comProDescription,
    defaultProDescription,
    proficiencyOptions,
    fromFifthStage,
    empComProImprovementId,
    reviewPeriods,
    appraisalStage,
    quarterlyData,
    quartersApprovedByManager,
    expandedQuarter,
    isQuarterAccessible,
    currentEditableQuarterId,
    // Handlers
    handleProficiencyChange,
    handleQuarterChange,
    handleOpenDetailsModal,
    handleCloseDetailsModal,
    handleMainAccordionChange,
    // Modal state
    detailsModalOpen,
    // React Hook Form
    control,
    errors,
    trigger,
    setValue,
    handleSubmit,
    onSubmit,
    onError,
    allDefaultValues
  };
};
