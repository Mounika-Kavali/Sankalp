import { useCallback, useState } from 'react';
import { ToasterType } from '../constants/enum';
import { showToast as showHotToast, dismissToast, dismissAllToasts } from '../services/toastService';

export interface ToasterState {
  message: string;
  type: ToasterType;
  id?: string;
}

function useToaster() {
  const [toaster, setToaster] = useState<ToasterState | null>(null);
  const showToast = useCallback(
    (
      message: string,
      typeOrCallback?: ToasterType | (() => void),
      durationOrType?: number | ToasterType,
      callbackOrDuration?: (() => void) | number
    ) => {
      let type: ToasterType = 'info';
      let duration: number = 3000;
      let onClose: (() => void) | undefined;

      if (typeof typeOrCallback === 'function') {
        onClose = typeOrCallback;
        if (typeof durationOrType === 'string') {
          type = durationOrType;
        }
        if (typeof callbackOrDuration === 'number') {
          duration = callbackOrDuration;
        }
      } else if (typeof typeOrCallback === 'string') {
        type = typeOrCallback;
        if (typeof durationOrType === 'number') {
          duration = durationOrType;
        } else if (typeof callbackOrDuration === 'function') {
          onClose = callbackOrDuration;
        }
      }
      const toastId = showHotToast(message, type, { duration });

      setToaster({ message, type, id: toastId });

      if (onClose) {
        setTimeout(() => {
          if (onClose) {
            onClose();
          }
        }, duration);
      }

      return toastId;
    },
    []
  );

  const hideToast = useCallback((toastId?: string) => {
    // Clear toaster state
    setToaster(null);
    if (toastId) {
      dismissToast(toastId);
    } else {
      dismissAllToasts();
    }
  }, []);

  return { toaster, showToast, hideToast };
}

export default useToaster;
