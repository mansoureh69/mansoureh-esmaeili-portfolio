import { existsSync } from "node:fs";
import { join } from "node:path";
import { cvPath } from "./data";

// Server-only: the Download CV button appears once an approved PDF is placed at public/cv/.
export const hasCv = existsSync(join(process.cwd(), "public", cvPath));
