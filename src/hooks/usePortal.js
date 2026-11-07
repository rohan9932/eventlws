import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function usePortal() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
