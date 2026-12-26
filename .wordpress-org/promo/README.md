# All-in-One WP Preloader: promo video

A 1920×1080, 30 fps promo video built with [Remotion](https://www.remotion.dev/) (free license for individuals). Everything is code, so no editing software is needed.

## Setup

```
cd .wordpress-org/promo
npm install
```

## Commands

| Command | What it does |
|---|---|
| `npm run studio` | Opens Remotion Studio in your browser to preview the video with a timeline. |
| `npm run voiceover:placeholder` | Creates a temporary voiceover with the Windows speech engine. |
| `npm run voiceover:sync -- path/to/voiceover.wav` | Syncs the video to a recording (see below). |
| `npm run render` | Renders the final video to `out/promo.mp4`. |

## Recording the voiceover

1. Read the script in `src/script.js`, one line ( "beat" ) at a time.
2. Pause about **half a second between sentences** and about **1 second between scenes**. The pauses are how the sync finds each line.
3. You can rephrase lines naturally, but keep their order. Keep the loader names in scene 4, because the visuals change on them.
4. Save one WAV or MP3 file.

## Syncing and rendering

```
npm run voiceover:sync -- C:/path/to/my-voiceover.wav
npm run studio      # check it
npm run render      # final video in out/promo.mp4
```

The sync copies the file into `public/`, finds the 22 lines in it, and writes `src/voiceover.json`. Every scene then starts, ends and changes on your voice. Check the list it prints: each line should show the right sentence.

If it reports the wrong number of lines:

- Noisy room: `npm run voiceover:sync -- my-vo.wav --noise=-32`
- Short pauses: `npm run voiceover:sync -- my-vo.wav --min-silence=0.2`

## Changing things

- **Script:** `src/script.js`. If you change the number of lines, update the scene that uses them.
- **Scenes:** `src/scenes/`, one file per scene.
- **Loaders:** `src/components/Loaders.jsx`, recreated from `assets/css/style.css` with the same timings and easings.
- **Demo site name and URL:** `src/theme.js` ( "Preloader", preloader.local ).
- **Print timings:** `node scripts/print-timeline.mjs`
