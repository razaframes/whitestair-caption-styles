# Behind-person captions: source research and working local integration

Research date: 25 November 2026. The user's existing Motion Studio now includes
caption selection, automatic local subject cutout, and two behind-caption modes.
This report separates public source findings from private implementation unknowns.

## Obtained code and definitions

| Component | Finding |
| --- | --- |
| Caption presets | 75 definitions in the November 23 bundle; 77 in the November 25 bundle. |
| New styles | Estate Flash and Villa. Existing definitions add false/null defaults for estateFlash/luxeVariant. |
| Caption renderer | Static AST extraction of public frontend renderer and transitive dependencies, including mixed fonts and dynamic layout. |
| Public compositor | QK, JK, qK, worker and MP4 demuxer files, saved locally in readable form. |
| Private backend | API contract observed; segmentation source, model, weights and server export code were not obtained. |
| Local alternative | RVM temporal person matting and U2-NetP salient foreground segmentation. |

Original 74 editor-visible choices plus Cyber remain on their tested dated
engine. The two additions use the current extracted renderer and its grouping
helpers: Cv for Villa and Y$/sS/Tg for Estate Flash. No captions from the user's
uploaded project are included in the portable style pack. Luxe was its selected
style. Demonstration words are placeholders, not transcripts.

Source hashes and extraction offsets are in behind-person-source/manifest.json:

- source-frontend.js: main.6a86a735.js, November 23, SHA256
  50048d79b703038518d00f2d08765b7f20962d815feb785db4e0a090e9066f85.
- source-current-4c6b03f0.js: November 25, SHA256
  1cdc6220ff82ccc6e2e5c20622f49cf9e1917a3f2157d12cfd44fc9f76231254.
- Worker: https://whitestair.com/static/js/183.9f5c555c.chunk.js
- Demuxer: https://whitestair.com/static/js/206.dc44337f.chunk.js

The older guessed worker address returned SPA HTML. That response is preserved
as worker-unavailable-response.html and is not treated as executable source.

## WhiteStair processing and compositing

The frontend calls POST /api/behind-person/start with projectId and durationSec,
then polls /api/behind-person/status?jobId=... and consumes maskUrl, previewUrl,
jobId and status. Its UI states three tokens/coins per project. No paid cutout
request was sent from the user's account. The contract does not reveal the
private model, inference settings, server platform or export implementation.

The public compositor consumes a horizontally packed video: RGB on the left,
grayscale matte on the right. RGB can be straight source color or premultiplied
foreground, depending on the format version. The alpha operation is:

```glsl
float matte = texture2D(packed, vec2(0.5 + uv.x * 0.5, uv.y)).r;
float alpha = smoothstep(0.30, 0.70, matte);
```

Premultiplied RGB is corrected using alpha / max(matte, 0.4); straight RGB is
multiplied by alpha. Half-texel insets and UV clamping avoid RGB/matte seam
bleeding. The surface is cleared before each draw and expects premultiplied
alpha. The worker includes an Apple color correction branch. That branch is
not used by the local ordinary transparent VP9 pipeline.

The worker uses WebCodecs VideoDecoder, MP4 demuxing, OffscreenCanvas and messages
to align frames to the source clock. Main-thread fallback and preview warmup /
seeking behavior are also present. These are client playback/compositing assets;
they do not contain the server's subject segmentation model.

## Implemented local pipeline

```text
finalized source cuts ─┬─> source picture + original audio timeline
                      ├─> edited word timestamps ─> styled captions
                      └─> RVM / U2-NetP ─> transparent foreground WebM

Layer 1: source picture
Layer 2: captions
Layer 3: transparent subject foreground
Optional layer 4: supporting caption words
```

FFmpeg decodes the prepared source. ONNX Runtime on CPU produces per-pixel
alpha, then FFmpeg encodes silent transparent VP9 WebM. Remotion OffthreadVideo
uses transparent=true, identical frame geometry and objectFit:cover for source
and foreground. Original speech/audio remains separate from the foreground.

The main-word-only mode uses original data-bp-main=1 markers. Those words remain
behind the subject while supporting words are redrawn above it. A style without
a marked main word retains the full caption in front. This is real per-pixel
occlusion, not a face bounding box or a synthetic silhouette.

| Model | Purpose and behavior |
| --- | --- |
| RVM MobileNetV3 FP32 | People; recurrent temporal state, predicted foreground RGB and alpha. |
| U2-NetP | Salient objects/subjects; per-frame saliency, resized smoothstep alpha, no temporal recurrence. |

