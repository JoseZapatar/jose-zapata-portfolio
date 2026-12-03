import { readFileSync } from "node:fs";
import path from "node:path";

// Reads the pixel size of a PNG in /public so figures reserve their real aspect ratio.
export function pngSize(publicPath: string): { width: number; height: number } {
  try {
    const buffer = readFileSync(path.join(process.cwd(), "public", publicPath));
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  } catch {
    return { width: 1600, height: 900 };
  }
}
