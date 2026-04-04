import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '@/slices/auth/authSlice';
import competencyReducer from '@/slices/competency/competencySlice';
import appraisalReducer from '@/slices/appraisal/appraisalSlice';
import userDetailsReducer from '@/slices/userDetails/userDetailsSlice';
import employeeDetailsReducer from '@/slices/employeeDetails/employeeDetailsSlice';
import objectiveReducer from '@/slices/objective/objectiveSlice';
import eventReducer from '@/slices/event/eventSlice';
import reportsReducer from '@/slices/reports/reportsSlice';
import employeePerformanceReducer from '@/slices/employeePerformance/employeePerformanceSlice';
import appraisalButtonReducer from '@/slices/appraisal/appraisalButtonSlice';
import toasterReducer from "@/slices/toaster/toasterSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  competency: competencyReducer,
  appraisal: appraisalReducer,
  userDetails: userDetailsReducer,
  employeeDetails: employeeDetailsReducer,
  objective: objectiveReducer,
  event: eventReducer,
  reports: reportsReducer,
  employeePerformance: employeePerformanceReducer,
  appraisalButton: appraisalButtonReducer,
  toaster: toasterReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
