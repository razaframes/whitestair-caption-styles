---
name: whitestair-caption-styles
description: Render any of 77 animated short-form video caption styles (Creator, Simple, Kinetic, Punch, Estate Flash, Villa, Luxe, Cyber, etc.) in Remotion with 195 offline fonts and full word-timestamp sync.
---

# WhiteStair Caption Styles Skill

Use this skill whenever the user wants animated, viral short-form captions (TikTok, Instagram Reels, YouTube Shorts) rendered locally in Remotion or composited onto video with FFmpeg.

## Repository Contents

- `presets.json` — All 77 style definitions (`id`, `name`, `description`, `fontFamily`, `position`, `color`, `accentColor`, etc.).
- `thumbnails/` — Rendered PNG previews for all 77 presets (`<id>.png`).
- `WhiteStairCaptions.tsx` — Remotion React component that renders any preset from `presets.json`.
- `caption-renderer.mjs` (+ `.20261123.mjs` / `.20261125.mjs`) — Core chunking, typography, and dynamic layout engine.
- `captions.css` & `fonts.css` + `fonts/` — 195 offline font faces + CSS animations.
- `preview.html` — Interactive browser preview for testing any preset.

## How to Use in a Remotion Project

1. Copy `WhiteStairCaptions.tsx`, `caption-renderer*.mjs`, `captions.css` into `src/whitestair/`.
2. Copy `fonts/` and `fonts.css` into `public/whitestair/`.
3. Load a preset from `presets.json` and pass word timestamps (`{text, start, end}[]`):

```tsx
import {WhiteStairCaptions} from './whitestair/WhiteStairCaptions';
import presetsData from './whitestair/presets.json';

const preset = presetsData.presets.find((p) => p.id === 'creator');

<WhiteStairCaptions
  words={words}
  preset={preset}
  position="bottom"
/>
```

## Best Practices for Reels / Shorts (1080×1920)

- **Instagram Safe Zone:** Wrap `<WhiteStairCaptions>` in a full-width `1080×1920` container scaled slightly (`transform: 'translateY(-120px) scale(0.78)'`, `transformOrigin: '50% 80%'`) so captions never clip on the left/right edges or collide with bottom/right-side platform UI.
- **Audio & Video Sync:** Render the Remotion overlay as transparent ProRes 4444 (`--codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png --muted`) and composite over a strict CFR 30fps FFmpeg base video.
- **Behind-Person Mode:** Set `plane="front-main"` with a foreground person matte (RVM / U2-NetP) layered between background video and captions; see `BEHIND_PERSON_RESEARCH.md`.
