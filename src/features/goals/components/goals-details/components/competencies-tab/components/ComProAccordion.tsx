import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Typography,
  Tooltip,
  TextField,
  useTheme
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEffect } from "react";
import { useComProAccordion } from "../competenciesTab.hooks";
import { comProAccordionStylings } from "../competenciesTab.styles";
import { ACCORDION_CONSTANTS, TEXTS } from "../../../goalsDetails.constants";
import FormSelectField from "@/common/FormSelectField";
import { ReviewPeriod } from "@/interfaces/pms";
import AccordionQuarter from "../../AccordionQuarter";
import PerformanceEvaluationForm from "../../PerformanceEvaluationForm";
import { ControlledAccordionsType } from "../competenciesTab.types";
import CompetencyDetailsModal from "./CompetencyDetailsModal";
import { COM_PRO_LABELS } from "../competenciesTab.constants";

export default function ComProAccordion(
  props: Readonly<ControlledAccordionsType>
) {
  const theme = useTheme();
  const {
    defaultProficiency, currentProId, defaultValues, proficiencyList
  } = props;

  const {
    competencyId,
    summary,
    description,
    disabled,
    isComQuarterPending,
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
    // Handlers from the hook
    handleProficiencyChange,
    handleQuarterChange,
    handleCloseDetailsModal,
    handleMainAccordionChange,
    // State from the hook
    detailsModalOpen,
    // React Hook Form for nested quarterly form
    control,
    errors,
    trigger,
    setValue,
    handleSubmit,
    onSubmit,
    onError,
    allDefaultValues
  } = useComProAccordion(props);

  const { updateCompetencyInForm } = props;

  useEffect(() => {
    const initialProficiencyId = defaultValues?.proficiencyId || currentProId;
    if (initialProficiencyId && updateCompetencyInForm) {
      const selectedProficiency = proficiencyList
        .find((p) => p.proficiencyId === initialProficiencyId);
      if (selectedProficiency) {
        updateCompetencyInForm(
          competencyId,
          initialProficiencyId,
          selectedProficiency.comProBehMapId,
          defaultValues?.empComProImprovementId
        );
      }
    }
  }, [competencyId, defaultValues?.proficiencyId,
    defaultValues?.empComProImprovementId,
    currentProId, proficiencyList, updateCompetencyInForm]);

  return (
    <>
      <Accordion
        expanded={expanded}
        onChange={handleMainAccordionChange}
        sx={comProAccordionStylings.getAccordionSx(theme, isHighlighted)}
      >
        <AccordionSummary
          expandIcon={(
            <ExpandMoreIcon
              sx={comProAccordionStylings.getExpandIconSx(isHighlighted, expanded)}
            />
          )}
          id={`panel-${competencyId}`}
          sx={comProAccordionStylings.getAccordionSummarySx(isHighlighted, expanded)}
        >
          <Box sx={comProAccordionStylings.summaryContainerSx}>
            <Typography
              component="span"
              sx={comProAccordionStylings.getSummaryTextSx(
                theme,
                expanded,
                isHighlighted
              )}
            >
              {summary}
            </Typography>
            {isComQuarterPending && (
              <Tooltip
                title={ACCORDION_CONSTANTS.PENDING_QUARTER_TOOLTIP}
                arrow
              >
                <Box sx={comProAccordionStylings.pendingIndicatorContainerSx}>
                  <Box sx={comProAccordionStylings.pendingIndicatorDotSx} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: "inherit",
                      fontSize: "inherit",
                      fontWeight: "inherit"
                    }}
                  >
                    {ACCORDION_CONSTANTS.PENDING_QUARTER_STATUS}
                  </Typography>
                </Box>
              </Tooltip>
            )}
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={comProAccordionStylings.accordionDetailsSx}>
          <Box>
            <Typography sx={comProAccordionStylings.descriptionTextSx}>
              {description}
            </Typography>
          </Box>

          {/* Default Proficiency Section */}
          <Typography sx={comProAccordionStylings.sectionTitleSx}>
            {COM_PRO_LABELS.DEFAULT_PROFICIENCY}
          </Typography>
          <Box sx={comProAccordionStylings.fieldsContainerSx}>
            <FormSelectField
              name={`defaultProficiency-${defaultProficiency}`}
              label={COM_PRO_LABELS.PROFICIENCY_LABEL}
              options={proficiencyOptions}
              disabled
              value={defaultProficiency}
              sx={comProAccordionStylings.selectFieldDefaultSx}
              customLabelProps={{
                sx: comProAccordionStylings.defaultSelectLabelSx
              }}
            />
            <TextField
              label={COM_PRO_LABELS.DESCRIPTION_LABEL}
              value={defaultProDescription}
              multiline
              fullWidth
              disabled
              variant="outlined"
              InputProps={{ readOnly: true }}
              sx={comProAccordionStylings.descriptionTextFieldSx}
            />
          </Box>

          {/* Expected Proficiency Section */}
          <Typography sx={comProAccordionStylings.sectionTitleSx}>
            {COM_PRO_LABELS.EXPECTED_PROFICIENCY}
          </Typography>
          <Box sx={comProAccordionStylings.fieldsContainerSx}>
            <FormSelectField
              name="proficiencyId"
              control={control}
              label={COM_PRO_LABELS.PROFICIENCY_LABEL}
              options={proficiencyOptions}
              emptyOptionLabel="Select Proficiency"
              required
              disabled={disabled}
              defaultValue={defaultValues?.proficiencyId || currentProId || ""}
              labelId={`${competencyId}-select-label`}
              sx={comProAccordionStylings.selectFieldExpectedSx}
              customLabelProps={{
                sx: comProAccordionStylings.expectedSelectLabelSx
              }}
              onChange={handleProficiencyChange}
              errorMessage={errors.proficiencyId?.message as string}
            />
            <TextField
              label={COM_PRO_LABELS.DESCRIPTION_LABEL}
              value={comProDescription}
              multiline
              fullWidth
              variant="outlined"
              InputProps={{ readOnly: true }}
              sx={comProAccordionStylings.expectedDescriptionTextFieldSx}
            />
          </Box>

          {fromFifthStage && empComProImprovementId && (
            <Box sx={{ width: "100%" }}>
              <Typography sx={comProAccordionStylings.evaluationSectionTitleSx}>
                {TEXTS.EVALUATION_PERFORMANCE_TITLE}
              </Typography>
              {reviewPeriods?.map((quarter: ReviewPeriod, index: number) => {
                const isApproved = quartersApprovedByManager?.find(
                  (q) => q.reviewPeriodId === quarter.reviewPeriodId
                )?.acceptanceOfAppraisal === "Accepted";
                const isCurrentEditableQuarter = quarter.reviewPeriodId
                === currentEditableQuarterId;

                let isFormEditing = false;
                if (appraisalStage === 5) {
                  isFormEditing = !!quarterlyData[quarter.reviewPeriodId]
                    ?.empCompetencyCommentId;
                } else if (appraisalStage === 6) {
                  isFormEditing = !!quarterlyData[quarter.reviewPeriodId]
                    ?.mgrCompetencyCommentId;
                }

                return isQuarterAccessible(index) ? (
                  <AccordionQuarter
                    key={quarter.reviewPeriodId}
                    quarter={quarter}
                    isExpanded={expandedQuarter === quarter.reviewPeriodId}
                    isAccessible={isQuarterAccessible(index)}
                    isCurrentEditableQuarter={isCurrentEditableQuarter}
                    isApproved={isApproved}
                    isQuarterPending={isComQuarterPending}
                    onToggle={handleQuarterChange(
                      quarter.reviewPeriodId,
                      index
                    )}
                    renderForm={() => (
                      <PerformanceEvaluationForm
                        control={control}
                        from={TEXTS.COMPETENCY}
                        errors={errors}
                        trigger={trigger}
                        setValue={setValue}
                        onSave={handleSubmit(
                          onSubmit(quarter.reviewPeriodId),
                          onError
                        )}
                        readOnly={isApproved}
                        isCurrentQuarter={isCurrentEditableQuarter}
                        defaultValues={allDefaultValues[quarter.reviewPeriodId]}
                        appraiserReviews={quarterlyData[quarter.reviewPeriodId]
                          ?.appraiserReviews || []}
                        isEditing={isFormEditing}
                      />
                    )}
                  />
                ) : null;
              })}
            </Box>
          )}
        </AccordionDetails>
      </Accordion>

      <CompetencyDetailsModal
        open={detailsModalOpen}
        onClose={handleCloseDetailsModal}
        competencyId={competencyId}
        competencyName={summary}
      />
    </>
  );
}
