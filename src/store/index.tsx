import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import rootReducer, { RootState } from '@/store/rootReducer';
import reduxLogger from '@/middlewares/reduxLogger';

const isDev = import.meta.env.DEV;

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    const base = getDefaultMiddleware();
    return isDev ? base.concat(reduxLogger) : base;
  },
  devTools: isDev ? { name: 'HRMS', maxAge: 50 } : false
});

export type AppDispatch = typeof store.dispatch;
export type { RootState };
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

export { useAppDispatch, useAppSelector } from './hooks';
