"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { apiFetchAuth } from "@/lib/token";

export type DataState<T> =
  | { status: "loading" }
  | { status: "error"; message: string; httpStatus: number }
  | { status: "ready"; data: T };

interface AuthedData<T> {
  state: DataState<T>;
  reload: () => void;
  refresh: () => void;
}

export function useAuthedData<T>(path: string): AuthedData<T> {
  const [state, setState] = useState<DataState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState<number>(0);

  useEffect((): (() => void) => {
    let active = true;

    apiFetchAuth<T>(path)
      .then((data: T): void => {
        if (active) {
          setState({ status: "ready", data });
        }
      })
      .catch((error: unknown): void => {
        if (active) {
          setState({
            status: "error",
            message:
              error instanceof Error ? error.message : "Something went wrong",
            httpStatus: error instanceof ApiError ? error.status : 0,
          });
        }
      });

    return (): void => {
      active = false;
    };
  }, [path, attempt]);

  const reload = useCallback((): void => {
    setState({ status: "loading" });
    setAttempt((current: number): number => current + 1);
  }, []);

  const refresh = useCallback((): void => {
    setAttempt((current: number): number => current + 1);
  }, []);

  return { state, reload, refresh };
}
