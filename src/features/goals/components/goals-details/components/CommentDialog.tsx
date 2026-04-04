import { Button, Box } from '@mui/material';
import PopupStructure from '@/common/modals/PopupStructure';
import FormSelectField from '@/common/FormSelectField';
import FormTextField from '@/common/FormTextField';
import { getRatingOptions } from '@/utils/commonUtils';

import { DIALOG_CONSTANTS } from '../goalsDetails.constants';
import { CommentDialogProps } from '../goalsDetails.types';
import { useCommentDialogLogic } from '../goalsDetails.hooks';

function CommentDialog(props: Readonly<CommentDialogProps>) {
  const { open, onClose } = props;
  const {
    control,
    handleSubmit,
    isValid,
    loading,
    dialogTitle,
    handleCancel,
    onValidSubmit,
    isRatingFieldRequired,
    isSharedEmployeeAppraisalForm
  } = useCommentDialogLogic(props);

  const RATING_OPTIONS = getRatingOptions(false);

  const customActions = (
    <>
      <Button onClick={handleCancel} variant="outlined" color="primary" disabled={loading}>
        Cancel
      </Button>
      <Button
        onClick={handleSubmit(onValidSubmit)}
        variant="contained"
        color="primary"
        disabled={!isValid}
      >
        Submit
      </Button>
    </>
  );

  return (
    <PopupStructure
      open={open}
      onClose={onClose}
      title={dialogTitle}
      maxWidth="sm"
      showCloseButton={false}
      customActions={customActions}
    >
      <Box>
        {isRatingFieldRequired && (
          <FormSelectField
            name="overallRating"
            label={DIALOG_CONSTANTS.RATING_FIELD_LABEL}
            control={control}
            options={RATING_OPTIONS}
            emptyOptionLabel={DIALOG_CONSTANTS.RATING_FIELD_PLACEHOLDER}
            required={isRatingFieldRequired && !isSharedEmployeeAppraisalForm}
            labelId="overall-rating-select-label"
            sx={{ width: '300px', mb: 2 }}
            customLabelProps={{
              sx: { color: '#4A5568', fontWeight: 600 }
            }}
          />
        )}
        <FormTextField
          name="comment"
          label={DIALOG_CONSTANTS.COMMENT_FIELD_LABEL}
          multiline
          required
          control={control}
          rows={4}
          placeholder={DIALOG_CONSTANTS.COMMENT_FIELD_PLACEHOLDER}
          customInputProps={{
            sx: { color: '#4A5568', fontWeight: 600 }
          }}
        />
      </Box>
    </PopupStructure>
  );
}

export default CommentDialog;
