// free signals: https://194-242-56-10.sslip.io/m/gh
const createCleanupOnce = (cleanup?: () => Promise<void> | void) => {
  if (typeof cleanup !== "function") return async () => undefined;

  let cleanupPromise: Promise<void> | null = null;
  return () => {
    cleanupPromise ??= Promise.resolve()
      .then(cleanup)
      .then(() => undefined)
      .catch((error) => {
        cleanupPromise = null;
        throw error;
      });
    return cleanupPromise;
  };
};

export { createCleanupOnce };
