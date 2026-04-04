import {
  Box,
  TextField,
  Typography,
  Autocomplete,
  Chip,
  CircularProgress
} from "@mui/material";
import { SharePerformanceModalProps } from "../goalsDetails.types";
import { TEXTS } from "../goalsDetails.constants";
import PopupStructure from "@/common/modals/PopupStructure";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import ContainedButton from "@/common/buttons/ContainedButton";
import { useSharePerformanceLogic } from "../goalsDetails.hooks";
import { SharePerformanceModalStyles } from "../goalsDetails.styles";

function SharePerformanceModal({
  open,
  onClose,
  currentReviewPeriodId
}: Readonly<SharePerformanceModalProps>) {
  const {
    selectedReviewers,
    comment,
    searchTerm,
    filteredEmployees,
    isLoading,
    isSharing,
    isShareDisabled,
    getAlreadyInvitedCount,
    handleSearchChange,
    handleCommentChange,
    handleShare,
    handleClose,
    handleReviewerSelect
  } = useSharePerformanceLogic({ open, currentReviewPeriodId, onClose });

  const customActions = (
    <Box sx={SharePerformanceModalStyles.actionButtonsContainer}>
      <OutlinedButton sx={SharePerformanceModalStyles.closeButton} onClick={handleClose}>
        Close
      </OutlinedButton>
      <ContainedButton
        onClick={handleShare}
        disabled={isShareDisabled}
      >
        {isSharing ? TEXTS.SHARING_BUTTON_LABEL : TEXTS.SHARE_BUTTON_LABEL}
      </ContainedButton>
    </Box>
  );

  return (
    <PopupStructure
      open={open}
      onClose={handleClose}
      title={TEXTS.SHARE_MODAL_TITLE}
      maxWidth="sm"
      customActions={customActions}
    >
      <Autocomplete
        multiple
        id="reviewers-select"
        options={filteredEmployees}
        getOptionLabel={(option) => option.fullName || option.displayName}
        value={selectedReviewers}
        onChange={handleReviewerSelect}
        filterOptions={(options) => options}
        loading={isLoading}
        noOptionsText={
          searchTerm ? TEXTS.NO_EMPLOYEE_FOUND : TEXTS.START_TYPING_SEARCH
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            label="Select Reviewers"
            placeholder={TEXTS.SHARE_SEARCH_PLACEHOLDER}
            required
            onChange={handleSearchChange}
            value={searchTerm}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {isLoading && <CircularProgress color="inherit" size={20} />}
                  {params.InputProps.endAdornment}
                </>
              )
            }}
          />
        )}
        renderTags={(value, getTagProps) => value.map((option, index) => (
          <Chip
            label={option.fullName || option.displayName}
            {...getTagProps({ index })}
          />
        ))}
        renderOption={(props, option) => (
          <Box component="li" {...props} key={option.employeeId}>
            <Box>
              <Typography variant="body2">
                {option.fullName || option.displayName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {option.email}
                {' '}
                •
                {option.employeeNumber}
              </Typography>
            </Box>
          </Box>
        )}
        sx={{ mb: 2 }}
      />

      {getAlreadyInvitedCount() > 0 && (
      <Typography variant="body2" sx={SharePerformanceModalStyles.invitedReviewersText}>
        {TEXTS.ALREADY_SHARED_WITH_LABEL}
        {' '}
        {getAlreadyInvitedCount()}
        {' '}
        {getAlreadyInvitedCount() > 1 ? 'reviewers' : 'reviewer'}
        (s)
      </Typography>
      )}

      <Box sx={{ mt: 1 }}>
        <TextField
          multiline
          rows={4}
          fullWidth
          variant="outlined"
          label="Comment"
          value={comment}
          onChange={handleCommentChange}
          placeholder={TEXTS.COMMENT_PLACEHOLDER}
          required
        />
      </Box>
    </PopupStructure>
  );
}

export default SharePerformanceModal;
