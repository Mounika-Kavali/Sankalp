import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import RichTextDisplay from "@/common/RichTextDisplay";
import { ObjectiveDisplayStyles } from "../objectivesTab.styles";
import { ObjectiveDisplayProps } from "../objectivesTab.types";
import { OBJECTIVE_LABELS } from "../objectivesTab.constants";

function ObjectiveDisplay({ objective }: Readonly<ObjectiveDisplayProps>) {
  return (
    <Box sx={ObjectiveDisplayStyles.container}>
      <RichTextDisplay
        content={objective.planOfAction || 'N/A'}
        label={OBJECTIVE_LABELS.PLAN_OF_ACTION}
        mandatory
      />
      <RichTextDisplay
        content={objective.prerequisites || 'N/A'}
        label={OBJECTIVE_LABELS.PREREQUISITES}
      />
      <Box sx={ObjectiveDisplayStyles.datePickerContainer}>
        <Typography sx={ObjectiveDisplayStyles.datePickerLabel}>
          {OBJECTIVE_LABELS.TARGET_COMPLETION_DATE}
          <Box component="span" sx={ObjectiveDisplayStyles.mandatoryAsterisk}>
            *
          </Box>
        </Typography>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            value={dayjs(objective.targetCompletionDate)}
            format="DD-MM-YYYY"
            readOnly
            slotProps={{
              textField: {
                sx: ObjectiveDisplayStyles.datePickerTextField
              }
            }}
          />
        </LocalizationProvider>
      </Box>
      <RichTextDisplay
        content={objective.successCriteria || 'N/A'}
        label={OBJECTIVE_LABELS.SUCCESS_CRITERIA}
        mandatory
      />
    </Box>
  );
}

export default ObjectiveDisplay;