RVM weights came from the official PeterL1n/RobustVideoMatting GitHub release;
asset/release metadata is saved under Studio_Library/models. SHA256:
88d4531297118f595bf2fd60f6f566aec2e559393802d1f436c380f0cbbd2828.

U2-NetP came from the user's existing local Gemini-4-Argon engine. Its original
download metadata was not re-established. SHA256 identifies the tested file:
309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8.

Official source licenses are bundled: RVM GPL-3.0; U-2-Net Apache-2.0. This does
not relicense WhiteStair's frontend or the supplied font files.

RVM preserves four recurrent tensors and resets them on a strong coarse image
change. That heuristic is not a complete scene detector. Its downsample ratio
is capped at 0.5 and based on 512 pixels along the longer side. ONNX uses two
intra-op CPU threads and one inter-op thread. One segmentation job runs at a time.

## Frame synchronization and APIs

Native jobs finish source preparation and caption alignment before cutout.
AI handoffs instruct external editors to finalize raw cuts first. Changed cuts,
speed or reframing require a new foreground on that exact edited timeline.

For normalized CFR input, foreground frame k selects source frame
round(k * source_fps / foreground_fps). FFmpeg's variable is selected_n. Frames
are retimestamped and fed as raw RGBA into an encoder at the selected fps. This
avoids a half-frame-later choice seen with a plain fps filter in 60→30 sampling.
Direct worker use should also supply prepared CFR source.

| Source fps | Output fps | First source indices | Verified result |
| --- | --- | --- | --- |
| 60 | 30 | 0, 2, 4, 6, 8, 10 | 30 frames, 1.000s |
| 60 | 24 | 0, 3, 5, 8, 10, 13 | 24 frames, 1.000s |
| 30000/1001 | 24 | 0, 1, 2, 4, 5, 6 | 48 frames, 2.000s |

The sampling tests compared actual decoded frame bytes, not just timestamps.
See the [frame sampling report](verification/sampling-verification/report.json).

- POST /api/subject_cutout: source_video, fps, model, optional trims/keep_ranges.
- GET /api/subject_cutout_status?job_id=...: preparation/progress/result.
- GET /api/subject_cutout_runtime: model/Python availability.
- /subject-cutouts/<job>/foreground.webm: constrained, range-capable preview.

Native fields are auto_subject_cutout, subject_cutout_model, text_behind_subject,
foreground_video_path and caption_main_word_only. All generated folders stay in
Outputs/Subject_Cutouts. The temporary-folder caller bug was fixed without
weakening that boundary. The studio binds to localhost. Async preview status is
held in memory and is lost on restart; files/reports remain on disk. Native
video jobs retain their existing persistent receipts.

## Real footage verification

Source: Working_Projects/05/cut.mp4, 1080×1920, 60 fps. One second of actual
talking-head footage was used for the end-to-end proof.

| Test | Measured result |
| --- | --- |
| Earlier U2-NetP | 60 frames, 1s; 39.038s runtime. Visible shirt holes and weaker edges. |
| Earlier RVM | 30 frames, 1s; 12.405s runtime, 10.101s inference. Better hair and full shirt coverage. |
| Final native RVM | 30 frames, 1s; 7.475s runtime, 5.933s inference; no state reset in this range. |

These used different sampling/preparation/encoder settings and are not controlled
speed comparisons. The earlier encoded RVM first-frame alpha decoded into
566,271 transparent, 1,425,557 opaque and 81,772 soft-edge pixels.

Final native job job-1795599746-6964cfa1fa generated its foreground from prepared
source, preserved word timing and completed Remotion packaging. Actual rendered
front captions, full-line-behind and main-word-behind images/videos were distinct
and visually inspected. “Bring your story” is demonstration text, not speech.

All 77 styles passed structural word coverage and start/middle/end rendering.
Original 75 have actual frame checks; the two additions passed three frames each
and short H.264 renders. The cutout API passed missing-source/invalid-model /
invalid-fps rejection, unknown-job 404, async completion, output boundary, actual
range delivery and traversal rejection. UI syntax and selection controls passed.
Reports and real sample videos are in [verification](verification/).

## Limits and further work

Pixel-for-pixel parity with WhiteStair's private export has not been established.
The one-second footage test is not a broad benchmark across people and lighting.
Hair, hands, motion blur, transparent objects, low contrast, occlusion and multiple
people require review. RVM is for people; U2-NetP can flicker. Neither exposes
a user-clicked target-object tracker in this integration.

The system now allows preset selection and placement. Original fields support
per-word/font/palette overrides through edit JSON. Natural-language routing,
Urdu keyword translation and automated style fusion await the user's next brief.
