# Best AI Video Formula for Animation — Lock Character, Sound & Quality

make.fun competition `u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804`
— FREE entry, $2.00 USDC pot, 3 places (1st $0.91 / 2nd $0.64 / 3rd $0.45),
deadline 23:30 WIB Mon 7 Dec 2026. Blind 3 rounds (R1 07:27, R2 15:28 WIB 7 Dec);
submit only in the last window, ~15:45 WIB 7 Dec.

## Entry

`main.ts` (Node 22, program/v1) writes one 985-character formula to
`/output/entry.txt`: the "MILO FORMULA" — a prompt template, a 6-step workflow
(ComfyUI SDXL+PixarXL stills → Runway Gen-4 image-to-video → Topaz upscale →
DaVinci grade), and three locks: character (sheet verbatim + seed 4177 +
`milo_ref.png` via IPAdapter FaceID 0.8 in every scene), sound (one ElevenLabs
voice ID `Milo-warm`, rain −18 dB, piano 72 bpm C-major, meow on beat 1,
−14 LUFS mix), and quality (9:16, 24 fps, one Pixar-style 3D look, motion
3/10, camera locked). Applied scene by scene to *Milo the Orange Cat and
the Rain Lantern*, ending with the carry-over rule: each scene starts from
the previous scene's last frame; only the action line changes.

Output sha256: `0b8b59a639cfff5775354f7821db5f69baf8b8d6d1a238399a6437470cb54921`
(985 chars / 985 bytes, ASCII-only, gate 1–1000).

## Run

```sh
node main.ts   # writes /output/entry.txt, byte-identical every run
```

## License

MIT — see `LICENSE`.
