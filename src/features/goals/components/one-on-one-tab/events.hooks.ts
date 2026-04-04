import React, {
  useCallback, useEffect, useMemo, useState
} from "react";
import { useDispatch } from "react-redux";
import dayjs from "dayjs";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppDispatch, useAppSelector } from "@/store";
import {
  selectEventRelatedData,
  selectEmployeeEvents,
  selectOneOnOneEventQA
} from "@/slices/event/eventSelectors";
import { selectUserData } from "@/slices/userDetails/userDetailsSelectors";
import {
  createOneOnOneEventAction, fetchEmployeeOneOnOneEventsAction,
  fetchEventRelatedDataAction, fetchOneOnOneEventQAAction, updateOneOnOneEventAction,
  updateOneOnOneEventQAAction
} from "@/slices/event/eventActions";
import { IEmpEventQA, IEmpEventSchedule, IEmployeeEvent } from "@/interfaces/eventInterface";
import { deleteItems } from "@/controllers/ApiController";
import { showToast } from "@/slices/toaster/toasterSlice";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants/messages";
import { ToasterReduxType } from "@/constants/enum";
import useAppNavigation from "@/hooks/useAppNavigation";
import paths from "@/paths";
import { oneOnOnesAPI } from "@/constants/APIs";
import createLogger from "@/utils/logger";
import { MeetingData, MeetingSchedulerProps, OrdinalDayInfo } from "./events.types";
import { meetingDataSchema } from "@/utils/validations/eventValidations";
import {
  createInitialMeetingData, DEFAULT_DURATION_MINUTES, EVENT_TOAST_MESSAGES, FIELD_PERMISSIONS
} from "./events.constants";
import { getOrdinalSuffix, getWeekdayOrdinal } from "@/utils/commonUtils";
import AuditDetails from "@/components/AuditDetails";
import useToaster from "@/hooks/useToaster";
import { oneOnOneQuesSchema, OneOnOneQuesSchema } from "@/utils/validations/oneOnOneQuesValidations";
import { getItemFromStorage } from "@/utils/browserStorage";
import { EMPLOYEEID } from "@/constants/key-names";

export const useOneOnOneFetchData = (employeeId: string, refreshPage: boolean) => {
  const dispatch: AppDispatch = useDispatch();
  const empEventRelatedData = useAppSelector(selectEventRelatedData);
  const empEventsData = useAppSelector(selectEmployeeEvents);
  const userDetails = useAppSelector(selectUserData);

  useEffect(() => {
    dispatch(fetchEventRelatedDataAction());
  }, [dispatch]);

  useEffect(() => {
    const eventId = empEventRelatedData?.eventsData[0]?.eventId || "";
    if (employeeId && eventId) {
      dispatch(fetchEmployeeOneOnOneEventsAction(eventId, employeeId));
    }
  }, [dispatch, employeeId, empEventRelatedData, refreshPage]);

  return { empEventRelatedData, empEventsData, userDetails };
};

export const usePaginatedEventData = (
  empEventsData: IEmployeeEvent[],
  currentPage: number,
  pageSize: number
) => {
  const [paginatedData, setPaginatedData] = useState<IEmployeeEvent[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    if (Array.isArray(empEventsData)) {
      setTotalCount(empEventsData.length);

      const formattedData = empEventsData.map((event) => ({
        ...event,
        eventDate: event.eventDate ? new Date(event.eventDate).toLocaleDateString('en-GB') : 'N/A',
        scheduledOn: event.scheduledOn ? new Date(event.scheduledOn).toLocaleDateString('en-GB') : 'N/A'
      }));

      const paginated = formattedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
      setPaginatedData(paginated);
    } else {
      setTotalCount(0);
      setPaginatedData([]);
    }
  }, [empEventsData, currentPage, pageSize]);

  return { paginatedData, totalCount };
};

