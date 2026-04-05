import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { MsalProvider } from "@azure/msal-react";
import { Toaster } from "react-hot-toast";

// MUI Imports
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import getDesignTokens from "@/utils/customTheme";

import App from "./App";
import "./index.css";
import "./App.scss";
import { store } from "./store";
import { msalInstance } from "../msalConfig";
import ToastProvider from "./components/ToastProvider";
import { initToasterSubscription } from "./zustand-store";

// Initialize Zustand toaster subscription (runs outside React — no Provider needed)
initToasterSubscription();

const lightTheme = getDesignTokens('light');

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <MsalProvider instance={msalInstance}>
        <Provider store={store}>
          <ToastProvider>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  padding: '16px',
                  borderRadius: '8px',
                  background: '#fff',
                  color: '#333',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                }
              }}
            />
          </ToastProvider>
        </Provider>
      </MsalProvider>
    </ThemeProvider>
  </BrowserRouter>
);
