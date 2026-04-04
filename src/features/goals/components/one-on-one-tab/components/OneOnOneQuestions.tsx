/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import ContainedButton from "@/common/buttons/ContainedButton";
import InputTextField from "@/common/InputTextField";

import { OneOnOneQuesSchema } from "@/utils/validations/oneOnOneQuesValidations";
import { dateStrWithFormat } from "@/utils/commonUtils";
import {
  ONE_ON_ONE_LABELS,
  ONE_ON_ONE_LIST_LABELS,
  EVENT_PLACEHOLDERS
} from "../events.constants";
import { useOneOnOneQuestionsForm } from "../events.hooks";
import { oneOnOneFormStyles } from "../events.styles";
import HeaderInfoItem from "@/components/HeaderInfoItem";

export default function OneOnOneQuestions() {
  const { eventStatusId } = useParams<{ eventStatusId: string }>();

  const {
    selectedRowData,
    displayName,
    isEventQACompleted,
    currentPermissions,
    fields,
    control,
    handleSubmit,
    trigger,
    errors,
    isSubmitting,
    onSubmit,
    handleCancel
  } = useOneOnOneQuestionsForm(eventStatusId);

  const info = {
    [`${ONE_ON_ONE_LABELS.EMPLOYEE}:`]: displayName,
    ...(selectedRowData?.managerName && { [`${ONE_ON_ONE_LABELS.MANAGER}:`]: selectedRowData.managerName }),
    [`${ONE_ON_ONE_LIST_LABELS.SCHEDULED_ON}:`]: dateStrWithFormat(selectedRowData?.eventDate ?? '', "fullDate")
  };

  if (!selectedRowData?.empEventStatusId) {
    return (
      <Box sx={oneOnOneFormStyles.noDataContainer}>
        <Typography variant="h6" color="text.secondary">No data available.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ ...oneOnOneFormStyles.headerContainer, background: '#092455' }}>
        {Object.entries(info).map(([label, value]) => (
          <HeaderInfoItem key={label} label={label} value={value as string} />
        ))}
      </Box>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={oneOnOneFormStyles.formContainer as React.CSSProperties}
      >
        {fields.map((field, index) => {
          const questionName = selectedRowData.responseDetails?.[index]?.questionDetails?.name || "";
          return (
            <Box key={field.id} mb={3}>
              <Typography sx={oneOnOneFormStyles.questionText}>
                {index + 1}
                .
                {questionName}
              </Typography>
              <InputTextField<OneOnOneQuesSchema>
                label={ONE_ON_ONE_LABELS.EMP_NOTES}
                name={`questions.${index}.empNotes`}
                error={errors.questions?.[index]?.empNotes}
                control={control}
                placeholder={EVENT_PLACEHOLDERS.empResponseField}
                multiline
                rows={1}
                defaultValue=""
                readOnly={isEventQACompleted}
                disabled={!currentPermissions.canEditEmployeeFields}
                mandatory={currentPermissions.canEditEmployeeFields}
                onBlurHandler={() => trigger(`questions.${index}.empNotes`)}
                onChangeHandler={() => {}}
              />
            </Box>
          );
        })}

        {/* Feedback Sections */}
        <Box sx={oneOnOneFormStyles.feedbackSection}>
          <Typography sx={oneOnOneFormStyles.feedbackTitle}>
            Employee Feedback
            {' '}
            {currentPermissions?.canEditEmployeeFeedback
             && <span style={{ color: "#e74c3c" }}>*</span>}
          </Typography>
          <InputTextField<OneOnOneQuesSchema>
            name="employeeFeedback"
            error={errors.employeeFeedback}
            control={control}
            placeholder={EVENT_PLACEHOLDERS.FeedbackField}
            multiline
            rows={2}
            defaultValue=""
            readOnly={isEventQACompleted}
            disabled={!currentPermissions.canEditEmployeeFeedback}
            mandatory={currentPermissions.canEditEmployeeFeedback}
            onBlurHandler={() => trigger("employeeFeedback")}
            onChangeHandler={() => {}}
          />
        </Box>

        <Box mb={4}>
          <Typography sx={oneOnOneFormStyles.feedbackTitle}>
            Manager Feedback
            {' '}
            {currentPermissions?.canEditManagerFeedback
             && <span style={{ color: "#e74c3c" }}>*</span>}
          </Typography>
          <InputTextField<OneOnOneQuesSchema>
            name="managerFeedback"
            error={errors.managerFeedback}
            control={control}
            placeholder={EVENT_PLACEHOLDERS.FeedbackField}
            multiline
            rows={2}
            defaultValue=""
            readOnly={isEventQACompleted}
            disabled={!currentPermissions.canEditManagerFeedback}
            mandatory={currentPermissions.canEditManagerFeedback}
            onBlurHandler={() => trigger("managerFeedback")}
            onChangeHandler={() => {}}
          />
        </Box>

        {!isEventQACompleted && (
        <Box sx={oneOnOneFormStyles.actionButtons}>
          <OutlinedButton
            onClick={handleCancel}
            disabled={isSubmitting}
            sx={oneOnOneFormStyles.actionButton}
          >
            Cancel
          </OutlinedButton>
          <ContainedButton
            type="submit"
            disabled={isSubmitting}
            sx={{
              ...oneOnOneFormStyles.actionButton,
              opacity: isSubmitting ? 0.6 : 1
            }}
          >
            {isSubmitting ? "Saving..." : "Save"}
          </ContainedButton>
        </Box>
        )}
      </form>
    </Box>
  );
}