export const useOneOnOneDialogHandlers = (
  setRefreshPage: React.Dispatch<React.SetStateAction<boolean>>,
  targetEmployeeId: string
) => {
  const dispatch: AppDispatch = useDispatch();
  const { showToast: showToastMessage } = useToaster();
  const empEventsData = useAppSelector(selectEmployeeEvents);
  const empEventRelatedData = useAppSelector(selectEventRelatedData);

  const [dialogState, setDialogState] = useState({
    open: false,
    confirm: false,
    selectedDate: null as dayjs.Dayjs | null,
    empEventStatusId: null as string | null,
    editingEvent: null as IEmployeeEvent | null,
    isEditing: false
  });

  const handleDialogOpen = () => setDialogState((prev) => ({
    ...prev, open: true, isEditing: false, editingEvent: null
  }));
  const handleDialogClose = () => setDialogState({
    open: false,
    confirm: false,
    selectedDate: null,
    empEventStatusId: null,
    editingEvent: null,
    isEditing: false
  });

  const handleScheduleConfirm = async (payloadData: IEmpEventSchedule) => {
    setDialogState((prev) => ({ ...prev, confirm: true }));
    if (payloadData?.empEventId) {
      await dispatch(updateOneOnOneEventAction(payloadData));
    } else {
      await dispatch(createOneOnOneEventAction(payloadData));
    }

    // Always fetch updated events after successful creation/update
    const eventId = payloadData.eventId || empEventRelatedData?.eventsData?.find((event) => event.eventName.toLowerCase().includes('one-on-one'))?.eventId || empEventRelatedData?.eventsData[0]?.eventId || "";
    if (targetEmployeeId && eventId) {
      dispatch(fetchEmployeeOneOnOneEventsAction(eventId, targetEmployeeId));
    }

    setRefreshPage((prev) => !prev);
  };

  const handleEditEvent = (id: string) => {
    const eventToEdit = empEventsData?.find((item) => item.empEventStatusId === id);
    if (eventToEdit?.status?.toLowerCase() === 'completed') {
      showToastMessage(EVENT_TOAST_MESSAGES.whileEdit, "error");
      return;
    }
    setDialogState((prev) => ({
      ...prev,
      open: true,
      isEditing: true,
      editingEvent: eventToEdit ?? null,
      empEventStatusId: id
    }));
  };

  return {
    dialogState,
    handleDialogOpen,
    handleDialogClose,
    handleScheduleConfirm,
    handleEditEvent,
    setDialogState
  };
};

export const useOneOnOneDeleteHandler = (
  setRefreshPage: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const dispatch = useDispatch();
  const logger = createLogger('EVENT_DELETE_HANDLER_HOOK');
  const [confirmModalState, setConfirmModalState] = useState({
    open: false,
    eventToDelete: null as IEmployeeEvent | null,
    isDeleting: false
  });

  const handleDeleteEvent = async () => {
    setConfirmModalState((prev) => ({ ...prev, isDeleting: true }));
    try {
      const eventStatusId = confirmModalState?.eventToDelete?.empEventStatusId;
      await deleteItems(`${oneOnOnesAPI}/cancelEmpEvent/${eventStatusId}`);
      setRefreshPage((prev) => !prev);
      dispatch(showToast({ message: SUCCESS_MESSAGES.CANCEL('one on one event'), type: ToasterReduxType.SUCCESS }));
    } catch (error) {
      logger.error('Failed to delete one on one', error);
      dispatch(showToast({ message: ERROR_MESSAGES.CANCEL(`one on one event ${error}`), type: ToasterReduxType.ERROR }));
    } finally {
      setConfirmModalState((prev) => ({
        ...prev,
        open: false,
        eventToDelete: null,
        isDeleting: false
      }));
    }
  };

  return { confirmModalState, setConfirmModalState, handleDeleteEvent };
};

export const useOneOnOneCellNavigation = (employeeId: string) => {
  const { navigateTo, currentPath } = useAppNavigation();
  const handleCellClick = (_id: string, field: string, row: IEmployeeEvent) => {
    if (field === 'scheduledOn' && row.empEventStatusId) {
      const path = currentPath.includes('employee_one_on_one')
        ? paths.goal.employeeOneOnOneWithStatus.getPath(employeeId, row.empEventStatusId)
        : paths.goal.oneOnOneWithStatus.getPath(employeeId, row.empEventStatusId);
      navigateTo(path);
    }
  };
  return { handleCellClick };
};

