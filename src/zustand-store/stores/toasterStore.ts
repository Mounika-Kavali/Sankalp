/**
 * TOASTER STORE — Zustand
 * ─────────────────────────────────────────────────────────────────────────────
 * RTK equivalent → src/slices/toaster/toasterSlice.ts
 *
 * CONCEPTS COVERED IN THIS FILE:
 *  1. Simple synchronous store (no async)
 *  2. Zustand as a replacement for pure UI state slices
 *  3. Subscribing to store OUTSIDE React (replaces store.subscribe in ToastProvider)
 *  4. getState() — reading state outside components
 *
 * KEY DIFFERENCE FROM RTK:
 *  RTK toasterSlice needed a ToastProvider that called store.subscribe() to
 *  bridge Redux state → react-hot-toast side effects.
 *  With Zustand, you can subscribe directly: useToasterStore.subscribe(listener)
 *  No Provider needed for this pattern.
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ToasterReduxType, ToasterType } from '@/constants/enum';

// ─── External subscription (replaces ToastProvider's store.subscribe) ─────────
// CONCEPT: Zustand subscribe() outside React
// This is called once at app startup (in main.tsx or a bootstrap file).
// It fires react-hot-toast whenever isVisible becomes true.
// No React Provider or useEffect needed.
import { showToast as showHotToast } from '@/services/toastService';

// ─── Types ────────────────────────────────────────────────────────────────────
interface ToastState {
  message: string;
  type: ToasterReduxType;
  isVisible: boolean;
}

interface ToastActions {
  showToast: (_message: string, _type: ToasterReduxType) => void;
  hideToast: () => void;
}

export type ToasterStore = ToastState & ToastActions;

// ─── Type mapper (same as mapToasterType in RTK slice) ────────────────────────
export const mapToasterType = (type: ToasterReduxType): ToasterType => {
  const map: Record<ToasterReduxType, ToasterType> = {
    [ToasterReduxType.SUCCESS]: 'success',
    [ToasterReduxType.ERROR]: 'error',
    [ToasterReduxType.WARNING]: 'warning',
    [ToasterReduxType.INFO]: 'info'
  };
  return map[type] ?? 'info';
};

// ─── Store ────────────────────────────────────────────────────────────────────
export const useToasterStore = create<ToasterStore>()(
  devtools(
    (set) => ({
      message: '',
      type: ToasterReduxType.INFO,
      isVisible: false,

      showToast: (message, type) => set({ message, type, isVisible: true }),
      hideToast: () => set((state) => ({ ...state, isVisible: false }))
    }),
    { name: 'HRMS/ToasterStore' }
  )
);

let lastMessage = '';

export const initToasterSubscription = () => useToasterStore.subscribe((state) => {
  if (state.isVisible && state.message !== lastMessage) {
    lastMessage = state.message;
    showHotToast(state.message, mapToasterType(state.type));
  }
});

// ─── Selectors ────────────────────────────────────────────────────────────────
export const toasterSelectors = {
  isVisible: (s: ToasterStore) => s.isVisible,
  message: (s: ToasterStore) => s.message,
  type: (s: ToasterStore) => s.type
};
