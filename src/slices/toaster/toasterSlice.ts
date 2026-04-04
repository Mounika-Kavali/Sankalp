import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ToasterReduxType, ToasterType } from '@/constants/enum';

/**
 * Toaster slice — pure reducer only.
 * Side effects (calling react-hot-toast) are handled in ToastProvider
 * by subscribing to store changes, keeping reducers pure.
 */
interface ToastState {
  message: string;
  type: ToasterReduxType;
  isVisible: boolean;
}

const initialState: ToastState = {
  message: '',
  type: ToasterReduxType.INFO,
  isVisible: false
};

export const mapToasterType = (type: ToasterReduxType): ToasterType => {
  const map: Record<ToasterReduxType, ToasterType> = {
    [ToasterReduxType.SUCCESS]: 'success',
    [ToasterReduxType.ERROR]: 'error',
    [ToasterReduxType.WARNING]: 'warning',
    [ToasterReduxType.INFO]: 'info'
  };
  return map[type] ?? 'info';
};

const toasterSlice = createSlice({
  name: 'toaster',
  initialState,
  reducers: {
    showToast: (_state, action: PayloadAction<{ message: string; type: ToasterReduxType }>) => ({
      message: action.payload.message,
      type: action.payload.type,
      isVisible: true
    }),
    hideToast: (state) => ({
      ...state,
      isVisible: false
    })
  }
});

export const { showToast, hideToast } = toasterSlice.actions;
export default toasterSlice.reducer;
