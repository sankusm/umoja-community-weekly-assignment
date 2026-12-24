export interface PlatformModule {
  /** Stable identifier used by routes and feature flags. */
  id: string;
  /** Label displayed in the main navigation. */
  name: string;
  /** URL path opened when the module is selected. */
  path: string;
  /** Feature flag key, for example VITE_FEATURE_EVENTS. */
  featureFlag: string;
}

/**
 * Modules are registered here as they are implemented.
 * A module is shown only when its matching Vite feature flag is exactly "true".
 */
export const platformModules: PlatformModule[] = [
  {
    id: "events",
    name: "Events",
    path: "/events",
    featureFlag: "VITE_FEATURE_EVENTS"
  },
  {
    id: "messages",
    name: "Messages",
    path: "/messages",
    featureFlag: "VITE_FEATURE_MESSAGES"
  }
];

type FeatureFlagEnvironment = Record<string, string | boolean | undefined>;

export function filterEnabledModules(
  modules: PlatformModule[],
  flags: FeatureFlagEnvironment = import.meta.env
): PlatformModule[] {
  return modules.filter((module) => flags[module.featureFlag] === "true" || flags[module.featureFlag] === true);
}
