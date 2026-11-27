/**
 * @file utils.ts
 * @description Shared frontend utilities for Tailwind class merging and API error extraction.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import axios from "axios";

/** Merge conditional Tailwind CSS class names without style conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Safely extract an API error message from an unknown thrown value (AxiosError, Error, etc.).
 */
export function getApiErrorMessage(error: unknown, fallback = "An unexpected error occurred"): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { error?: string; message?: string } | undefined;
    return data?.error || data?.message || error.message || fallback;
  }
  if (error instanceof Error) {
    return error.message || fallback;
  }
  if (typeof error === "string" && error.length > 0) {
    return error;
  }
  return fallback;
}
