// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
let sharedWorkerIdSequence = 0;

const createWorkerRequestId = (prefix = "request") => `${prefix}-${++sharedWorkerIdSequence}`;

export { createWorkerRequestId };
