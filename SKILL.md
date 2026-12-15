---
name: whitestair-caption-styles
description: Apply animated WhiteStair captions to short-form video using Remotion and word timestamps. Includes 84 options, offline fonts, WhatsApp notification banners, and behind-subject layering.
---

# WhiteStair caption styles

Use the folder containing this file as the skill root. Look up the requested name in `presets.json` and match its exact `id`. Some names have a separate Dynamic variant. Preview with `preview.html` over a local HTTP server or open `WhiteStair-84.html` offline. Refer to `thumbnails/<id>.png` for a single frame.

## Motion Studio

Use the preset's `libraryId` for `caption_style_id`. Preserve existing timestamps and the requested position. For a WhatsApp notification, use the following settings.

```json
{
  "caption_style_id": "whitestair:notification",
  "caption_style_overrides": {"notifAppType": "whatsapp"}
}
```

The original `clean` ID now displays as Clean Classic. Use `clean-2` for Clean and `clean-plain` for Clean 2. The `no-caption` preset intentionally renders nothing. Cyber remains selectable locally.

## Standalone Remotion

1. Copy `WhiteStairCaptions.tsx`, `caption-renderer.mjs`, `captions.css` and `presets.json` into `src/whitestair/`. Copy `fonts/` and `fonts.css` into `public/whitestair/`. The dated renderers are historical.
2. Pass word timestamps in seconds on the edited timeline. Use the short preset ID for lookup. Apply overrides to a copy of the preset.

```tsx
import {WhiteStairCaptions} from './whitestair/WhiteStairCaptions';
import data from './whitestair/presets.json';

const preset = data.presets.find(p => p.id === 'editor-duo')!;
const words = [
  {text: 'Every', start: 0, end: 0.35},
  {text: 'frame', start: 0.35, end: 0.8},
  {text: 'counts', start: 0.8, end: 1.3},
];

export const Captions = () => (
  <WhiteStairCaptions words={words} preset={preset} position="bottom" />
);
```

3. For behind-person captions, layer the full caption between the base video and a synchronized transparent foreground. To keep supporting words in front, add a second instance above the foreground with `plane="front-main"` on presets that mark the main word. See `BEHIND_PERSON_RESEARCH.md` for compositing background.
4. Check the first word, a long line and the final word at delivery size. Adjust the safe area for platform controls. For a separate FFmpeg composite, render the transparent overlay with ProRes 4444 and match the base video's frame rate and duration.

