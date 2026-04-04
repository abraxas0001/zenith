"use client";

import { CorridorReliefMap } from "@/components/sections/CorridorReliefMap";

/** Compact real basemap + corridor overlay for the home teaser. */
export function ConnectivityCorridor() {
  return <CorridorReliefMap variant="teaser" />;
}
