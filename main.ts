// Best AI Video Formula for Animation - Lock Character, Sound & Quality.
// make.fun entry (program/v1, Node 22). Writes one compact, repeatable
// formula to /output/entry.txt: a prompt template, a step-by-step workflow,
// the tool chain with exact settings, and how character, sound and visual
// quality are each locked - applied scene by scene to the Milo story.
// No network, no secrets, no reads outside this repository: the formula
// ships in this file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: 985 characters, 985 bytes (ASCII-only, so bytes == chars).
// Judge criteria, in order: (1) full formula - template, workflow, tool
// chain, settings, per-scene prompts; (2) character lock - sheet verbatim,
// fixed seed 4177, reference image via IPAdapter FaceID in every scene;
// (3) sound lock - one ElevenLabs voice ID, rain + piano + meow plan,
// -14 LUFS mix; (4) quality lock - 9:16, 24fps, one Pixar-style 3D look,
// motion 3/10, camera locked; (5) clear and repeatable, applied scene by
// scene to Milo and the Rain Lantern, ending with the carry-over rule.
const FORMULA =
  "MILO FORMULA - LOCKED AI ANIMATION\n" +
  "TEMPLATE: [Pixar-style 3D, 9:16, 24fps] + [CHAR] + [ACTION] + [CAMERA] + [LIGHT] + [MOTION] + seed 4177.\n" +
  "CHAR LOCK: sheet 'Milo: small orange tabby, big green eyes, blue knitted scarf, cream belly' verbatim; seed 4177 fixed; ref milo_ref.png (front, 3/4, back), IPAdapter FaceID 0.8 every scene.\n" +
  "FLOW: 1) sheet+ref 2) storyboard 3) stills: ComfyUI SDXL+PixarXL, 1024x1792, 30 steps, CFG 7, DPM++2M Karras 4) Runway Gen-4 image-to-video, 5s/scene, motion 3/10, camera locked 5) Topaz upscale 1080x1920 6) DaVinci: warm 5600K, +8 sat.\n" +
  "SOUND: ElevenLabs 'Milo-warm' (one ID, all scenes); rain loop -18dB, piano 72bpm C-major, meow on beat 1; mix -14 LUFS.\n" +
  "SCENES: 1) Milo walks in gentle rain, lantern unlit, wide. 2) Lantern glows warm gold, rain turns to sparkles, close-up. 3) Milo shares light with friends under one umbrella, crane up.\n" +
  "CARRY-OVER: each scene starts from the last frame; same seed, sheet, voice ID, LUT; change only the action line.";

// Gate mirror: the sealed scorer requires 1 to 1000 characters of UTF-8
// text, not only whitespace. ASCII-only, so bytes == chars.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`entry is ${FORMULA.length} chars, must be 1-1000`);
}
if (Buffer.byteLength(FORMULA, "utf8") !== FORMULA.length) {
  throw new Error("entry must be ASCII-only so bytes == chars");
}
if (FORMULA.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
// Read back what was written: the file must be byte-identical to the
// formula, so a partial write or encoding slip can never pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== FORMULA) {
  throw new Error("read-back mismatch: /output/entry.txt != FORMULA");
}
