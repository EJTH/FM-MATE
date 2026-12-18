export interface InstalledSave {
  firmwareId: string;
  firmwareName: string;
  version: string;
  fileName: string;
  relativePath: string;
  modifiedAt: number;
  size: number;
}

export function isVisibleSave(fileName: string): boolean {
  return !fileName.endsWith(".json");
}
