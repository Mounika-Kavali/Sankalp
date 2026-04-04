import { useCallback, ReactNode, useMemo } from 'react';
import { ToasterType } from '../constants/enum';
import { showToast as showHotToast, dismissToast, dismissAllToasts } from '../services/toastService';
import ToastContext from '../contexts/ToastContext';

interface ToastProviderProps {
  children: ReactNode;
}

function ToastProvider({ children }: ToastProviderProps) {
  const showToast = useCallback(
    (message: string, type: ToasterType = 'info', duration = 3000) => showHotToast(message, type, { duration }),
    []
  );

  const value = useMemo(() => ({
    showToast,
    dismissToast,
    dismissAllToasts
  }), [showToast]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export default ToastProvider;
