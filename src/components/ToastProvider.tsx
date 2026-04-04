import {
  useEffect, useCallback, ReactNode, useMemo, useRef
} from 'react';
import { ToasterType } from '../constants/enum';
import { showToast as showHotToast, dismissToast, dismissAllToasts } from '../services/toastService';
import ToastContext from '../contexts/ToastContext';
import { store } from '../store';
import { mapToasterType } from '../slices/toaster/toasterSlice';

interface ToastProviderProps {
  children: ReactNode;
}

/**
 * ToastProvider subscribes to the Redux store and fires react-hot-toast
 * whenever toaster.isVisible flips to true. This keeps the toasterSlice
 * reducer pure (no side effects inside reducers).
 */
function ToastProvider({ children }: ToastProviderProps) {
  const lastMessageRef = useRef<string>('');

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const { toaster } = store.getState();
      if (toaster.isVisible && toaster.message !== lastMessageRef.current) {
        lastMessageRef.current = toaster.message;
        showHotToast(toaster.message, mapToasterType(toaster.type));
      }
    });
    return unsubscribe;
  }, []);

  const showToast = useCallback(
    (message: string, type: ToasterType = 'info', duration = 3000) => showHotToast(message, type, { duration }),
    []
  );

  const value = useMemo(
    () => ({ showToast, dismissToast, dismissAllToasts }),
    [showToast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export default ToastProvider;
