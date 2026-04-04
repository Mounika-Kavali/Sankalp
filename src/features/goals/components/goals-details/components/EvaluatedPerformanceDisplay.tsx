/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import { FieldValues } from "react-hook-form";
import DateField from "@/common/DateField";
import FormSelectField from "@/common/FormSelectField";
import RichTextDisplay from "@/common/RichTextDisplay";
import { PERFORMANCE_EVALUATION_FIELDS, PERFORMANCE_EVALUATION_LABELS } from "@/constants/modules/pms.constants";

import { useEvaluatedPerformanceDisplay } from "../goalsDetails.hooks";
import { EvaluatedPerformanceDisplayProps } from "../goalsDetails.types";
import { TEXTS } from "../goalsDetails.constants";

function EvaluatedPerformanceDisplay<T extends FieldValues>({
  defaultValues = {},
  appraiserReviewsData,
  ratingOptions,
  from,
  control
}: Readonly<EvaluatedPerformanceDisplayProps<T>>) {
  const { fromFifthStage } = useEvaluatedPerformanceDisplay();

  const isGoal = from === TEXTS.GOAL;
  const isCompetency = from === TEXTS.COMPETENCY;
  const isRatingZero = defaultValues[PERFORMANCE_EVALUATION_FIELDS.RATING] === "0";

  return (
    <>
      {!isCompetency && (
        <Box sx={{
          display: "flex", alignItems: "start", pl: 2, mb: 2
        }}
        >
          <DateField
            name={PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE as any}
            label={PERFORMANCE_EVALUATION_LABELS.ACHIEVEMENT_DATE}
            required
            disabled
            defaultValue={defaultValues[PERFORMANCE_EVALUATION_FIELDS.ACHIEVEMENT_DATE] ?? null}
            control={control}
          />
        </Box>
      )}

      <FormSelectField
        name={PERFORMANCE_EVALUATION_FIELDS.RATING as any}
        label={PERFORMANCE_EVALUATION_LABELS.RATING}
        options={ratingOptions}
        required
        disabled
        readOnly
        emptyOptionLabel={TEXTS.SELECT_RATING_LABEL}
        labelId={`${from}-rating-label`}
        withLabelRow
        defaultValue={defaultValues[PERFORMANCE_EVALUATION_FIELDS.RATING] ?? ""}
        control={control}
      />

      {(isCompetency || (isGoal && isRatingZero)) && (
        <RichTextDisplay
          content={defaultValues[PERFORMANCE_EVALUATION_FIELDS.COMMENTS] ?? "N/A"}
          label={PERFORMANCE_EVALUATION_LABELS.COMMENTS}
        />
      )}

      {isGoal && !isRatingZero && (
        <>
          <RichTextDisplay
            content={defaultValues[PERFORMANCE_EVALUATION_FIELDS.HOW_DID_YOU_ACHIEVE] ?? "N/A"}
            label={PERFORMANCE_EVALUATION_LABELS.HOW_DID_YOU_ACHIEVE}
            mandatory
          />
          <RichTextDisplay
            content={defaultValues[PERFORMANCE_EVALUATION_FIELDS.WHAT_WENT_WELL] ?? "N/A"}
            label={PERFORMANCE_EVALUATION_LABELS.WHAT_WENT_WELL}
            mandatory
          />
          <RichTextDisplay
            content={defaultValues[PERFORMANCE_EVALUATION_FIELDS.WHAT_COULD_HAVE_GONE_BETTER] ?? "N/A"}
            label={PERFORMANCE_EVALUATION_LABELS.WHAT_COULD_HAVE_GONE_BETTER}
            mandatory
          />
        </>
      )}

      {fromFifthStage && appraiserReviewsData?.length > 0 && (
        <>
          {appraiserReviewsData.map((review, index) => (
            <Box key={review.appraiserId} sx={{ mb: 3 }}>
              <Typography sx={{ mb: 2 }}>
                <Box component="span" sx={{ fontWeight: 600, color: '#204CBD', pl: 2 }}>
                  {TEXTS.REVIEWED_BY_LABEL}
                </Box>
                {' '}
                <Box component="span" sx={{ fontWeight: 400, color: '#204CBD' }}>
                  {review?.appraiserName}
                </Box>
              </Typography>
              <FormSelectField
                name={`appraiser_rating_${index}` as any}
                label={PERFORMANCE_EVALUATION_LABELS.APPRAISER_RATING}
                options={ratingOptions}
                required
                disabled
                readOnly
                emptyOptionLabel={TEXTS.SELECT_RATING_LABEL}
                labelId={`${from}-appraiser-rating-${index}-label`}
                withLabelRow
                defaultValue={review.appraiserRating ?? ""}
                control={control}
              />
              <RichTextDisplay
                content={review.appraiserComments ?? "N/A"}
                label={PERFORMANCE_EVALUATION_LABELS.APPRAISER_COMMENTS}
                mandatory
              />
            </Box>
          ))}
        </>
      )}
    </>
  );
}

export default EvaluatedPerformanceDisplay;
