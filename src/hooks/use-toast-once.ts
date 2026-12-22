"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

type ToastKind = "success" | "error" | "info" | "warning";

// shows ONE toast when a page opens; the text is read once, so changing the
// language afterwards never repeats it, and the id stops a double toast in development
export function useToastOnce(kind: ToastKind | null, message: string): void {
  const messageRef = useRef<string>(message);

  useEffect((): void => {
    messageRef.current = message;
  }, [message]);

  useEffect((): void => {
    if (kind !== null) {
      toast[kind](messageRef.current, { id: "page-toast" });
    }
  }, [kind]);
}
