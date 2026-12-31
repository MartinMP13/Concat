# AI Cinematic News Workflow for Concat

## Goal

Design an Android-first workflow for producing short-form news videos (60–90 seconds) in Concat, with a 9:16 target, individually managed visual scenes, narration, subtitles, and a conventional editable timeline.

This document is an implementation plan. It does not claim that external image-generation, text-to-speech, or hosted AI services are already integrated.

## Existing architecture constraints

- Concat is an existing cross-platform editor with a Rust engine and a JSON-RPC editor API.
- The Android application is Kotlin + Jetpack Compose and communicates with the engine through `EngineBridge` / `EditorApi.call(json)`.
- Android can fall back to `FakeEngineBridge` when native bindings are absent or fail to load. That fallback is not a production rendering engine.
- The documented MCP server is a desktop-oriented integration. Android MCP availability must not be assumed.
- Preserve the existing project format and editor API rather than introducing a separate timeline model.

## User workflow

1. **Story brief** — enter a topic, target duration, language, tone, and verified facts/source notes.
2. **Script and rundown** — draft narration and split it into timed scenes. Clearly mark facts that need verification; never fabricate names, figures, quotes, dates, or locations.
3. **Scene assets** — attach one independent image or video asset per scene. Keep each scene asset separate; do not combine the storyboard into a single collage.
4. **Voice and captions** — provide narration audio and editable subtitle segments aligned to the script.
5. **Timeline assembly** — create or populate a 9:16 project using the existing editor API, with scene clips, narration, captions, and optional music.
6. **Review** — allow the user to replace/reorder assets, edit text, adjust timing, and preview the result.
7. **Export** — use Concat's existing export pipeline and report the actual output status.

## Proposed milestones

### Milestone 1 — Architecture discovery
- Map the Android project screens, navigation, project creation, media import, timeline commands, caption support, and export flow.
- Identify existing API methods and data models before adding new ones.
- Confirm build/test commands and native-engine requirements.

### Milestone 2 — News project preset
- Add a reusable 9:16 news project preset using existing project settings.
- Provide default duration targets and a scene-based rundown structure.
- Keep all generated assets as separate media files.

### Milestone 3 — Storyboard and script UI
- Add an Android screen for the brief, script, and scene list.
- Keep AI providers behind an interface so local or user-configured services can be added without coupling the editor UI to one vendor.
- Show clear loading, failure, and retry states.

### Milestone 4 — Asset, voice, and caption integration
- Connect scene media to the existing media import pipeline.
- Connect narration and subtitle tracks to existing editor API capabilities.
- Keep generated content replaceable and editable.

### Milestone 5 — Timeline assembly and export
- Assemble a normal Concat project from the scene rundown.
- Validate preview, save/reopen, and export using the real native engine.
- Add automated tests for project generation and timing.

## Acceptance criteria

- The user can create a 9:16 news project on Android.
- Every storyboard scene maps to its own editable timeline clip and independent asset.
- Narration and subtitles remain editable.
- The project can be saved, reopened, previewed, and exported through Concat's existing engine.
- The app never reports a successful export unless the engine confirms it.
- FakeEngineBridge is not treated as proof of production export capability.
- AI integrations are optional and clearly disclose whether they require a network connection or external credentials.

## Next engineering task

Inspect the Android navigation, project creation, media import, timeline, and export implementation. Record the exact source files and existing JSON API calls before modifying production code.
