"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/**
 * Copyright year in the footer. The server renders the year of the build (NEXT_PUBLIC_BUILD_YEAR,
 * next.config.ts), so pages stay static. In the browser it shows the current year instead, so the
 * footer is right from 1 January on without waiting for a new deployment.
 */
export function CopyrightYear({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    noSubscribe,
    () => Math.max(buildYear, new Date().getFullYear()),
    () => buildYear,
  );
  return <>{year}</>;
}
