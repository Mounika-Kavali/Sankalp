/* eslint-disable no-undef */
// src/hooks/useIdleTimer.ts

import {
  useEffect, useRef, useState, useCallback
} from 'react';
import { useDebounce } from './useDebounce';

const channel = new BroadcastChannel('auth-activity');

type IdleTimerOptions = {
  disabled?: boolean;
};

const useIdleTimer = (
  onIdle: () => void,
  timeout: number = 60000,
  options: IdleTimerOptions = {}
) => {
  const { disabled = false } = options;
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [activitySignal, setActivitySignal] = useState(0);
  const debouncedActivitySignal = useDebounce(activitySignal, 300);

  const resetTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(onIdle, timeout);
  }, [onIdle, timeout]);

  useEffect(() => {
    if (debouncedActivitySignal > 0 && !disabled) {
      resetTimer();
    }
  }, [debouncedActivitySignal, resetTimer, disabled]);

  useEffect(() => {
    if (disabled) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return () => {};
    }

    const handleActivity = () => {
      channel.postMessage('activity');
      setActivitySignal((prev) => prev + 1);
    };

    const handleChannelMessage = (event: MessageEvent) => {
      if (event.data === 'activity') {
        resetTimer();
      }
    };

    const events: string[] = ['mousemove', 'keydown', 'click', 'scroll'];

    events.forEach((event) => window.addEventListener(event, handleActivity));
    channel.addEventListener('message', handleChannelMessage);

    resetTimer();

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      events.forEach((event) => window.removeEventListener(event, handleActivity));
      channel.removeEventListener('message', handleChannelMessage);
    };
  }, [resetTimer, disabled]);
};

export default useIdleTimer;
