// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const bytesEqual = (left: Uint8Array, right: Uint8Array): boolean =>
  left.byteLength === right.byteLength && left.every((value, index) => value === right[index]);

export { bytesEqual };
