// SPDX-License-Identifier: MIT
import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
import { join as joinPath } from "node:path";

const excuse =
  "Sorry, I did see you waving, but a lady had balanced a dozen eggs on my vibrating floor, a kid was yanking my stop cord every three seconds, and with my brakes squealing since the depot I panicked and chose momentum over your dignity.";

function emit(sentence: string, outDir: string): void {
  const trimmed = sentence.trim();
  const terminators = trimmed.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  if (terminators.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  makeDir(outDir, { recursive: true });
  writeText(joinPath(outDir, "entry.txt"), trimmed + "\n", "utf8");
  console.log(trimmed);
}

emit(excuse, process.env.MAKEFUN_OUTPUT_DIR || "/output");
