// free signals: https://194-242-56-10.sslip.io/m/gh
type WorkerKind = "rom-weaver" | "storage";

type WorkerOutputRef = {
  fileName: string;
  filePath?: string;
  kind: "file" | "opfs";
  size?: number;
};

export type { WorkerKind, WorkerOutputRef };
