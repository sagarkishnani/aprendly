import { useEffect, useRef } from "react";
import { CAL_NAMESPACE } from "../diagnostico/cal";

type CalApi = (action: string, options: Record<string, unknown>) => void;

function calApi(): CalApi | undefined {
  return (window as Window & { Cal?: { ns?: Record<string, CalApi> } }).Cal?.ns?.[CAL_NAMESPACE];
}

export function useCalInline(calLink: string, onBooked: (startTime?: string) => void) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onBookedRef = useRef(onBooked);
  onBookedRef.current = onBooked;

  useEffect(() => {
    const api = calApi();
    const container = containerRef.current;
    if (!calLink || !api || !container) return;
    container.id ||= `cal-inline-${Date.now()}`;
    api("inline", {
      elementOrSelector: `#${container.id}`,
      calLink,
      config: { layout: "month_view", theme: "light" },
    });
    api("on", {
      action: "bookingSuccessfulV2",
      callback: (event: CustomEvent<{ data?: { startTime?: string } }>) => onBookedRef.current(event.detail?.data?.startTime),
    });
  }, [calLink]);

  return containerRef;
}
