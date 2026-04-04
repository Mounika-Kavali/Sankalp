import { Controller } from 'react-hook-form';
import {
  FormControlLabel,
  Switch,
  Typography,
  Chip,
  Box,
  Stack,
  Collapse,
  Paper,
  Grid
} from '@mui/material';
import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { TimePicker, DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import React from 'react';
import Icon from '@/components/icons/Icon';
import PopupStructure from '@/common/modals/PopupStructure';
import FormSelectField from '@/common/FormSelectField';
import FormTextField from '@/common/FormTextField';
import ContainedButton from '@/common/buttons/ContainedButton';
import OutlinedButton from '@/common/buttons/OutlinedButton';
import { getOrdinalSuffix } from '@/utils/commonUtils';

import { meetingSchedulerStyles } from '../events.styles';
import { EVENT_PLACEHOLDERS, REPEAT_COUNTS } from '../events.constants';
import { MeetingSchedulerProps } from '../events.types';
import { useMeetingSchedulerForm } from '../events.hooks';

function MeetingScheduler(props: Readonly<MeetingSchedulerProps>) {
  const { open, onClose, isEditing } = props;
  const {
    control,
    errors,
    watchedValues,
    duration,
    maxDate,
    recurrencePatternOptions,
    ordinalDayInfo,
    recurrencePreview,
    handleRecurringToggle,
    handleRecurrenceStartDateChange,
    onSubmit
  } = useMeetingSchedulerForm(props);

  const { isRecurring, recurrence } = watchedValues;

  const customActions = (
    <Box sx={meetingSchedulerStyles.actionButtonContainer}>
      <OutlinedButton onClick={onClose}>Close</OutlinedButton>
      <ContainedButton onClick={onSubmit}>
        {isEditing ? 'Update' : 'Schedule'}
      </ContainedButton>
    </Box>
  );

  const content = (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Stack component="form" sx={meetingSchedulerStyles.formContainer} noValidate>
        <Stack sx={meetingSchedulerStyles.formRow}>
          <Controller
            name="date"
            control={control}
            render={({ field }) => (
              <DatePicker
                label="Meeting Date"
                value={dayjs(field.value, 'DD-MM-YYYY')}
                onChange={(newDate) => field.onChange(newDate?.format('DD-MM-YYYY'))}
                disabled={isRecurring}
                format="DD-MM-YYYY"
                minDate={dayjs()}
                maxDate={maxDate}
                sx={meetingSchedulerStyles.formControl}
                slotProps={{
                  ...meetingSchedulerStyles.pickerSlotProps,
                  textField: {
                    fullWidth: true,
                    error: !!errors.date,
                    helperText: errors.date?.message
                  }
                }}
              />
            )}
          />
          <Controller
            name="startTime"
            control={control}
            render={({ field }) => (
              <TimePicker
                label="Start Time"
                value={field.value}
                onChange={(time) => field.onChange(time)}
                views={['hours', 'minutes']}
                sx={meetingSchedulerStyles.formControl}
                slotProps={{
                  ...meetingSchedulerStyles.pickerSlotProps,
                  popper: {
                    sx: meetingSchedulerStyles.hideScrollbar
                  },
                  textField: {
                    fullWidth: true,
                    error: !!errors.startTime,
                    helperText: errors.startTime?.message
                  }
                }}
              />
            )}
          />
          <Controller
            name="endTime"
            control={control}
            render={({ field }) => (
              <TimePicker
                label="End Time"
                value={field.value}
                onChange={(time) => field.onChange(time)}
                views={['hours', 'minutes']}
                sx={meetingSchedulerStyles.formControl}
                slotProps={{
                  ...meetingSchedulerStyles.pickerSlotProps,
                  popper: {
                    sx: meetingSchedulerStyles.hideScrollbar
                  },
                  textField: {
                    fullWidth: true,
                    error: !!errors.endTime,
                    helperText: errors.endTime?.message
                  }
                }}
              />
            )}
          />
        </Stack>
        <Chip
          size="small"
          label={duration > 0 ? `Duration: ${duration} minutes` : 'Invalid time range'}
          variant="outlined"
          color={duration > 0 ? 'primary' : 'error'}
          sx={{ alignSelf: 'flex-start' }}
        />
        <Controller
          name="isRecurring"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={(
                <Switch
                  checked={field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                    handleRecurringToggle(e.target.checked);
                  }}
                />
              )}
              label="Make recurring"
              sx={{ width: "35%" }}
            />
          )}
        />
        <Collapse in={isRecurring}>
          <Paper sx={meetingSchedulerStyles.recurringSection} variant="outlined">
            <Stack spacing={2}>
              <Typography variant="subtitle1" fontWeight="600">
                Recurrence Settings
              </Typography>
              <Grid container spacing={2}>
                {/* Row 1 */}
                <Grid item xs={12} sm={6}>
                  <FormSelectField
                    name="recurrence.frequency"
                    control={control}
                    label="Frequency"
                    options={recurrencePatternOptions}
                    sx={{ width: '100%', minWidth: 'unset' }}
                    customFormControlProps={{ fullWidth: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormSelectField
                    name="recurrence.interval"
                    control={control}
                    label="Repeat Every"
                    options={REPEAT_COUNTS}
                    sx={{ width: '100%', minWidth: 'unset' }}
                    customFormControlProps={{ fullWidth: true }}
                  />
                </Grid>

                {/* Row 2 */}
                <Grid item xs={12} sm={6}>
                  <Box>
                    <Controller
                      name="recurrence.startDate"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          label="Starts On"
                          value={dayjs(field.value, 'DD-MM-YYYY')}
                          onChange={(newDate) => {
                            const formatted = newDate?.format('DD-MM-YYYY');
                            if (formatted) {
                              field.onChange(formatted);
                              handleRecurrenceStartDateChange(formatted);
                            }
                          }}
                          format="DD-MM-YYYY"
                          minDate={dayjs()}
                          maxDate={maxDate}
                          sx={{ ...meetingSchedulerStyles.formControl, width: '100%' }}
                          slotProps={{
                            ...meetingSchedulerStyles.pickerSlotProps,
                            popper: { sx: meetingSchedulerStyles.hideScrollbar },
                            textField: {
                              fullWidth: true,
                              error: !!errors.recurrence?.startDate,
                              helperText: errors.recurrence?.startDate?.message
                            }
                          }}
                        />
                      )}
                    />
                    <Typography sx={meetingSchedulerStyles.ordinalText}>
                      On the
                      {' '}
                      {getOrdinalSuffix(ordinalDayInfo.ordinalWeek)}
                      {' '}
                      {ordinalDayInfo.weekDay}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller
                    name="recurrence.endDate"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        label="Ends On"
                        value={dayjs(field.value, 'DD-MM-YYYY')}
                        onChange={(newDate) => field.onChange(newDate?.format('DD-MM-YYYY'))}
                        format="DD-MM-YYYY"
                        minDate={dayjs(recurrence?.startDate, 'DD-MM-YYYY').add(1, 'day')}
                        maxDate={maxDate}
                        sx={{ ...meetingSchedulerStyles.formControl, width: '100%' }}
                        slotProps={{
                          ...meetingSchedulerStyles.pickerSlotProps,
                          popper: { sx: meetingSchedulerStyles.hideScrollbar },
                          textField: {
                            fullWidth: true,
                            error: !!errors.recurrence?.endDate,
                            helperText: errors.recurrence?.endDate?.message
                          }
                        }}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </Stack>
            {recurrencePreview && (
            <Box sx={meetingSchedulerStyles.infoBox}>
              <Icon name="infoIcon" fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {recurrencePreview}
              </Typography>
            </Box>
            )}
          </Paper>
        </Collapse>
        <FormTextField
          name="notes"
          label="Notes (Optional)"
          control={control}
          multiline
          rows={3}
          placeholder={EVENT_PLACEHOLDERS.notesField}
          errorMessage={errors.notes?.message}
        />
      </Stack>
    </LocalizationProvider>
  );

  return (
    <PopupStructure
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit One-on-One Event' : 'Create One-on-One Event'}
      maxWidth="sm"
      fullWidth
      showCloseButton={false}
      customActions={customActions}
    >
      {content}
    </PopupStructure>
  );
}

export default React.memo(MeetingScheduler);
