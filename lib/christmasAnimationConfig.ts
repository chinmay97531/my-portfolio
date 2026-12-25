export type ChristmasDate = {
  month: number;
  day: number;
};

export type ChristmasAnimationConfig = {
  enabled: boolean;
  previewMode: boolean;
  startDate: ChristmasDate;
  endDate: ChristmasDate;
  initialDelayMs: number;
  repeatIntervalMs: number;
  flightDurationMs: number;
  reverseChance: number;
  particleDensity: {
    desktop: number;
    mobile: number;
  };
  soundEnabled: boolean;
  greetingChance: number;
  dropGiftChance: number;
};

export const christmasAnimationConfig: ChristmasAnimationConfig = {
  enabled: true,
  previewMode: false,
  startDate: { month: 12, day: 20 },
  endDate: { month: 1, day: 1 },
  initialDelayMs: 8000,
  repeatIntervalMs: 45000,
  flightDurationMs: 11000,
  reverseChance: 0.28,
  particleDensity: {
    desktop: 1,
    mobile: 0.45,
  },
  soundEnabled: false,
  greetingChance: 0.45,
  dropGiftChance: 0.4,
};

export function isChristmasPreviewRequested(
  search = typeof window === "undefined" ? "" : window.location.search,
) {
  const params = new URLSearchParams(search);
  return params.get("christmas") === "preview";
}

export function isWithinChristmasSeason(
  date: Date,
  config: ChristmasAnimationConfig = christmasAnimationConfig,
) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const start = config.startDate.month * 100 + config.startDate.day;
  const end = config.endDate.month * 100 + config.endDate.day;
  const current = month * 100 + day;

  if (start <= end) {
    return current >= start && current <= end;
  }

  return current >= start || current <= end;
}

export function isChristmasExperienceActive(
  date: Date,
  config: ChristmasAnimationConfig = christmasAnimationConfig,
  previewRequested = false,
) {
  if (!config.enabled) return false;
  if (config.previewMode || previewRequested) return true;
  return isWithinChristmasSeason(date, config);
}