export const useMeetingSchedulerForm = (props: MeetingSchedulerProps) => {
  const logger = createLogger('MEETING_SCHEDULER_HOOK');

  const {
    empEventRelatedData, empId, mgrId, editingEvent, isEditing, onSchedule, onClose
  } = props;

  const {
    control, handleSubmit, watch, setValue, reset, formState: { errors }, trigger
  } = useForm<MeetingData>({
    resolver: zodResolver(meetingDataSchema),
    defaultValues: createInitialMeetingData()
  });

  const watchedValues = watch();
  const {
    date, startTime, endTime, isRecurring, recurrence
  } = watchedValues;
  const maxDate = dayjs().add(6, 'month');
  const oneOnOneEvent = empEventRelatedData?.eventsData?.find((event) => event.eventName.toLowerCase().includes('one-on-one'));

  const recurrencePatternOptions = useMemo(
    () => empEventRelatedData?.recurrencePatternOptions
      ?.filter((p) => p.eventRecurrName.toLowerCase() === 'monthly')
      .map((p) => ({ value: p.eventRecurrPatternId, label: p.eventRecurrName })) || [],
    [empEventRelatedData]
  );

  const [ordinalDayInfo, setOrdinalDayInfo] = useState<OrdinalDayInfo>(
    getWeekdayOrdinal(recurrence?.startDate || dayjs().format('DD-MM-YYYY'))
  );

  useEffect(() => {
    if (isEditing && editingEvent) {
      const startDate = dayjs(editingEvent.startDate);
      const eventStartTime = dayjs(`${startDate.format('YYYY-MM-DD')} ${editingEvent.startTime}`);
      const eventEndTime = dayjs(`${startDate.format('YYYY-MM-DD')} ${editingEvent.endTime}`);
      const isRecurringEvent = Boolean(editingEvent.eventRecurrencePatternId);

      reset({
        date: startDate.format('DD-MM-YYYY'),
        startTime: eventStartTime,
        endTime: eventEndTime,
        isRecurring: isRecurringEvent,
        notes: editingEvent.description || '',
        recurrence: isRecurringEvent
          ? {
            frequency: editingEvent.eventRecurrencePatternId!,
            interval: editingEvent.repeatEvery || 1,
            startDate: startDate.format('DD-MM-YYYY'),
            endDate: dayjs(editingEvent.endDate).format('DD-MM-YYYY')
          }
          : createInitialMeetingData().recurrence
      });
    } else {
      reset(createInitialMeetingData());
    }
  }, [isEditing, editingEvent, reset]);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name !== 'startTime') return;
      const currentStartTime = value.startTime;
      if (!currentStartTime || !dayjs.isDayjs(currentStartTime)) return;

      const shouldUpdate = !isEditing || !value.endTime || (
        dayjs.isDayjs(value.endTime) && value.endTime.isSame(currentStartTime)
      );

      if (shouldUpdate) {
        const newEndTime = currentStartTime.add(DEFAULT_DURATION_MINUTES, 'minute');
        setValue('endTime', newEndTime, { shouldValidate: true });
        trigger('endTime');
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue, trigger, isEditing]);

  useEffect(() => {
    if (isRecurring && recurrence?.startDate) {
      setValue('date', recurrence.startDate);
      const res = getWeekdayOrdinal(recurrence.startDate);
      setOrdinalDayInfo(res);
    }
  }, [recurrence?.startDate, isRecurring, setValue]);

  const recurrencePreview = useMemo(() => {
    if (!isRecurring || !recurrence) return null;
    const { interval, startDate, endDate } = recurrence;
    const frequencyText = `month${interval > 1 ? 's' : ''}`;
    const ordinalText = getOrdinalSuffix(ordinalDayInfo.ordinalWeek);
    const { weekDay } = ordinalDayInfo;
    const formattedStartDate = dayjs(startDate, 'DD-MM-YYYY').format('MMM DD, YYYY');
    const formattedEndDate = dayjs(endDate, 'DD-MM-YYYY').format('MMM DD, YYYY');
    const intervalText = interval === 1 ? '' : `${interval} `;
    return `Occurs every ${intervalText}${frequencyText} on the ${ordinalText} ${weekDay} from ${formattedStartDate} to ${formattedEndDate}`;
  }, [isRecurring, recurrence?.interval, recurrence?.startDate,
    recurrence?.endDate, ordinalDayInfo]);

  const onSubmit = useCallback(async (data: MeetingData) => {
    if (!oneOnOneEvent) {
      logger.error('One-on-One event ID not found');
      return;
    }
    const auditDetailsObj = await AuditDetails(empId, false);
    const formatDateForPayload = (dateStr: string) => dayjs(dateStr, 'DD-MM-YYYY').format('YYYY-MM-DD');

    const basePayload: IEmpEventSchedule = {
      eventId: oneOnOneEvent.eventId,
      empId,
      mgrId,
      startDate: formatDateForPayload(data.date),
      endDate: data.isRecurring && data.recurrence
        ? formatDateForPayload(data.recurrence.endDate) : formatDateForPayload(data.date),
      startTime: data.startTime.format('HH:mm:ss'),
      endTime: data.endTime.format('HH:mm:ss'),
      description: data.notes || undefined,
      isRecurringEvent: data.isRecurring,
      createdBy: auditDetailsObj.createdBy ?? '',
      createdIp: auditDetailsObj.createdIp ?? '',
      modifiedBy: auditDetailsObj.modifiedBy ?? '',
      modifiedIp: auditDetailsObj.modifiedIp ?? ''
    };

    if (data.isRecurring && data.recurrence) {
      const dayId = empEventRelatedData?.daysOptions?.find((d: { dayName: string; }) => d.dayName.toLowerCase() === ordinalDayInfo.weekDay.toLowerCase())?.dayId || '';
      basePayload.recurringData = {
        nthDay: ordinalDayInfo.ordinalWeek,
        repeatedDayIds: dayId ? [dayId] : [],
        repeatEvery: data.recurrence.interval,
        recurrencePatternId: data.recurrence.frequency
      };
    }

    if (isEditing && editingEvent) {
      basePayload.empEventId = editingEvent.empEventId;
    }

    onSchedule(basePayload);
    onClose();
  }, [oneOnOneEvent, empId, mgrId, empEventRelatedData,
    ordinalDayInfo, isEditing, editingEvent, onSchedule, onClose]);

  const handleRecurringToggle = useCallback((checked: boolean) => {
    setValue('isRecurring', checked);
    if (checked) {
      setValue('recurrence', {
        startDate: date,
        endDate: dayjs().add(6, 'month').format('DD-MM-YYYY'),
        frequency: recurrencePatternOptions[0]?.value || '',
        interval: 1
      });
    }
  }, [setValue, date, recurrencePatternOptions]);

  const handleRecurrenceStartDateChange = useCallback((newStartDate: string) => {
    setValue('recurrence.startDate', newStartDate);
    setValue('date', newStartDate);
  }, [setValue]);

  const duration = useMemo(() => (endTime && startTime ? endTime.diff(startTime, 'minute') : 0), [startTime, endTime]);

  return {
    control,
    handleSubmit,
    errors,
    watchedValues,
    duration,
    maxDate,
    recurrencePatternOptions,
    ordinalDayInfo,
    recurrencePreview,
    handleRecurringToggle,
    handleRecurrenceStartDateChange,
    onSubmit: handleSubmit(onSubmit)
  };
};

