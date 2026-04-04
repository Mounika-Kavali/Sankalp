import React, { useEffect, useState } from "react";
import InfoIcon from "@mui/icons-material/Info";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import { Button } from "@mui/material";
import "../styles/common/toastMessage.css";
import iconsList from "../components/icons/iconsList";
import { ToastPosition, ToasterType } from "../constants/enum";
import { getItemFromStorage } from "../utils/browserStorage";
import * as CONSTANTS from "../constants/key-names";
import isTokenExpired from "../utils/auth";
import LinearProgressWithBar from "./LinearProgressBar";

interface ToastMessageProps {
  message: string;
  position?: ToastPosition;
  type?: ToasterType;
  onClose?: () => void;
}

const ToastMessage: React.FC<ToastMessageProps> = function ToastMessage({
  message,
  position = ToastPosition.Center,
  type = "info",
  onClose = () => {}
}) {
  const token = getItemFromStorage(CONSTANTS?.JWT_TOKEN);
  const [progress, setProgress] = useState(0);
  const duration = 3000; // Duration in milliseconds

  const isLoggedIn = token && !isTokenExpired(token);

  const icons = {
    success: <iconsList.successIcon sx={{ ml: 0 }} />,
    warning: <WarningIcon sx={{ width: "3em", height: "3em" }} />,
    error: <ErrorIcon sx={{ width: "3em", height: "3em" }} />,
    info: <InfoIcon sx={{ width: "3em", height: "3em" }} />
  };

  const descriptions = {
    success: "Success",
    warning: "Warning",
    error: "Error",
    info: "Info"
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 100 / (duration / 100); // Update progress every 100ms
        if (newProgress >= 100) {
          clearInterval(interval);
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onClose, duration]);

  return (
    <div className={`toast-overlay ${position}`} role="alert">
      <div
        style={{ width: "100%" }}
        className={`toast ${type} light-mode`}
      >
        <div className="toast-icon">{icons[type]}</div>
        <h4>{descriptions[type]}</h4>
        <p className="text-center">{message}</p>
        <div className="toast-button-container">
          <Button
            type="button"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
            variant="contained"
            color={type}
            disabled={!isLoggedIn}
          >
            Go to Dashboard
          </Button>
          <Button
            type="button"
            variant="contained"
            color={type}
            onClick={onClose}
          >
            Close
          </Button>
        </div>
        <LinearProgressWithBar
          color={type}
          className="progress-bar"
          value={progress}
        />
      </div>
    </div>
  );
};

ToastMessage.defaultProps = {
  position: ToastPosition.TopRight,
  type: "info",
  onClose: undefined
};

export default ToastMessage;
