import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ToasterReduxType, ToasterType } from "@/constants/enum";
import { showToast as showHotToast, dismissAllToasts } from "@/services/toastService";

interface ToastState {
  message: string;
  type: ToasterReduxType;
  isVisible: boolean;
}

const initialState: ToastState = {
  message: "",
  type: ToasterReduxType.INFO,
  isVisible: false
};

const mapToasterType = (type: ToasterReduxType): ToasterType => {
  switch (type) {
    case ToasterReduxType.SUCCESS:
      return 'success';
    case ToasterReduxType.ERROR:
      return 'error';
    case ToasterReduxType.WARNING:
      return 'warning';
    case ToasterReduxType.INFO:
    default:
      return 'info';
  }
};

const toasterSlice = createSlice({
  name: "toaster",
  initialState,
  reducers: {
    showToast: (state, action: PayloadAction<{ message: string; type: ToasterReduxType }>) => {
      showHotToast(action.payload.message, mapToasterType(action.payload.type));
      return {
        ...state,
        message: action.payload.message,
        type: action.payload.type,
        isVisible: true
      };
    },
    hideToast: (state) => {
      dismissAllToasts();
      return {
        ...state,
        isVisible: false
      };
    }
  }
});

export const { showToast, hideToast } = toasterSlice.actions;
export default toasterSlice.reducer;