export const useOneOnOneQuestionsForm = (eventStatusId: string | undefined) => {
  const dispatch: AppDispatch = useDispatch();
  const { showToast: updateToastMessage } = useToaster();

  const QADetails = useAppSelector(selectOneOnOneEventQA) || 'Scheduled';
  const employeeId = getItemFromStorage(EMPLOYEEID);
  const logger = createLogger('FETCH_UPDATE_EVENT_QA_HOOK');

  const [selectedRowData, setSelectedRowData] = useState<IEmpEventQA | null>(null);

  const displayName = QADetails?.employeeName?.trim() || "";
  const userRole = QADetails?.managerId === employeeId ? "manager" : "employee";
  const currentPermissions = FIELD_PERMISSIONS[userRole];
  const isEventQACompleted = QADetails?.eventStatus?.toLowerCase() === 'completed';

  useEffect(() => {
    if (eventStatusId) dispatch(fetchOneOnOneEventQAAction(eventStatusId));
  }, [eventStatusId, dispatch]);

  useEffect(() => {
    if (QADetails && eventStatusId) setSelectedRowData(QADetails);
  }, [QADetails, eventStatusId]);

  const getDefaultValues = (data: IEmpEventQA | null) => ({
    questions: data?.responseDetails?.map((response) => ({
      empEventResponseId: response.empEventResponseId,
      empNotes: response.empResponse || "",
      qname: response.questionDetails?.name || ""
    })) || [],
    employeeFeedback: data?.empFeedback || "",
    managerFeedback: data?.mgrFeedback || ""
  });

  const {
    control,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, isSubmitting }
  } = useForm<OneOnOneQuesSchema>({
    resolver: zodResolver(oneOnOneQuesSchema(userRole)),
    defaultValues: getDefaultValues(null),
    mode: "onBlur"
  });

  const { fields } = useFieldArray({
    control,
    name: "questions"
  });

  useEffect(() => {
    if (selectedRowData?.empEventStatusId) {
      reset(getDefaultValues(selectedRowData));
    }
  }, [selectedRowData, reset]);

  const onSubmit = async (data: OneOnOneQuesSchema) => {
    if (!selectedRowData?.empEventStatusId) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = {
      empEventStatusId: selectedRowData.empEventStatusId,
      empFeedback: data.employeeFeedback,
      responseDetails: data.questions.map((q) => ({
        empEventResponseId: q.empEventResponseId,
        empResponse: q.empNotes
      }))
    };

    if (userRole === "manager") payload.mgrFeedback = data.managerFeedback;

    try {
      await dispatch(updateOneOnOneEventQAAction(payload));
      if (eventStatusId) dispatch(fetchOneOnOneEventQAAction(eventStatusId));
    } catch (err) {
      logger.error("Error updating one-on-one data:", err);
      updateToastMessage(EVENT_TOAST_MESSAGES.qaResponseUpdate, "error");
    }
  };

  const handleCancel = () => {
    reset(getDefaultValues(selectedRowData));
  };

  return {
    selectedRowData,
    displayName,
    isEventQACompleted,
    currentPermissions,
    fields,
    control,
    handleSubmit,
    reset,
    trigger,
    errors,
    isSubmitting,
    onSubmit,
    handleCancel
  };
};
