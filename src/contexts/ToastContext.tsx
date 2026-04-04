import { createContext } from 'react';
import { ToasterType } from '../constants/enum';

// Define the shape of our context
type ShowToastFunction = (_message: string, _type?: ToasterType, _duration?: number) => string;
type DismissToastFunction = (_toastId: string) => void;
type DismissAllToastsFunction = () => void;

interface ToastContextType {
  showToast: ShowToastFunction;
  dismissToast: DismissToastFunction;
  dismissAllToasts: DismissAllToastsFunction;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export default ToastContext;
