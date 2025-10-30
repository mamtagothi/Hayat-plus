// utils/useDebouncedCallback.js
import { useMemo } from "react";
import { debounce } from "lodash";

export function useDebouncedCallback(callback, delay = 1000) {
  // Create a stable debounced version of any function
  return useMemo(() => debounce(callback, delay), [callback, delay]);
}
