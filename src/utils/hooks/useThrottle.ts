import { useCallback, useRef, useState, useEffect } from "react";

/**
 * A custom hook that throttles a function call to a specified delay
 * @param callback The function to throttle
 * @param delay The delay in milliseconds
 * @returns [throttled function, isThrottled state]
 */
export const useThrottle = <T extends (...args: any[]) => any>(callback: T, delay: number) => {
  const [isThrottled, setIsThrottled] = useState(false);
  const lastRun = useRef(0);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const throttledCallback = useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();

      if (lastRun.current && now < lastRun.current + delay) {
        return;
      }

      setIsThrottled(true);
      lastRun.current = now;

      callback(...args);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsThrottled(false);
      }, delay);
    },
    [callback, delay]
  );

  return [throttledCallback, isThrottled] as const;
};
