/**
 * Proper Redux middleware (store API → next → action pattern).
 * Logs every dispatched action + resulting state in development only.
 * This replaces the misnamed httpMiddleware which is just an Axios factory.
 */
import type { Middleware } from '@reduxjs/toolkit';

const isDev = import.meta.env.DEV;

const reduxLogger: Middleware = (storeAPI) => (next) => (action) => {
  if (!isDev) return next(action);

  const typedAction = action as { type?: string };
  console.group(`[Redux] ${typedAction?.type ?? 'unknown'}`);
  console.log('prev state:', storeAPI.getState());
  console.log('action:', action);
  const result = next(action);
  console.log('next state:', storeAPI.getState());
  console.groupEnd();
  return result;
};

export default reduxLogger;
