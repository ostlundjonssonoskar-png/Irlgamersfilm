import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

export const UNATTEND_FILENAME = "autounattend.xml";
export const UNATTEND_DOWNLOAD_HREF = "/api/downloads/autounattend";
export const UNATTEND_PATH = join(process.cwd(), "private/autounattend.xml");

export function getUnattendMeta() {
  const bytes = statSync(UNATTEND_PATH).size;

  return {
    bytes,
    sizeLabel: formatFileSize(bytes),
  };
}

export function readUnattendBytes() {
  return readFileSync(UNATTEND_PATH);
}

export function readUnattendXml() {
  return readFileSync(UNATTEND_PATH, "utf8");
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} byte`;
  }

  const kilobytes = bytes / 1024;
  return `${kilobytes.toFixed(1).replace(".", ",")} kB`;
}
