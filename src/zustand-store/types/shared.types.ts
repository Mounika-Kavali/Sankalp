/**
 * ZUSTAND SHARED TYPES
 * ─────────────────────────────────────────────────────────────────────────────
 * Mirrors the LoadingState pattern used across all RTK slices.
 * In Zustand we keep the same type so migration is a 1-to-1 swap.
 */

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

/** Generic async slice shape — every store slice that fetches data uses this */
export interface AsyncSlice<T> {
  data: T;
  loading: LoadingState;
  error: string | null;
}

/** Utility: build the default async slice initial state */
export const makeAsyncSlice = <T>(data: T): AsyncSlice<T> => ({
  data,
  loading: 'idle',
  error: null
});
