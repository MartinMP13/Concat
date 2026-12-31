# Android implementation map — AI cinematic news workflow

Branch: `feature/ai-cinematic-news-workflow`

This map records the existing Android integration points inspected before production changes. It is intended to prevent parallel or duplicate editor implementations.

## Confirmed application entry points

- `android-native/app/src/main/java/app/concat/editor/MainActivity.kt`
  - Owns the top-level screen switch between projects, editor, and settings.
- `android-native/app/src/main/java/app/concat/editor/ui/projects/ProjectsScreen.kt`
  - Owns project listing and creation.
  - Defines `Aspect.Portrait` as 1080×1920 (9:16), `Landscape` as 1920×1080, and `Square` as 1080×1080.
  - Creates projects through `app.api.createProject(...)`.
- `android-native/app/src/main/java/app/concat/editor/ui/editor/EditorScreen.kt`
  - Main editor Compose screen.
- `android-native/app/src/main/java/app/concat/editor/ui/editor/EditorViewModel.kt`
  - Editor state and command orchestration.
- `android-native/app/src/main/java/app/concat/editor/api/ConcatApi.kt`
  - Kotlin wrapper around the editor JSON API.
- `android-native/app/src/main/java/app/concat/editor/engine/EngineBridge.kt`
  - Engine abstraction; production native bridge and debug fake bridge.
- `android-native/app/src/main/java/app/concat/editor/media/MediaCache.kt`
  - Media thumbnail/filmstrip/waveform cache.
- `android-native/app/src/main/java/app/concat/editor/export/ExportManager.kt` and `ExportService.kt`
  - Android export workflow.
- `src/crates/concat-mobile/src/api.rs`
  - Rust mobile API implementation and command surface.

## Confirmed existing capabilities relevant to the project

- New Android projects already support a 9:16 portrait canvas.
- Android has an existing editor UI and view model; a news workflow should integrate with these rather than create a second editor.
- Captions have an existing editor surface in `ui/editor/Captions.kt`.
- The app uses the JSON API through `EngineBridge.call`; all engine calls must respect the existing threading guidance.
- Debug builds may use `FakeEngineBridge`, which is an in-memory stand-in. Its preview/export behavior must not be treated as production validation.
- The documented MCP integration launches the Concat desktop binary. Android MCP support is not established by the repository docs.

## Implementation boundary

The first user-facing feature should be a **News Project Assistant** that prepares an editable scene rundown and then hands off to the existing project/editor APIs. It should not independently render a video or pretend that images/audio have been generated when no provider is configured.

Before wiring the assistant into `MainActivity`, inspect the complete project creation UI, editor view model command methods, API models, media picker/import flow, caption commands, and export manager. Then implement the smallest end-to-end vertical slice and test with the real native engine.

## Next code inspection checklist

- [ ] Project creation dialog and callback in `ProjectsScreen.kt`
- [ ] Editor screen state and toolbar extension points
- [ ] Media picker/import methods and Android URI handling
- [ ] Clip sequence / timeline insertion API
- [ ] Caption creation and timing API
- [ ] Export status/error handling
- [ ] Existing Compose UI tests and Android CI workflow
