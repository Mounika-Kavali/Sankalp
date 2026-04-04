import { ActionReducerMapBuilder, PayloadAction, Action } from '@reduxjs/toolkit';
import { EventState } from './eventTypes';
import {
  fetchEventRelatedDataAction,
  fetchEmployeeOneOnOneEventsThunk,
  createOneOnOneEventAction,
  updateOneOnOneEventAction,
  fetchOneOnOneEventQAAction,
  updateOneOnOneEventQAAction
} from './eventActions';

const addEventReducers = (builder: ActionReducerMapBuilder<EventState>) => {
  builder
    .addCase(fetchEventRelatedDataAction.fulfilled, (state, action) => ({
      ...state,
      eventRelatedData: action.payload
    }))
    .addCase(fetchEmployeeOneOnOneEventsThunk.fulfilled, (state, action) => ({
      ...state,
      employeeEvents: action.payload
    }))
    .addCase(createOneOnOneEventAction.fulfilled, (state) => ({
      ...state,
      employeeEvents: state.employeeEvents || []
    }))
    .addCase(updateOneOnOneEventAction.fulfilled, (state) => ({
      ...state,
      employeeEvents: state.employeeEvents || []
    }))
    .addCase(fetchOneOnOneEventQAAction.fulfilled, (state, action) => ({
      ...state,
      oneOnOneEventQA: action.payload
    }))
    .addCase(updateOneOnOneEventQAAction.fulfilled, (state, action) => ({
      ...state,
      oneOnOneEventQA: action.payload
    }))
    .addMatcher(
      (action: Action) => action.type.startsWith('event/') && action.type.endsWith('/pending'),
      (state) => ({ ...state, loading: 'pending' as const, error: null })
    )
    .addMatcher(
      (action: Action) => action.type.startsWith('event/') && action.type.endsWith('/fulfilled'),
      (state) => ({ ...state, loading: 'succeeded' as const, error: null })
    )
    .addMatcher(
      (action): action is PayloadAction<string> => action.type.startsWith('event/') && action.type.endsWith('/rejected'),
      (state, action) => ({ ...state, loading: 'failed' as const, error: action.payload })
    );
};

export default addEventReducers;
