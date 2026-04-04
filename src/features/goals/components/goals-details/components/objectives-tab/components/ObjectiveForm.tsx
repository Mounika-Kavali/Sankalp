import { Box, useTheme } from "@mui/material";
import dayjs from "dayjs";
import { ObjectiveFormProps } from "../objectivesTab.types";
import { useAddObjective } from "../objectivesTab.hooks";
import { OBJECTIVE_FIELDS, OBJECTIVE_LABELS, OBJECTIVE_PLACEHOLDERS } from "../objectivesTab.constants";
import InputTextField from "@/common/InputTextField";
import RichTextEditor from "@/common/RichTextEditor";
import DateField from "@/common/DateField";
import ContainedButton from "@/common/buttons/ContainedButton";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import { AddObjectiveStyles } from "../objectivesTab.styles";

function ObjectiveForm(props: Readonly<ObjectiveFormProps>) {
  const theme = useTheme();
  const {
    control,
    handleSubmit,
    errors,
    trigger: handleValidation,
    onSubmit,
    onError,
    isSubmitting,
    empSelectedAppraisalData,
    onClose,
    disableActions
  } = useAddObjective(props);

  return (
    <Box sx={AddObjectiveStyles.mainContainer}>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <InputTextField
          additionalLabel={OBJECTIVE_LABELS.OBJECTIVE_NAME}
          name={OBJECTIVE_FIELDS.OBJECTIVE_NAME}
          error={errors.objectiveName}
          control={control}
          placeholder={OBJECTIVE_PLACEHOLDERS.OBJECTIVE_NAME}
          mandatory
          onBlurHandler={() => handleValidation(OBJECTIVE_FIELDS.OBJECTIVE_NAME)}
          onChangeHandler={() => handleValidation(OBJECTIVE_FIELDS.OBJECTIVE_NAME)}
          singleLine
          disabled={disableActions}
        />

        <RichTextEditor
          name={OBJECTIVE_FIELDS.PLAN_OF_ACTION}
          label={OBJECTIVE_LABELS.PLAN_OF_ACTION}
          placeholder={OBJECTIVE_PLACEHOLDERS.PLAN_OF_ACTION}
          control={control}
          rows={3}
          fullWidth
          required
          disabled={disableActions}
          sx={AddObjectiveStyles.richTextEditorSx}
          validationHandler={handleValidation}
          errorMessage={errors.planOfAction?.message}
        />

        <RichTextEditor
          name={OBJECTIVE_FIELDS.PREREQUISITES}
          label={OBJECTIVE_LABELS.PREREQUISITES}
          control={control}
          placeholder={OBJECTIVE_PLACEHOLDERS.PREREQUISITES}
          rows={2}
          fullWidth
          disabled={disableActions}
          sx={AddObjectiveStyles.richTextEditorSx}
          validationHandler={handleValidation}
          errorMessage={errors.prerequisites?.message}
        />

        <Box sx={AddObjectiveStyles.dateFieldContainer}>
          <DateField
            name={OBJECTIVE_FIELDS.TARGET_COMPLETION_DATE}
            label={OBJECTIVE_LABELS.TARGET_COMPLETION_DATE}
            control={control}
            required
            error={errors.targetCompletionDate}
            disabled={disableActions}
            minDate={dayjs()}
            maxDate={dayjs(empSelectedAppraisalData?.cycleEndDate)}
            onBlur={() => handleValidation(OBJECTIVE_FIELDS.TARGET_COMPLETION_DATE)}
          />
        </Box>

        <RichTextEditor
          name={OBJECTIVE_FIELDS.SUCCESS_CRITERIA}
          label={OBJECTIVE_LABELS.SUCCESS_CRITERIA}
          placeholder={OBJECTIVE_PLACEHOLDERS.SUCCESS_CRITERIA}
          control={control}
          rows={3}
          fullWidth
          disabled={disableActions}
          required
          sx={AddObjectiveStyles.richTextEditorSx}
          validationHandler={handleValidation}
          errorMessage={errors.successCriteria?.message}
        />

        <Box sx={AddObjectiveStyles.actionsContainer}>
          <OutlinedButton
            sx={AddObjectiveStyles.closeButtonSx(theme)}
            onClick={onClose}
            disabled={isSubmitting}
          >
            Close
          </OutlinedButton>
          <ContainedButton
            type="submit"
            sx={AddObjectiveStyles.saveButtonSx(theme)}
            disabled={isSubmitting}
          >
            Save
          </ContainedButton>
        </Box>
      </form>
    </Box>
  );
}

export default ObjectiveForm;
