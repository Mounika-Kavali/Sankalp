import toast, { ToastOptions } from 'react-hot-toast';
import { ToasterType } from '../constants/enum';

// Default toast options
const defaultOptions: ToastOptions = {
  duration: 3000,
  position: 'top-right',
  style: {
    padding: '16px',
    borderRadius: '8px',
    background: '#fff',
    color: '#333',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
  }
};

// Success toast style
const successStyle: Partial<ToastOptions> = {
  style: {
    ...defaultOptions.style,
    background: '#4caf50',
    color: '#fff'
  },
  icon: '✅'
};

// Warning toast style
const warningStyle: Partial<ToastOptions> = {
  style: {
    ...defaultOptions.style,
    background: '#ff9800',
    color: '#fff'
  },
  icon: '⚠️'
};

// Error toast style
const errorStyle: Partial<ToastOptions> = {
  style: {
    ...defaultOptions.style,
    background: '#f44336',
    color: '#fff'
  },
  icon: '❌'
};

// Info toast style
const infoStyle: Partial<ToastOptions> = {
  style: {
    ...defaultOptions.style,
    background: '#2196f3',
    color: '#fff'
  },
  icon: 'ℹ️'
};

/**
 * Show a toast notification
 * @param message The message to display
 * @param type The type of toast (success, warning, error, info)
 * @param options Additional toast options
 */
export const showToast = (
  message: string,
  type: ToasterType = 'info',
  options: ToastOptions = {}
): string => {
  const mergedOptions = { ...defaultOptions, ...options };

  switch (type) {
    case 'success':
      return toast.success(message, { ...mergedOptions, ...successStyle });
    case 'warning':
      return toast(message, { ...mergedOptions, ...warningStyle });
    case 'error':
      return toast.error(message, { ...mergedOptions, ...errorStyle });
    case 'info':
    default:
      return toast(message, { ...mergedOptions, ...infoStyle });
  }
};

/**
 * Dismiss a specific toast by ID
 * @param toastId The ID of the toast to dismiss
 */
export const dismissToast = (toastId: string): void => {
  toast.dismiss(toastId);
};

/**
 * Dismiss all toasts
 */
export const dismissAllToasts = (): void => {
  toast.dismiss();
};
