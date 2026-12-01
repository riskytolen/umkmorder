"use client";

import { useSyncExternalStore } from "react";
import { CUTOFF_HOUR, CUTOFF_MINUTE } from "./data";

const JAKARTA_OFFSET_MS = 7 * 60 * 60 * 1000;
const CUTOFF_MINUTES = CUTOFF_HOUR * 60 + CUTOFF_MINUTE;

function minutesInJakarta(date = new Date()) {
  const wib = new Date(date.getTime() + JAKARTA_OFFSET_MS);
  return wib.getUTCHours() * 60 + wib.getUTCMinutes();
}

export function isAfterCutoff(date = new Date()) {
  return minutesInJakarta(date) >= CUTOFF_MINUTES;
}

function subscribe(onStoreChange: () => void) {
  const timer = window.setInterval(onStoreChange, 30_000);
  return () => window.clearInterval(timer);
}

function getSnapshot() {
  return isAfterCutoff();
}

function getServerSnapshot() {
  return false;
}

export function useAfterCutoff() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
