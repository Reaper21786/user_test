import { useState, useEffect, useRef } from "react";

/**
 * Debounces a value to reduce the frequency of state updates.
 *
 * @param {T} value - The value to be debounced
 * @param {number} delay - The delay in milliseconds before updating the debounced value by Default is 500
 * @return {T} The debounced value
 */
function useDebounce<T>(value: T, delay: number = 500): T {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timerRef.current!);
  }, [value, delay]);
  return debouncedValue;
}
export default useDebounce;
