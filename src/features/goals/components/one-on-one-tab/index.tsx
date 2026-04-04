import { useState, useMemo } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { useParams } from 'react-router-dom';
import ContainedButton from '@/common/buttons/ContainedButton';
import CustomTable from '@/common/customTable/CustomTable';
import ConfirmationModal from '@/common/modals/ConfirmationModal';
import CustomPagination from '@/common/customTable/CustomPagination';
import DynamicSkeleton from '@/common/loaders/SkeletonLoader/DynamicSkeleton';
import { createTableViewSkeleton } from '@/common/loaders/SkeletonLoader/tableView';
import useResponsiveFontSizes from '@/hooks/useResponsiveFontSizes';
import useAppPagination from '@/hooks/useAppPagination';
import useToaster from '@/hooks/useToaster';
import {
  CONFIRM_DELETE_MESSAGE,
  EVENT_TITLE_TEXT,
  EVENT_TOAST_MESSAGES,
  ONEONONE_TABLE_HEADERS,
  ONE_ON_ONE_LIST_FIELDS
} from './events.constants';
import {
  useOneOnOneCellNavigation,
  useOneOnOneDeleteHandler,
  useOneOnOneDialogHandlers,
  useOneOnOneFetchData,
  usePaginatedEventData
} from './events.hooks';
import { oneOnOneIndexStyles } from './events.styles';
import MeetingScheduler from './components/MeetingScheduler';

export default function OneOnOneIndex() {
  const theme = useTheme();
  const { showToast } = useToaster();
  const { employeeId } = useParams<{ employeeId: string }>();
  const [refreshPage, setRefreshPage] = useState(false);
  const responsiveFontSize = useResponsiveFontSizes('0.8em');
  const tableViewSkeleton = useMemo(() => createTableViewSkeleton(), []);

  const { empEventRelatedData, empEventsData, userDetails } = useOneOnOneFetchData(
    employeeId || '',
    refreshPage
  );

  const {
    currentPage, pageSize, setCurrentPage, setPageSize
  } = useAppPagination();

  const { paginatedData, totalCount } = usePaginatedEventData(
    empEventsData,
    currentPage,
    pageSize
  );

  const {
    dialogState,
    handleDialogOpen,
    handleDialogClose,
    handleScheduleConfirm,
    handleEditEvent
  } = useOneOnOneDialogHandlers(setRefreshPage, employeeId || '');

  const {
    confirmModalState,
    setConfirmModalState,
    handleDeleteEvent
  } = useOneOnOneDeleteHandler(setRefreshPage);

  const { handleCellClick } = useOneOnOneCellNavigation(employeeId || '');

  const isLoading = !empEventRelatedData || !userDetails;

  return (
    <Box>
      {isLoading ? (
        <DynamicSkeleton config={tableViewSkeleton} />
      ) : (
        <>
          <Box sx={oneOnOneIndexStyles.mainHeader.container}>
            <Typography
              variant="h5"
              sx={{ ...oneOnOneIndexStyles.mainHeader.typography, fontSize: responsiveFontSize }}
            >
              {EVENT_TITLE_TEXT}
            </Typography>
            <ContainedButton
              sx={oneOnOneIndexStyles.newEventButton(theme)}
              onClick={handleDialogOpen}
            >
              New Event
            </ContainedButton>
          </Box>

          <CustomTable
            data={paginatedData}
            headers={ONEONONE_TABLE_HEADERS}
            idField="empEventStatusId"
            currentSerial={(currentPage - 1) * pageSize + 1}
            isEditDisabled={false}
            isDeleteDisabled={false}
            onView={handleEditEvent}
            onDelete={(_e, _id, row) => {
              if (row?.status !== 'Scheduled') {
                setConfirmModalState({
                  open: false,
                  eventToDelete: null,
                  isDeleting: false
                });
                showToast(EVENT_TOAST_MESSAGES.whileDelete, 'error');
                return;
              }
              setConfirmModalState({
                open: true,
                eventToDelete: row,
                isDeleting: false
              });
            }}
            onCellClick={handleCellClick}
            clickableFields={[ONE_ON_ONE_LIST_FIELDS.SCHEDULED_ON]}
            iconName="editIcon"
          />

          <CustomPagination
            totalCount={totalCount}
            currentPage={currentPage}
            onPageChange={(_e, value) => setCurrentPage(value)}
            pageSize={pageSize}
            onPageSizeChange={(e) => setPageSize(Number(e.target.value))}
            disabled={totalCount <= 10}
          />

          {confirmModalState.open && confirmModalState.eventToDelete && (
            <ConfirmationModal
              show={confirmModalState.open}
              close={() => setConfirmModalState({
                open: false,
                eventToDelete: null,
                isDeleting: false
              })}
              message={`${CONFIRM_DELETE_MESSAGE} on ${confirmModalState.eventToDelete.scheduledOn}`}
              btn1Title="No"
              btn2Title={confirmModalState.isDeleting ? 'Deleting...' : 'Yes'}
              onClickBtn1={() => setConfirmModalState({
                open: false,
                eventToDelete: null,
                isDeleting: false
              })}
              onClickBtn2={handleDeleteEvent}
              btn1Color="warning"
              btn2Color="error"
            />
          )}

          {dialogState.open && empEventRelatedData && (
            <MeetingScheduler
              open={dialogState.open}
              onClose={handleDialogClose}
              onSchedule={handleScheduleConfirm}
              empEventRelatedData={empEventRelatedData}
              empId={employeeId || ''}
              mgrId={userDetails?.managerId || ''}
              editingEvent={dialogState.editingEvent}
              isEditing={dialogState.isEditing}
            />
          )}
        </>
      )}
    </Box>
  );
}
