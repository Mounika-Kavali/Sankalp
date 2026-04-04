import { createSlice } from '@reduxjs/toolkit';
import { EventState } from './eventTypes';
import addEventReducers from './eventReducers';

const initialState: EventState = {
  loading: 'idle',
  error: null,
  oneOnOneEvents: [],
  eventRelatedData: null,
  employeeEvents: [],
  oneOnOneEventQA: {
    empEventStatusId: '',
    empFeedback: '',
    mgrFeedback: '',
    responseDetails: [],
    eventDate: '',
    eventStatus: '',
    managerId: '',
    managerName: '',
    employeeName: ''
  }
};

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {},
  extraReducers: addEventReducers
});

export default eventSlice.reducer;
