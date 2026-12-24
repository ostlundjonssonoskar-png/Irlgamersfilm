import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

export const UNATTEND_FILENAME = "autounattend.xml";
export const UNATTEND_HREF = "/downloads/autounattend.xml";
export const UNATTEND_PATH = join(process.cwd(), "public/downloads/autounattend.xml");

export function getUnattendFile() {
  const xml = readFileSync(UNATTEND_PATH, "utf8");
  const bytes = statSync(UNATTEND_PATH).size;

  return {
    xml,
    bytes,
    sizeLabel: formatFileSize(bytes),
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} byte`;
  }

  const kilobytes = bytes / 1024;
  return `${kilobytes.toFixed(1).replace(".", ",")} kB`;
}
