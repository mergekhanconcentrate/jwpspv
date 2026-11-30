// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const requestPersistentStorage = async (): Promise<boolean> => {
  const storage = globalThis.navigator?.storage;
  if (!storage?.persist) return false;
  return storage.persist();
};

export { requestPersistentStorage };
