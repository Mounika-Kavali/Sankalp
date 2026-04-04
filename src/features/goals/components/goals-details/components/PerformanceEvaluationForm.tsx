/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { Box, useTheme } from "@mui/material";
import {
  FieldError,
  FieldValues,
  Path,
  useWatch
} from "react-hook-form";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import createLogger from "@/utils/logger";
import { RootState } from "@/store";
import {
  PERFORMANCE_EVAL_PLACEHOLDERS,
  PERFORMANCE_EVALUATION_FIELDS,
  PERFORMANCE_EVALUATION_LABELS
} from "@/constants/modules/pms.constants";
import DateField from "@/common/DateField";
import FormSelectField from "@/common/FormSelectField";
import RichTextEditor from "@/common/RichTextEditor";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import ContainedButton from "@/common/buttons/ContainedButton";
import { getRatingOptions } from "@/utils/commonUtils";

import EvaluatedPerformanceDisplay from "./EvaluatedPerformanceDisplay";
import { PerformanceEvalFormProps, PerformancEvalBaseFields } from "../goalsDetails.types";
import { TEXTS } from "../goalsDetails.constants";
import { EvaluationPerformanceStyles } from "../goalsDetails.styles";

export default function PerformanceEvaluationForm<T extends FieldValues>({
  control,
  from,
  readOnly = false,
  defaultValues = {},
  appraiserReviews = [],
  isEditing = false,
  isCurrentQuarter = false,
  onSave,
  errors,
  trigger,
  setValue
}: Readonly<PerformanceEvalFormProps<T>>) {
  const theme = useTheme();
  const logger = createLogger("PERFORMANCE_EVAL_FORM");
  const originalDefaultValues = useRef<Partial<PerformancEvalBaseFields>>({});

  const ratingOptions = getRatingOptions(true);

  const empSelectedAppraisalData = useSelector(
    (state: RootState) => state.appraisal.empSelectedAppraisalData
  );
  const appraisalState = empSelectedAppraisalData?.appraisalStatusStage ?? 0;
  const fromSixthStage = appraisalState >= 6;
  const isEmployeeGoalForm = window.location.href.includes('/employee_goal_form')
  || window.location.href.includes('/shared_employee_goal_form');

  const haveManagerUserAction = fromSixthStage && isEmployeeGoalForm;
  const haveEmployeeUserAction = appraisalState === 5 && !isEmployeeGoalForm;

  const getFieldName = <K extends keyof PerformancEvalBaseFields>(
    fieldName: K
  ): Path<T> => fieldName as unknown as Path<T>;

  const [watchedRating] = useWatch({
    control,
    name: [
      getFieldName(PERFORMANCE_EVALUATION_FIELDS.RATING)
    ]
  });

  const isNotApplicable = watchedRating === "0";

  const handleValidation = async (
    fieldName: keyof PerformancEvalBaseFields
  ) => {
    if (trigger) {
      try {
        await trigger(getFieldName(fieldName));
      } catch (error) {
        logger.error(`Validation error for ${fieldName}:`, error);
      }
    }
  };

  const getErrorMessage = (
    fieldName: keyof PerformancEvalBaseFields
  ): string | undefined => {
    if (!errors) return undefined;

    const fieldError = (errors as any)[fieldName];
    if (!fieldError) return undefined;

    return (fieldError as FieldError).message;
  };

  useEffect(() => {
    if (Object.keys(defaultValues ?? {}).length > 0) {
      originalDefaultValues.current = defaultValues;
    }
  }, [defaultValues]);

  const handleCancel = () => {
    if (!setValue) return;

    const setOriginalValue = (fieldKey: keyof PerformancEvalBaseFields) => {
      setValue(
        getFieldName(fieldKey),
        originalDefaultValues.current[fieldKey] ?? ""
      );
    };

    if (haveManagerUserAction) {
      [
        PERFORMANCE_EVALUATION_FIELDS.APPRAISER_RATING,
        PERFORMANCE_EVALUATION_FIELDS.APPRAISER_COMMENTS
      ].forEach(setOriginalValue);
    } else {
      [
        PERFORMANCE_EVALUATION_FIELDS.COMMENTS,
        PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE,
        PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL,
        PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER,
        PERFORMANCE_EVALUATION_FIELDS.RATING,
        PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE
      ].forEach(setOriginalValue);
    }
  };

  if (!isCurrentQuarter) {
    return (
      <EvaluatedPerformanceDisplay
        defaultValues={defaultValues}
        appraiserReviewsData={appraiserReviews ?? []}
        ratingOptions={ratingOptions}
        from={from}
        control={control}
      />
    );
  }

  return (
    <Box>
      {from !== TEXTS.COMPETENCY
      && (
      <Box sx={{ mb: 2, display: "flex", alignItems: "start" }}>
        <DateField
          name={getFieldName(PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE)}
          label={PERFORMANCE_EVALUATION_LABELS.ACHIEVEMENT_DATE}
          control={control}
          required
          defaultValue={
            defaultValues[PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE]
            ?? null
          }
          disabled={fromSixthStage}
          minDate={dayjs(empSelectedAppraisalData?.cycleStartDate)}
          maxDate={dayjs(empSelectedAppraisalData?.cycleEndDate)}
          error={
            errors?.[
              getFieldName(PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE)
            ] as any
          }
        />
      </Box>
      )}

      <FormSelectField
        name={getFieldName(PERFORMANCE_EVALUATION_FIELDS.RATING)}
        label={PERFORMANCE_EVALUATION_LABELS.RATING}
        control={control}
        options={ratingOptions}
        disabled={fromSixthStage}
        readOnly={readOnly}
        required
        validationHandler={() => handleValidation(PERFORMANCE_EVALUATION_FIELDS.RATING)}
        errorMessage={getErrorMessage(PERFORMANCE_EVALUATION_FIELDS.RATING)}
        emptyOptionLabel="Select Rating"
        labelId={`${from}-rating-label`}
        withLabelRow
      />

      {(from === TEXTS.COMPETENCY || (from === TEXTS.GOAL && watchedRating === "0")) && (
      <RichTextEditor
        name={getFieldName(
          PERFORMANCE_EVALUATION_FIELDS.COMMENTS
        )}
        label={PERFORMANCE_EVALUATION_LABELS.COMMENTS}
        control={control}
        disabled={fromSixthStage}
        readOnly={readOnly}
        rows={3}
        placeholder={PERFORMANCE_EVAL_PLACEHOLDERS.COMMENTS}
        defaultValue={
              isNotApplicable && !defaultValues[PERFORMANCE_EVALUATION_FIELDS.COMMENTS]
                ? PERFORMANCE_EVALUATION_LABELS.DEFAULT_APPRAISEE_COMMENT
                : defaultValues[PERFORMANCE_EVALUATION_FIELDS.COMMENTS] ?? ""
            }
        required
        validationHandler={() => handleValidation(PERFORMANCE_EVALUATION_FIELDS.COMMENTS)}
        errorMessage={getErrorMessage(PERFORMANCE_EVALUATION_FIELDS.COMMENTS)}

      />
      )}

      {(from === TEXTS.GOAL && watchedRating !== "0") && (
      <>
        <RichTextEditor
          name={getFieldName(PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE)}
          label={PERFORMANCE_EVALUATION_LABELS.HOW_DID_YOU_ACHIEVE}
          control={control}
          rows={3}
          disabled={fromSixthStage || isNotApplicable}
          readOnly={isNotApplicable}
          required={!isNotApplicable}
          sx={{ mb: 2 }}
          validationHandler={() => handleValidation(
            PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE
          )}
          errorMessage={getErrorMessage(
            PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE
          )}
          placeholder={PERFORMANCE_EVAL_PLACEHOLDERS.HOW_DID_YOU_ACHIEVE}
          defaultValue={defaultValues[PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE] ?? ""}
        />

        <RichTextEditor
          name={getFieldName(PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL)}
          label={PERFORMANCE_EVALUATION_LABELS.WHAT_WENT_WELL}
          control={control}
          rows={3}
          disabled={fromSixthStage || isNotApplicable}
          readOnly={isNotApplicable}
          required={!isNotApplicable}
          sx={{ mb: 2 }}
          validationHandler={() => handleValidation(PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL)}
          errorMessage={getErrorMessage(
            PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL
          )}
          placeholder={PERFORMANCE_EVAL_PLACEHOLDERS.WHAT_WENT_WELL}
          defaultValue={defaultValues[PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL] ?? ""}
        />

        <RichTextEditor
          name={getFieldName(
            PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER
          )}
          label={PERFORMANCE_EVALUATION_LABELS.WHAT_COULD_HAVE_GONE_BETTER}
          control={control}
          rows={3}
          disabled={fromSixthStage || isNotApplicable}
          readOnly={isNotApplicable}
          required={!isNotApplicable}
          sx={{ mb: 2 }}
          validationHandler={() => handleValidation(
            PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER
          )}
          errorMessage={getErrorMessage(
            PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER
          )}
          placeholder={PERFORMANCE_EVAL_PLACEHOLDERS.WHAT_COULD_HAVE_GONE_BETTER}
          defaultValue={defaultValues[PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER] ?? ""}
        />
      </>
      )}

      {haveManagerUserAction && (
        <Box
          sx={{
            width: "100%",
            mt: 2
          }}
        >
          <FormSelectField
            name={getFieldName(PERFORMANCE_EVALUATION_FIELDS.APPRAISER_RATING)}
            label={PERFORMANCE_EVALUATION_LABELS.APPRAISER_RATING}
            control={control}
            options={ratingOptions}
            required
            validationHandler={() => handleValidation(
              PERFORMANCE_EVALUATION_FIELDS.APPRAISER_RATING
            )}
            errorMessage={getErrorMessage(
              PERFORMANCE_EVALUATION_FIELDS.APPRAISER_RATING
            )}
            emptyOptionLabel={TEXTS.SELECT_RATING_LABEL}
            labelId={`${from}-appraiser-rating-label`}
            withLabelRow
          />
          <RichTextEditor
            name={getFieldName(
              PERFORMANCE_EVALUATION_FIELDS.APPRAISER_COMMENTS
            )}
            label={PERFORMANCE_EVALUATION_LABELS.APPRAISER_COMMENTS}
            control={control}
            rows={3}
            required
            validationHandler={() => handleValidation(
              PERFORMANCE_EVALUATION_FIELDS.APPRAISER_COMMENTS
            )}
            errorMessage={getErrorMessage(
              PERFORMANCE_EVALUATION_FIELDS.APPRAISER_COMMENTS
            )}
            placeholder={PERFORMANCE_EVAL_PLACEHOLDERS.APPRAISER_COMMENTS}
            defaultValue={
              defaultValues[PERFORMANCE_EVALUATION_FIELDS.APPRAISER_COMMENTS] ?? ""
            }
          />
        </Box>
      )}

      {(haveManagerUserAction || haveEmployeeUserAction) && (
      <Box sx={EvaluationPerformanceStyles.actionButtonsContainer}>
        <OutlinedButton
          sx={EvaluationPerformanceStyles.cancelButton(theme)}
          onClick={handleCancel}
        >
          Cancel
        </OutlinedButton>
        <ContainedButton
          onClick={onSave}
          sx={EvaluationPerformanceStyles.saveButton(theme)}
        >
          {isEditing ? "Update" : "Save"}
        </ContainedButton>
      </Box>
      )}
    </Box>
  );
}
