# Chalk

A desktop teaching console for online teachers. Switch scenes during your live
class and the audio mix changes automatically — your mic level, desktop audio,
and noise reduction all adjust per scene. Students always hear the right audio.

## What it solves

When you switch scenes in OBS, Zoom ignores your audio setup and keeps using
your raw microphone. Chalk fixes this by routing everything through a single
virtual audio device that Zoom points at permanently. Scene switch → audio
profile switches → students hear the right mix. Automatically.

## Download

Coming soon. See [Releases](../../releases).

## Build from source

### Requirements
- Rust (install via rustup.rs)
- Node.js 20+
- OBS Studio

### Run in development
```bash
npm install
npm run tauri dev
```

### Build installer
```bash
npm run tauri build
```

## Status

Active development. Core scene switching and audio routing in progress.

## License

MIT
