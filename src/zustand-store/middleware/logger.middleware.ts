/**
 * ZUSTAND LOGGER MIDDLEWARE
 * ─────────────────────────────────────────────────────────────────────────────
 * CONCEPT COVERED: Custom Middleware in Zustand
 *
 * RTK equivalent  → src/middlewares/reduxLogger.ts
 *
 * In RTK  : middleware is a curried function (store => next => action => ...)
 *           added to configureStore({ middleware }).
 *
 * In Zustand: middleware is a higher-order function that wraps `set`.
 *             You compose it with `create(logger(devtools(immer(...))))`.
 *
 * Key difference: Zustand middleware wraps the STATE SETTER, not an action
 * dispatcher. There is no action type string — you log the state diff instead.
 */

import type { StateCreator, StoreMutatorIdentifier } from 'zustand';

// Public type — used by callers to annotate the middleware signature
export type Logger = <
  T,
  Mps extends [StoreMutatorIdentifier, unknown][] = [],
  Mcs extends [StoreMutatorIdentifier, unknown][] = [],
>(
  _f: StateCreator<T, Mps, Mcs>,
  _name?: string,
) => StateCreator<T, Mps, Mcs>;

// Internal implementation type — no mutator variance needed
type LoggerImpl = <T>(
  _f: StateCreator<T, [], []>,
  _name?: string,
) => StateCreator<T, [], []>;

type SetFn<T> = (_state: T | Partial<T> | ((_s: T) => T | Partial<T>), _replace?: boolean) => void;

const isDev = import.meta.env.DEV;

/**
 * logger middleware — wraps every `set` call and logs prev/next state.
 * Usage: create(logger(storeCreator, 'StoreName'))
 */
const loggerImpl: LoggerImpl = (config, name = 'ZustandStore') => (set, get, store) => config(
  (stateOrUpdater, shouldReplace) => {
    if (isDev) {
      const prev = get();
      // eslint-disable-next-line no-console
      console.group(`[Zustand:${name}] state update`);
      // eslint-disable-next-line no-console
      console.log('prev state:', prev);
      // eslint-disable-next-line no-console
      console.log('update:', stateOrUpdater);
      (set as SetFn<typeof prev>)(stateOrUpdater, shouldReplace);
      // eslint-disable-next-line no-console
      console.log('next state:', get());
      // eslint-disable-next-line no-console
      console.groupEnd();
    } else {
      (set as SetFn<ReturnType<typeof get>>)(stateOrUpdater, shouldReplace);
    }
  },
  get,
  store
);

export default loggerImpl as unknown as Logger;
