// src/lib/hooks/useOtpTimer.ts
import { useState, useEffect } from "react";

/**
 * Custom hook to manage a countdown timer for OTP resend functionality.
 * @param initialTime The starting time for the countdown in seconds.
 * @returns A tuple containing:
 *          - timer: The current countdown value.
 *          - resetTimer: A function to reset the timer to its initial value.
 */
export const useOtpTimer = (initialTime: number = 20) => {
  const [timer, setTimer] = useState(initialTime);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [timer]); // Depend on timer to clear interval when it hits 0

  const resetTimer = () => setTimer(initialTime);

  return { timer, resetTimer };
};