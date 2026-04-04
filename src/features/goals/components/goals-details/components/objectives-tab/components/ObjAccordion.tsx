import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Typography,
  useTheme,
  Tooltip,
  IconButton
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { ObjAccordionProps, PerformanceEvaluationFormValues } from "../objectivesTab.types";
import { useObjAccordion } from "../objectivesTab.hooks";
import AccordionQuarter from "../../AccordionQuarter";
import { ObjAccordionStyles } from "../objectivesTab.styles";
import ObjectiveForm from "./ObjectiveForm";
import ObjectiveDisplay from "./ObjectiveDisplay";
import ContainedButton from "@/common/buttons/ContainedButton";
import { ACCORDION_CONSTANTS, TEXTS } from "../../../goalsDetails.constants";
import { ReviewPeriod } from "@/interfaces/pms";
import PerformanceEvaluationForm from "../../PerformanceEvaluationForm";
import Icon from "@/components/icons/Icon";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import { useCurrentEditableQuarterId } from "../../../goalsDetails.hooks";

function ObjAccordion(props: Readonly<ObjAccordionProps>) {
  const {
    objective, isObjQuarterPending, onDelete, onUpdate, isEditingDisabled
  } = props;
  const theme = useTheme();

  const titleFontSize = useResponsiveFontSizes("1rem");

  const {
    isExpanded,
    handleToggle,
    isHighlighted,
    isEditing,
    setIsEditing,
    handleFail,
    fromFifthStage,
    reviewPeriods,
    expandedQuarter,
    isQuarterAccessible,
    handleQuarterChange,
    handleSubmit,
    onSubmit,
    onError,
    allDefaultValues,
    appraisalStage,
    quarterlyData,
    quartersApprovedByManager,
    objectiveData,
    control,
    errors,
    trigger,
    setValue
  } = useObjAccordion(props);

  const currentEditableQuarterId = useCurrentEditableQuarterId(
    reviewPeriods,
    quartersApprovedByManager
  );

  return (
    <Accordion
      expanded={isExpanded}
      sx={ObjAccordionStyles.getAccordionContainerSx(isHighlighted)}
    >
      <AccordionSummary
        expandIcon={(
          <ExpandMoreIcon
            sx={ObjAccordionStyles.getExpandIconSx(isHighlighted, isExpanded)}
          />
        )}
        onClick={handleToggle}
        sx={ObjAccordionStyles.getAccordionSummarySx(
          isHighlighted,
          isExpanded,
          theme
        )}
      >
        <Box sx={ObjAccordionStyles.summaryContentContainer}>
          <Typography
            sx={{
              ...ObjAccordionStyles.getSummaryTitleSx(isHighlighted, isExpanded),
              fontSize: titleFontSize
            }}
          >
            {objective.objectiveName}
          </Typography>
          <Box sx={ObjAccordionStyles.summaryActionsContainer}>
            {isObjQuarterPending && (
              <Tooltip
                title={ACCORDION_CONSTANTS.PENDING_QUARTER_TOOLTIP}
                arrow
              >
                <Box sx={ObjAccordionStyles.pendingQuarterLabel}>
                  <Box sx={ObjAccordionStyles.pendingQuarterDot} />
                  <Box sx={ObjAccordionStyles.pendingQuarterStatus}>
                    {ACCORDION_CONSTANTS.PENDING_QUARTER_STATUS}
                  </Box>
                </Box>
              </Tooltip>
            )}
            {!isEditingDisabled && (
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                disabled={isEditingDisabled}
                sx={ObjAccordionStyles.deleteButton}
              >
                <Icon name="deleteIcon" fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Box>
      </AccordionSummary>

      <AccordionDetails sx={ObjAccordionStyles.accordionDetailsSx}>
        {isEditing ? (
          <ObjectiveForm
            operation="edit"
            objDetails={objective}
            appraisalId={objective.appraisalId ?? ""}
            onClose={() => setIsEditing(false)}
            onSuccess={() => {
              onUpdate();
              setIsEditing(false);
            }}
            onFail={handleFail}
            disableActions={isEditingDisabled}
          />
        ) : (
          <>
            <ObjectiveDisplay objective={objective} />
            {!isEditingDisabled && (
              <Box sx={ObjAccordionStyles.editButtonContainer}>
                <ContainedButton
                  onClick={() => setIsEditing(true)}
                  sx={ObjAccordionStyles.editButtonSx}
                >
                  Edit
                </ContainedButton>
              </Box>
            )}

            {fromFifthStage && objective?.empAppraisalObjectiveId && (
              <Box sx={ObjAccordionStyles.quarterlyEvaluationContainer}>
                <Typography sx={ObjAccordionStyles.evaluationSectionTitleSx}>
                  {TEXTS.EVALUATION_PERFORMANCE_TITLE}
                </Typography>
                {reviewPeriods?.map((quarter: ReviewPeriod, index: number) => {
                  const isApproved = quartersApprovedByManager?.find(
                    (q: { reviewPeriodId: string }) => q.reviewPeriodId === quarter.reviewPeriodId
                  )?.acceptanceOfAppraisal === "Accepted";

                  const isCurrentEditableQuarter = quarter.reviewPeriodId
                  === currentEditableQuarterId;

                  let isFormEditing = false;
                  if (appraisalStage === 5) {
                    isFormEditing = !!quarterlyData[quarter.reviewPeriodId]?.empObjectivesCommentId;
                  } else if (appraisalStage === 6) {
                    isFormEditing = !!quarterlyData[quarter.reviewPeriodId]?.mgrObjectivesCommentId;
                  }

                  return isQuarterAccessible(index) ? (
                    <AccordionQuarter
                      key={quarter.reviewPeriodId}
                      quarter={quarter}
                      isExpanded={expandedQuarter === quarter.reviewPeriodId}
                      isAccessible={isQuarterAccessible(index)}
                      isCurrentEditableQuarter={isCurrentEditableQuarter}
                      isApproved={isApproved}
                      isQuarterPending={isObjQuarterPending}
                      onToggle={handleQuarterChange(
                        quarter.reviewPeriodId,
                        index
                      )}
                      renderForm={() => (
                        <PerformanceEvaluationForm<PerformanceEvaluationFormValues>
                          control={control}
                          from={TEXTS.GOAL}
                          errors={errors}
                          trigger={trigger}
                          setValue={setValue}
                          onSave={handleSubmit(
                            onSubmit(quarter.reviewPeriodId),
                            onError
                          )}
                          readOnly={isApproved}
                          isCurrentQuarter={isCurrentEditableQuarter}
                          defaultValues={
                            allDefaultValues[quarter.reviewPeriodId]
                          }
                          appraiserReviews={
                            objectiveData?.appraiserReviews || []
                          }
                          isEditing={isFormEditing}
                        />
                      )}
                    />
                  ) : null;
                })}
              </Box>
            )}
          </>
        )}
      </AccordionDetails>
    </Accordion>
  );
}

export default ObjAccordion;
