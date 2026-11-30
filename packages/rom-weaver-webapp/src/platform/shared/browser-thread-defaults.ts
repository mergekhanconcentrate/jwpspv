// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export const DEFAULT_BROWSER_THREAD_COUNT = 4;
export const MAX_BROWSER_THREAD_COUNT = 64;

export const clampBrowserThreadCount = (hardwareConcurrency: number): number =>
  Math.min(MAX_BROWSER_THREAD_COUNT, Math.max(DEFAULT_BROWSER_THREAD_COUNT, Math.floor(hardwareConcurrency)));
