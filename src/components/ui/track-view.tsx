"use client";

import { useEffect } from "react";
import { track, type CorporateEvent } from "@/lib/analytics";

export function TrackView({ event, props }: { event: CorporateEvent; props?: Record<string, string> }) {
  useEffect(() => {
    track(event, props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);
  return null;
}
