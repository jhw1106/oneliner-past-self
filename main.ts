// One Line to Your Past Self Before That Trade: holds one original line
// addressed to my past self moments before a trade I would undo, and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// The line is a 3 a.m. warning against opening a 40x leveraged long on a
// green candle — the trade that liquidates by 6 a.m. and costs the whole
// morning explaining it. It is specific (a time, a leverage, a candle, a
// consequence), direct (it tells past me to put the phone down), and
// painful enough to plausibly stop the trade. The competition's gate
// requires entry.txt to be UTF-8 text of 1 to 280 characters, a single
// line, and not only whitespace, so the program checks all of that
// before writing.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Put the phone down, past me — it's 3 a.m., and the 40x long you're about to open on that green candle liquidates by 6, so you'll spend the whole morning explaining it to your wife.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function abort(reason: string): never {
  console.error("entry rejected:", reason);
  process.exit(1);
}

function checkLine(text: string): { chars: number; bytes: number } {
  if (text.trim() === "") {
    abort("the line is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    abort("the line must be exactly one line");
  }
  // The gate counts characters, so a stray control character that a
  // terminal would swallow must not slip into the file unnoticed.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text)) {
    abort("the line contains a control character");
  }
  const chars = Array.from(text).length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    abort(
      `the line is ${chars} characters; the gate allows ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  const bytes = Buffer.byteLength(text, "utf8");
  return { chars, bytes };
}

function main(): void {
  const { chars, bytes } = checkLine(line);

  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const targetPath = join(targetDir, "entry.txt");

  // Write the line exactly as it stands — no trailing newline, no extra
  // whitespace, so the file content is the line and only the line.
  writeFileSync(targetPath, line, { encoding: "utf8" });

  // Read the file back and compare byte for byte against the line. Doing
  // the comparison on raw buffers catches encoding drift that a decoded
  // string comparison would silently smooth over.
  const onDisk = readFileSync(targetPath);
  const wanted = Buffer.from(line, "utf8");
  if (onDisk.length !== wanted.length || !onDisk.equals(wanted)) {
    abort("entry.txt on disk does not match the line byte-for-byte");
  }
  // A decoded comparison as well: the file must read back as the same
  // characters, not merely the same bytes, so an encoding quirk that
  // preserves bytes but changes a character is caught too.
  if (onDisk.toString("utf8") !== line) {
    abort("entry.txt on disk does not read back as the line");
  }

  console.log(
    `entry.txt written to ${targetDir} (${chars} characters, ${bytes} bytes, verified byte-for-byte)`,
  );
}

main();
