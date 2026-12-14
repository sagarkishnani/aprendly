import type { CalTrigger } from "./types";

export const CAL_NAMESPACE = "diagnostico";
export const CAL_ORIGIN = "https://app.cal.com";
export const DEFAULT_CAL_LINK = "miura-aprendly-5mr7wg/15min";

const CAL_POPUP_CONFIG = { layout: "month_view", overlayCalendar: "true" };

export function buildCalTrigger(calLink: string): CalTrigger {
  return {
    href: `https://cal.com/${calLink}?overlayCalendar=true`,
    attributes: {
      "data-cal-popup": calLink,
      "data-cal-namespace": CAL_NAMESPACE,
      "data-cal-config": JSON.stringify(CAL_POPUP_CONFIG),
    },
  };
}
