# @aws-amplify/ui-react-liveness

## 3.7.2

### Patch Changes

- Updated dependencies [[`c51b7dee4497625aa995844e6062b50737ae8b34`](https://github.com/aws-amplify/amplify-ui/commit/c51b7dee4497625aa995844e6062b50737ae8b34)]:
  - @aws-amplify/ui@6.15.9
  - @aws-amplify/ui-react@6.15.9

## 3.7.1

### Patch Changes

- Updated dependencies [[`c0cccad2cc6db1c9be2df4381d7eb089c8ac4f62`](https://github.com/aws-amplify/amplify-ui/commit/c0cccad2cc6db1c9be2df4381d7eb089c8ac4f62)]:
  - @aws-amplify/ui@6.15.8
  - @aws-amplify/ui-react@6.15.8

## 3.7.0

### Minor Changes

- [#7153](https://github.com/aws-amplify/amplify-ui/pull/7153) [`646d717d4b14ca170c77cedaccef00adbd162ada`](https://github.com/aws-amplify/amplify-ui/commit/646d717d4b14ca170c77cedaccef00adbd162ada) Thanks [@osama-rizk](https://github.com/osama-rizk)! - feat(liveness): add `components.CancelButton` to replace or hide (`null`) the cancel button, and end the session with the user cancel close code when FaceLivenessDetector is unmounted while recording

### Patch Changes

- [#7152](https://github.com/aws-amplify/amplify-ui/pull/7152) [`b92a307a2b13e62f93ebccbf9f2c96159d665fe0`](https://github.com/aws-amplify/amplify-ui/commit/b92a307a2b13e62f93ebccbf9f2c96159d665fe0) Thanks [@osama-rizk](https://github.com/osama-rizk)! - fix(liveness): size FaceLivenessDetector to fill its host container

  - Redraw the liveness oval when the video element resizes (e.g. modal open animations, responsive layouts)
  - Fill the width and height of a host container with a definite height (e.g. a modal body); the camera is scaled to fill and cropped on the sides by at most 30% so the oval stays visible
  - Do not reserve space for the hidden photosensitivity warning when the start screen is disabled
  - Position the freshness color overlay relative to its own box so it renders correctly inside transformed modal dialogs
  - Keep the camera area at least 200px tall in hosts shorter than the detector's content

- Updated dependencies [[`b92a307a2b13e62f93ebccbf9f2c96159d665fe0`](https://github.com/aws-amplify/amplify-ui/commit/b92a307a2b13e62f93ebccbf9f2c96159d665fe0)]:
  - @aws-amplify/ui@6.15.7
  - @aws-amplify/ui-react@6.15.7

## 3.6.9

### Patch Changes

- Updated dependencies [[`733fd63bab9befbdbe1b00b2d7f61c4eb91d42ea`](https://github.com/aws-amplify/amplify-ui/commit/733fd63bab9befbdbe1b00b2d7f61c4eb91d42ea), [`d1f6570056abb7e1aa116f7da81df18ef687b129`](https://github.com/aws-amplify/amplify-ui/commit/d1f6570056abb7e1aa116f7da81df18ef687b129)]:
  - @aws-amplify/ui@6.15.6
  - @aws-amplify/ui-react@6.15.6

## 3.6.8

### Patch Changes

- [#7069](https://github.com/aws-amplify/amplify-ui/pull/7069) [`daa76aec4ffe2c0ed8cd381c54e4e95feff8097c`](https://github.com/aws-amplify/amplify-ui/commit/daa76aec4ffe2c0ed8cd381c54e4e95feff8097c) Thanks [@pranavosu](https://github.com/pranavosu)! - Widen `@aws-sdk/client-rekognitionstreaming` to `^3.974.0` and `@aws-sdk/util-format-url` to `^3.972.37`. The previous exact pin on `3.967.0` transitively pinned `@aws-sdk/core@3.967.0` -> `@aws-sdk/xml-builder@3.965.0` -> `fast-xml-parser@5.2.5`, which consumers could not override without a forced resolution and which triggers scanner findings for CVE-2026-26278 and CVE-2026-25896. From `3.974.0` onward the SDK ranges its own `@aws-sdk/core` dependency, which resolves to a `@aws-sdk/xml-builder` that no longer depends on `fast-xml-parser` at all, and future SDK patches now flow through without another pin bump.

- [#6962](https://github.com/aws-amplify/amplify-ui/pull/6962) [`379f6c05bf36d0341de36441097ddb7984151e9c`](https://github.com/aws-amplify/amplify-ui/commit/379f6c05bf36d0341de36441097ddb7984151e9c) Thanks [@ashuvssut](https://github.com/ashuvssut)! - Fix Metro warnings by explicitly exporting dist CSS entrypoints in package.json. Added `./dist/styles.css` export aliases to prevent Metro from implicitly falling back to file-based resolution.

- Updated dependencies [[`21fa602576b12fa59c0101b52eff8551d778352e`](https://github.com/aws-amplify/amplify-ui/commit/21fa602576b12fa59c0101b52eff8551d778352e), [`379f6c05bf36d0341de36441097ddb7984151e9c`](https://github.com/aws-amplify/amplify-ui/commit/379f6c05bf36d0341de36441097ddb7984151e9c)]:
  - @aws-amplify/ui@6.15.5
  - @aws-amplify/ui-react@6.15.5

## 3.6.7

### Patch Changes

- [#7005](https://github.com/aws-amplify/amplify-ui/pull/7005) [`3e28d0d60c45095e30d31dc39211975ad59cd23d`](https://github.com/aws-amplify/amplify-ui/commit/3e28d0d60c45095e30d31dc39211975ad59cd23d) Thanks [@pranavosu](https://github.com/pranavosu)! - fix(react-liveness): add onError handlers and model load timeout to prevent silent stuck state

  Previously, if the BlazeFace model or WASM backend failed to load, the
  `detectFace` service would throw but the state machine had no `onError`
  handler for the `detectFaceBeforeStart`, `detectFaceDistanceBeforeRecording`,
  or `initializeLivenessStream` states. XState would silently stay stuck in that
  state forever without firing the `onError` callback.

  Additionally, if the CDN request for model assets stalled without rejecting,
  `modelLoadingPromise` would hang indefinitely with no timeout.

  This change:

  - Adds `onError` transitions to `detectFaceBeforeStart`,
    `detectFaceDistanceBeforeRecording`, and `initializeLivenessStream` states
  - Removes the silent catch around `modelLoadingPromise` so model load failures
    properly propagate as errors instead of causing a downstream TypeError
  - Adds a 10s timeout to `triggerModelLoading()` so stalled network requests
    reject instead of hanging forever

- [#7007](https://github.com/aws-amplify/amplify-ui/pull/7007) [`6b22524afa8eacaa5bc945418a1a4e89e36da638`](https://github.com/aws-amplify/amplify-ui/commit/6b22524afa8eacaa5bc945418a1a4e89e36da638) Thanks [@pranavosu](https://github.com/pranavosu)! - fix(react-liveness): clear model load timeout timer on rejection

  The model loading timeout introduced previously only cleared the timer
  when `loadModels()` resolved (via `.then()`). If `loadModels()` rejected
  (e.g. a fast CDN failure or WASM compile error), the 10s timer was left
  running, leaking until it fired. Switched to `.finally()` so the timer is
  cleared on both resolve and reject paths.

- [#7006](https://github.com/aws-amplify/amplify-ui/pull/7006) [`87b2e20949e5b8083ef63c11965f1e322f3416d1`](https://github.com/aws-amplify/amplify-ui/commit/87b2e20949e5b8083ef63c11965f1e322f3416d1) Thanks [@pranavosu](https://github.com/pranavosu)! - fix(react-liveness): buffer WebSocket messages to prevent dropped server events

  The `CustomWebSocketFetchHandler` async iterator used a single `resolve`
  function that was initialized as a no-op. If the server sent messages before
  the consumer called `.next()` on the iterator, those messages were silently
  dropped. This caused intermittent hangs where the `ServerSessionInformationEvent`
  was lost and the state machine polled `waitForSessionInfo` forever.

  This change replaces the single resolve/reject pattern with a proper message
  queue that buffers incoming WebSocket messages until the consumer is ready to
  receive them.

## 3.6.6

### Patch Changes

- [#6998](https://github.com/aws-amplify/amplify-ui/pull/6998) [`d5c132cf5af7092343d8eadfe19cf5e578cf159e`](https://github.com/aws-amplify/amplify-ui/commit/d5c132cf5af7092343d8eadfe19cf5e578cf159e) Thanks [@pranavosu](https://github.com/pranavosu)! - fix(react-liveness): fire onError on server-initiated WebSocket close codes

## 3.6.5

### Patch Changes

- [#6970](https://github.com/aws-amplify/amplify-ui/pull/6970) [`9ade838ec307d9a5094784c83afb673cb3dad4ad`](https://github.com/aws-amplify/amplify-ui/commit/9ade838ec307d9a5094784c83afb673cb3dad4ad) Thanks [@soberm](https://github.com/soberm)! - fix(liveness): use ideal constraint for localStorage camera ID to prevent stale deviceId errors

- Updated dependencies [[`3b0710ffddf12cf46315c231fcf2f5d0523e9551`](https://github.com/aws-amplify/amplify-ui/commit/3b0710ffddf12cf46315c231fcf2f5d0523e9551), [`a6470c163288a6dcd928959d41b4cf74e71ddd27`](https://github.com/aws-amplify/amplify-ui/commit/a6470c163288a6dcd928959d41b4cf74e71ddd27)]:
  - @aws-amplify/ui-react@6.15.4
  - @aws-amplify/ui@6.15.4

## 3.6.4

### Patch Changes

- Updated dependencies [[`00c6b6cb4d0dfe4f6389b70da04acdb3f70bde53`](https://github.com/aws-amplify/amplify-ui/commit/00c6b6cb4d0dfe4f6389b70da04acdb3f70bde53), [`aea51618abe852ffedd4375a592cffb976880a66`](https://github.com/aws-amplify/amplify-ui/commit/aea51618abe852ffedd4375a592cffb976880a66)]:
  - @aws-amplify/ui@6.15.3
  - @aws-amplify/ui-react@6.15.3

## 3.6.3

### Patch Changes

- [#6911](https://github.com/aws-amplify/amplify-ui/pull/6911) [`e15a05b8771b74f6ddfc94acf9b049542c5e0290`](https://github.com/aws-amplify/amplify-ui/commit/e15a05b8771b74f6ddfc94acf9b049542c5e0290) Thanks [@osama-rizk](https://github.com/osama-rizk)! - fix(react-liveness): bundle @mediapipe/face_detection for Vite 8.0.0 compatibility

## 3.6.2

### Patch Changes

- [#6896](https://github.com/aws-amplify/amplify-ui/pull/6896) [`e51fdca297119e0f694e6fc8e89d1e7c32915cba`](https://github.com/aws-amplify/amplify-ui/commit/e51fdca297119e0f694e6fc8e89d1e7c32915cba) Thanks [@pranavosu](https://github.com/pranavosu)! - fix(liveness): stop camera stream on user cancel

- Updated dependencies [[`d7c34c609830395d09f078902de1c17aa5674d5f`](https://github.com/aws-amplify/amplify-ui/commit/d7c34c609830395d09f078902de1c17aa5674d5f)]:
  - @aws-amplify/ui@6.15.2
  - @aws-amplify/ui-react@6.15.2

## 3.6.1

### Patch Changes

- Updated dependencies [[`8b2d38cd9da29d159c26070299b4ac4b97419b82`](https://github.com/aws-amplify/amplify-ui/commit/8b2d38cd9da29d159c26070299b4ac4b97419b82)]:
  - @aws-amplify/ui@6.15.1
  - @aws-amplify/ui-react@6.15.1

## 3.6.0

### Minor Changes

- [#6834](https://github.com/aws-amplify/amplify-ui/pull/6834) [`0401829108ffae82db4fa776c96e8d0075a591b9`](https://github.com/aws-amplify/amplify-ui/commit/0401829108ffae82db4fa776c96e8d0075a591b9) Thanks [@osama-rizk](https://github.com/osama-rizk)! - feat(storage-browser): Folder deletion.

### Patch Changes

- Updated dependencies [[`0401829108ffae82db4fa776c96e8d0075a591b9`](https://github.com/aws-amplify/amplify-ui/commit/0401829108ffae82db4fa776c96e8d0075a591b9)]:
  - @aws-amplify/ui-react@6.15.0
  - @aws-amplify/ui@6.15.0

## 3.5.1

### Patch Changes

- [#6744](https://github.com/aws-amplify/amplify-ui/pull/6744) [`d4160ac8c74a02f4c2ab026cb563ff226dd7dd20`](https://github.com/aws-amplify/amplify-ui/commit/d4160ac8c74a02f4c2ab026cb563ff226dd7dd20) Thanks [@bobbor](https://github.com/bobbor)! - feat: Add nextjs 16 compatibility.

- Updated dependencies [[`25cf1983b7ecf91f7ab7bb1c2cb76a4df252fdf7`](https://github.com/aws-amplify/amplify-ui/commit/25cf1983b7ecf91f7ab7bb1c2cb76a4df252fdf7), [`167714536a6dbe43f918b5c8f3a46afb6f9c66fb`](https://github.com/aws-amplify/amplify-ui/commit/167714536a6dbe43f918b5c8f3a46afb6f9c66fb)]:
  - @aws-amplify/ui@6.14.0
  - @aws-amplify/ui-react@6.14.0

## 3.5.0

### Minor Changes

- [#6633](https://github.com/aws-amplify/amplify-ui/pull/6633) [`23d141737e6c4997e748dd02874ca9448238abfc`](https://github.com/aws-amplify/amplify-ui/commit/23d141737e6c4997e748dd02874ca9448238abfc) Thanks [@riasatali42](https://github.com/riasatali42)! - Pass default device info using ID. Emit detailed device info on liveness complete. DEFAULT_CAMERA_NOT_FOUND_ERROR added in onError callback if device not found with deviceId.

### Patch Changes

- Updated dependencies [[`7a8566e4e38ac52353cace115e79786083429aa1`](https://github.com/aws-amplify/amplify-ui/commit/7a8566e4e38ac52353cace115e79786083429aa1)]:
  - @aws-amplify/ui@6.13.0
  - @aws-amplify/ui-react@6.13.2

## 3.4.7

### Patch Changes

- Updated dependencies [[`23d2233315d7eaf1e6cd814ce3585942a51f8834`](https://github.com/aws-amplify/amplify-ui/commit/23d2233315d7eaf1e6cd814ce3585942a51f8834)]:
  - @aws-amplify/ui@6.12.1
  - @aws-amplify/ui-react@6.13.1

## 3.4.6

### Patch Changes

- Updated dependencies [[`dc63ac61ce5768fdbc353800f4477f3fc71c1970`](https://github.com/aws-amplify/amplify-ui/commit/dc63ac61ce5768fdbc353800f4477f3fc71c1970)]:
  - @aws-amplify/ui-react@6.13.0
  - @aws-amplify/ui@6.12.0

## 3.4.5

### Patch Changes

- Updated dependencies [[`4663860c126440e2213e58b58540756f70328338`](https://github.com/aws-amplify/amplify-ui/commit/4663860c126440e2213e58b58540756f70328338), [`40d6a0ef10157988b044339d8ac837fb757223a3`](https://github.com/aws-amplify/amplify-ui/commit/40d6a0ef10157988b044339d8ac837fb757223a3), [`414b67a7a7c5a747a36970e0db961934b71e6265`](https://github.com/aws-amplify/amplify-ui/commit/414b67a7a7c5a747a36970e0db961934b71e6265), [`8fae3332b6c9297efcd2d536a55cbcf4ecd46168`](https://github.com/aws-amplify/amplify-ui/commit/8fae3332b6c9297efcd2d536a55cbcf4ecd46168)]:
  - @aws-amplify/ui@6.11.0
  - @aws-amplify/ui-react@6.12.1

## 3.4.4

### Patch Changes

- Updated dependencies [[`8319d5afaa9f3de59f18d72d873953a1fd0e1b73`](https://github.com/aws-amplify/amplify-ui/commit/8319d5afaa9f3de59f18d72d873953a1fd0e1b73)]:
  - @aws-amplify/ui-react@6.12.0

## 3.4.3

### Patch Changes

- [#6656](https://github.com/aws-amplify/amplify-ui/pull/6656) [`50ceedfe153f4b89d80e5dca4ee7ae355e0cd8e8`](https://github.com/aws-amplify/amplify-ui/commit/50ceedfe153f4b89d80e5dca4ee7ae355e0cd8e8) Thanks [@osama-rizk](https://github.com/osama-rizk)! - fix(ui-react-liveness): oval ratio multiplier

## 3.4.2

### Patch Changes

- [#6614](https://github.com/aws-amplify/amplify-ui/pull/6614) [`b245c0d45fb3728dc6a293f3ffda3cb9b123569b`](https://github.com/aws-amplify/amplify-ui/commit/b245c0d45fb3728dc6a293f3ffda3cb9b123569b) Thanks [@adrianjoshua-strutt](https://github.com/adrianjoshua-strutt)! - fix(liveness): null-check for getSettings in UseMediaStreamInVideo

## 3.4.1

### Patch Changes

- [#6608](https://github.com/aws-amplify/amplify-ui/pull/6608) [`6eae6069d46fa548e2f43a757389204aac8fc8f1`](https://github.com/aws-amplify/amplify-ui/commit/6eae6069d46fa548e2f43a757389204aac8fc8f1) Thanks [@osama-rizk](https://github.com/osama-rizk)! - fix(liveness): bump FACE_MOVEMENT_AND_LIGHT_CHALLENGE challenge to 2.0.0

## 3.4.0

### Minor Changes

- [#6606](https://github.com/aws-amplify/amplify-ui/pull/6606) [`8b77604dc4d92de5921eaa4fc3066d34506cb638`](https://github.com/aws-amplify/amplify-ui/commit/8b77604dc4d92de5921eaa4fc3066d34506cb638) Thanks [@osama-rizk](https://github.com/osama-rizk)! - feat(liveness): add support for face movement only/no light challenge

## 3.3.9

### Patch Changes

- [#6521](https://github.com/aws-amplify/amplify-ui/pull/6521) [`1002c52796c78243f836c3c0edc95edfe244f112`](https://github.com/aws-amplify/amplify-ui/commit/1002c52796c78243f836c3c0edc95edfe244f112) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(lint): add consistent import/export type eslint rules

- Updated dependencies [[`1002c52796c78243f836c3c0edc95edfe244f112`](https://github.com/aws-amplify/amplify-ui/commit/1002c52796c78243f836c3c0edc95edfe244f112)]:
  - @aws-amplify/ui-react@6.11.2
  - @aws-amplify/ui@6.10.3

## 3.3.8

### Patch Changes

- [#6520](https://github.com/aws-amplify/amplify-ui/pull/6520) [`14a6df50e04b251aaf7a215ea2a84628303002ab`](https://github.com/aws-amplify/amplify-ui/commit/14a6df50e04b251aaf7a215ea2a84628303002ab) Thanks [@ashwinkumar6](https://github.com/ashwinkumar6)! - chore: update aws-amplify version

- Updated dependencies [[`8d3eb0ba28dcab0b627134b465c18ca9ae01c4a1`](https://github.com/aws-amplify/amplify-ui/commit/8d3eb0ba28dcab0b627134b465c18ca9ae01c4a1), [`14a6df50e04b251aaf7a215ea2a84628303002ab`](https://github.com/aws-amplify/amplify-ui/commit/14a6df50e04b251aaf7a215ea2a84628303002ab)]:
  - @aws-amplify/ui-react@6.11.1
  - @aws-amplify/ui@6.10.2

## 3.3.7

### Patch Changes

- Updated dependencies [[`e4d8cc8c04dd428d38289085a9bf797b87c058a2`](https://github.com/aws-amplify/amplify-ui/commit/e4d8cc8c04dd428d38289085a9bf797b87c058a2), [`e533dbbdade9d5ffdbd5aa7c446d958dd1980d43`](https://github.com/aws-amplify/amplify-ui/commit/e533dbbdade9d5ffdbd5aa7c446d958dd1980d43), [`80a0bd6f5179ff585ecc1fec4e6e3f152669258e`](https://github.com/aws-amplify/amplify-ui/commit/80a0bd6f5179ff585ecc1fec4e6e3f152669258e), [`58d7b1ba39b41d59f99328a9c46d92cce840fcdf`](https://github.com/aws-amplify/amplify-ui/commit/58d7b1ba39b41d59f99328a9c46d92cce840fcdf)]:
  - @aws-amplify/ui@6.10.1
  - @aws-amplify/ui-react@6.11.0

## 3.3.6

### Patch Changes

- Updated dependencies [[`36c631a076b7d3d1aafc18a5854575e20e0592c2`](https://github.com/aws-amplify/amplify-ui/commit/36c631a076b7d3d1aafc18a5854575e20e0592c2)]:
  - @aws-amplify/ui-react@6.10.0
  - @aws-amplify/ui@6.10.0

## 3.3.5

### Patch Changes

- Updated dependencies []:
  - @aws-amplify/ui-react@6.9.5

## 3.3.4

### Patch Changes

- [#6437](https://github.com/aws-amplify/amplify-ui/pull/6437) [`f2566d3f977a0fcc423fc824ba82c02b76e632c0`](https://github.com/aws-amplify/amplify-ui/commit/f2566d3f977a0fcc423fc824ba82c02b76e632c0) Thanks [@tiffanynwyeung](https://github.com/tiffanynwyeung)! - fix(liveness): increase max frame rate and bitrate

- Updated dependencies [[`e0fcb4322ab8af7e0699da577dc5fbcf9f7e56cc`](https://github.com/aws-amplify/amplify-ui/commit/e0fcb4322ab8af7e0699da577dc5fbcf9f7e56cc)]:
  - @aws-amplify/ui@6.9.1
  - @aws-amplify/ui-react@6.9.4

## 3.3.3

### Patch Changes

- Updated dependencies [[`00fadd4f0fe8c79b6045558053257e9375942ca1`](https://github.com/aws-amplify/amplify-ui/commit/00fadd4f0fe8c79b6045558053257e9375942ca1), [`81543cb38604a80ca2d8b93cfb7d1884d43e0a4f`](https://github.com/aws-amplify/amplify-ui/commit/81543cb38604a80ca2d8b93cfb7d1884d43e0a4f)]:
  - @aws-amplify/ui-react@6.9.3
  - @aws-amplify/ui@6.9.0

## 3.3.2

### Patch Changes

- Updated dependencies [[`fa6984721124029cf2e7d5b4ac5a3cc6c34097a6`](https://github.com/aws-amplify/amplify-ui/commit/fa6984721124029cf2e7d5b4ac5a3cc6c34097a6)]:
  - @aws-amplify/ui@6.8.2
  - @aws-amplify/ui-react@6.9.2

## 3.3.1

### Patch Changes

- Updated dependencies [[`272ec8e575718ea990dcb9f51d1baaf522f45fb6`](https://github.com/aws-amplify/amplify-ui/commit/272ec8e575718ea990dcb9f51d1baaf522f45fb6), [`6e51c1750f8f3e01cf8827f4c5c2e5ef02240ca6`](https://github.com/aws-amplify/amplify-ui/commit/6e51c1750f8f3e01cf8827f4c5c2e5ef02240ca6)]:
  - @aws-amplify/ui@6.8.1
  - @aws-amplify/ui-react@6.9.1

## 3.3.0

### Minor Changes

- [#6296](https://github.com/aws-amplify/amplify-ui/pull/6296) [`8d2aa79b174d4e48aaca913bd568898b8c8975a2`](https://github.com/aws-amplify/amplify-ui/commit/8d2aa79b174d4e48aaca913bd568898b8c8975a2) Thanks [@calebpollman](https://github.com/calebpollman)! - feat(react): reenable react 19 support

### Patch Changes

- Updated dependencies [[`8757f03b7b1d761d9a13cfe29382a2208d4f3999`](https://github.com/aws-amplify/amplify-ui/commit/8757f03b7b1d761d9a13cfe29382a2208d4f3999), [`8d2aa79b174d4e48aaca913bd568898b8c8975a2`](https://github.com/aws-amplify/amplify-ui/commit/8d2aa79b174d4e48aaca913bd568898b8c8975a2)]:
  - @aws-amplify/ui@6.8.0
  - @aws-amplify/ui-react@6.9.0

## 3.2.1

### Patch Changes

- [#6278](https://github.com/aws-amplify/amplify-ui/pull/6278) [`475e4a37a404bd116ec55e95579acb8f2d23c9a4`](https://github.com/aws-amplify/amplify-ui/commit/475e4a37a404bd116ec55e95579acb8f2d23c9a4) Thanks [@jordanvn](https://github.com/jordanvn)! - revert changes introduced for React 19 support

- Updated dependencies [[`475e4a37a404bd116ec55e95579acb8f2d23c9a4`](https://github.com/aws-amplify/amplify-ui/commit/475e4a37a404bd116ec55e95579acb8f2d23c9a4)]:
  - @aws-amplify/ui-react@6.8.1

## 3.2.0

### Minor Changes

- [#5826](https://github.com/aws-amplify/amplify-ui/pull/5826) [`954e9be2d055a57ebddab5b902e3e6b427d09f67`](https://github.com/aws-amplify/amplify-ui/commit/954e9be2d055a57ebddab5b902e3e6b427d09f67) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(react): add support for React 19

### Patch Changes

- [#6255](https://github.com/aws-amplify/amplify-ui/pull/6255) [`825cccc92f5c326f0f110c8439a1c2c6553ff00a`](https://github.com/aws-amplify/amplify-ui/commit/825cccc92f5c326f0f110c8439a1c2c6553ff00a) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(react): remove direct usage of react-test-renderer and types

- Updated dependencies [[`c623990d5fb6af635b1964a51a8ff2c807938235`](https://github.com/aws-amplify/amplify-ui/commit/c623990d5fb6af635b1964a51a8ff2c807938235), [`954e9be2d055a57ebddab5b902e3e6b427d09f67`](https://github.com/aws-amplify/amplify-ui/commit/954e9be2d055a57ebddab5b902e3e6b427d09f67)]:
  - @aws-amplify/ui-react@6.8.0

## 3.1.19

### Patch Changes

- [#6250](https://github.com/aws-amplify/amplify-ui/pull/6250) [`27c72b51e1f11073e383eb848a99589c234abb23`](https://github.com/aws-amplify/amplify-ui/commit/27c72b51e1f11073e383eb848a99589c234abb23) Thanks [@calebpollman](https://github.com/calebpollman)! - deps: resolve all versions of nanoid to 3.3.8

- Updated dependencies [[`4a9e16c194e145c6881583f2362bccd8974bc1fc`](https://github.com/aws-amplify/amplify-ui/commit/4a9e16c194e145c6881583f2362bccd8974bc1fc), [`96be188317d72b89b6bfbc14a3d4ee76daad2a8b`](https://github.com/aws-amplify/amplify-ui/commit/96be188317d72b89b6bfbc14a3d4ee76daad2a8b)]:
  - @aws-amplify/ui-react@6.7.2
  - @aws-amplify/ui@6.7.2

## 3.1.18

### Patch Changes

- Updated dependencies [[`9ab56f499f4596062fe4614a016efc3dfc88ef03`](https://github.com/aws-amplify/amplify-ui/commit/9ab56f499f4596062fe4614a016efc3dfc88ef03)]:
  - @aws-amplify/ui@6.7.1
  - @aws-amplify/ui-react@6.7.1

## 3.1.17

### Patch Changes

- Updated dependencies [[`70971f310`](https://github.com/aws-amplify/amplify-ui/commit/70971f310f69717657849f29d0a9e1d993b08d9a)]:
  - @aws-amplify/ui-react@6.7.0
  - @aws-amplify/ui@6.7.0

## 3.1.16

### Patch Changes

- Updated dependencies [[`2e3a051d9`](https://github.com/aws-amplify/amplify-ui/commit/2e3a051d9c2d48d5be22d2e83095cbd060ce2b40), [`f1b1da8a1`](https://github.com/aws-amplify/amplify-ui/commit/f1b1da8a1adfb23948156a5618cbf605279d941d), [`0d4d2b91c`](https://github.com/aws-amplify/amplify-ui/commit/0d4d2b91c84b2eb5e9365bb837855e5a9b4e3c06), [`24635cfd5`](https://github.com/aws-amplify/amplify-ui/commit/24635cfd5fb6b01bfd3bde1464c7064b2d1484c4)]:
  - @aws-amplify/ui-react@6.6.0
  - @aws-amplify/ui@6.6.6

## 3.1.15

### Patch Changes

- [#5917](https://github.com/aws-amplify/amplify-ui/pull/5917) [`3655af2be`](https://github.com/aws-amplify/amplify-ui/commit/3655af2be54733d364e71d3c7f86f32d7bbcf811) Thanks [@dbanksdesign](https://github.com/dbanksdesign)! - chore(ai): adding UA string for AIConversation

- Updated dependencies [[`6fea94b89`](https://github.com/aws-amplify/amplify-ui/commit/6fea94b890d9d497a3f13e189ea0b52e8dcdadb8), [`3655af2be`](https://github.com/aws-amplify/amplify-ui/commit/3655af2be54733d364e71d3c7f86f32d7bbcf811)]:
  - @aws-amplify/ui-react@6.5.5
  - @aws-amplify/ui@6.6.5

## 3.1.14

### Patch Changes

- Updated dependencies [[`ac7cb271a`](https://github.com/aws-amplify/amplify-ui/commit/ac7cb271aff895e643fb5dc927030df9245b7c5b)]:
  - @aws-amplify/ui@6.6.4
  - @aws-amplify/ui-react@6.5.4

## 3.1.13

### Patch Changes

- Updated dependencies [[`0d86485fc`](https://github.com/aws-amplify/amplify-ui/commit/0d86485fc4bf74766a1b82c69cfa322ed1e9baf7)]:
  - @aws-amplify/ui@6.6.3
  - @aws-amplify/ui-react@6.5.3

## 3.1.12

### Patch Changes

- [#5830](https://github.com/aws-amplify/amplify-ui/pull/5830) [`545aa6a60`](https://github.com/aws-amplify/amplify-ui/commit/545aa6a608b68b9fb78f5df56da0e1e09b537d58) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(rollup): upgrade rollup deps, migrate to mjs config file, enforce linting on mjs files

- [#5853](https://github.com/aws-amplify/amplify-ui/pull/5853) [`87d74a7de`](https://github.com/aws-amplify/amplify-ui/commit/87d74a7deaa7d0cf393dfed3fb3cc85a3790c382) Thanks [@calebpollman](https://github.com/calebpollman)! - fix(deps): remove @aws-amplify/core devDep from react-core

- Updated dependencies [[`22e285f58`](https://github.com/aws-amplify/amplify-ui/commit/22e285f5802e40b78c5a055a7384943c41252428), [`545aa6a60`](https://github.com/aws-amplify/amplify-ui/commit/545aa6a608b68b9fb78f5df56da0e1e09b537d58), [`87d74a7de`](https://github.com/aws-amplify/amplify-ui/commit/87d74a7deaa7d0cf393dfed3fb3cc85a3790c382)]:
  - @aws-amplify/ui-react@6.5.2
  - @aws-amplify/ui@6.6.2

## 3.1.11

### Patch Changes

- [#5796](https://github.com/aws-amplify/amplify-ui/pull/5796) [`bf9dbc334`](https://github.com/aws-amplify/amplify-ui/commit/bf9dbc334293aff844a835e1717ee529e1abded3) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(deps): Fix transitive dependencies.

- Updated dependencies [[`bf9dbc334`](https://github.com/aws-amplify/amplify-ui/commit/bf9dbc334293aff844a835e1717ee529e1abded3), [`3a677a1af`](https://github.com/aws-amplify/amplify-ui/commit/3a677a1afa60652fcd1a5adb734b9c94d4ba5c3d)]:
  - @aws-amplify/ui-react@6.5.1
  - @aws-amplify/ui@6.6.1

## 3.1.10

### Patch Changes

- [#5798](https://github.com/aws-amplify/amplify-ui/pull/5798) [`2f0119f4c`](https://github.com/aws-amplify/amplify-ui/commit/2f0119f4cae704976c29b1e3634c54d8fae9dd95) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): use video stream dimensions instead of videoEl dimensions

- Updated dependencies [[`0ddeea9d4`](https://github.com/aws-amplify/amplify-ui/commit/0ddeea9d432f12621e0e32dae346e72881b790db), [`7a12237d2`](https://github.com/aws-amplify/amplify-ui/commit/7a12237d2c96107ef97d3c62d9d26d6b6f1d824c)]:
  - @aws-amplify/ui-react@6.5.0
  - @aws-amplify/ui@6.6.0

## 3.1.9

### Patch Changes

- Updated dependencies [[`0ebf8b346`](https://github.com/aws-amplify/amplify-ui/commit/0ebf8b346bc744cd73e1e7891eafc07538d6419d)]:
  - @aws-amplify/ui-react@6.4.0
  - @aws-amplify/ui@6.5.0

## 3.1.8

### Patch Changes

- Updated dependencies [[`9d96dd1fe`](https://github.com/aws-amplify/amplify-ui/commit/9d96dd1fe51212e8e55b0dde816122a6f5672762)]:
  - @aws-amplify/ui@6.4.1
  - @aws-amplify/ui-react@6.3.1

## 3.1.7

### Patch Changes

- Updated dependencies [[`afffa89cb`](https://github.com/aws-amplify/amplify-ui/commit/afffa89cb29bb08ff1b626c727a2c9fb93bf11b3), [`afffa89cb`](https://github.com/aws-amplify/amplify-ui/commit/afffa89cb29bb08ff1b626c727a2c9fb93bf11b3), [`afffa89cb`](https://github.com/aws-amplify/amplify-ui/commit/afffa89cb29bb08ff1b626c727a2c9fb93bf11b3)]:
  - @aws-amplify/ui-react@6.3.0
  - @aws-amplify/ui@6.4.0

## 3.1.6

### Patch Changes

- Updated dependencies [[`c3dfbe044`](https://github.com/aws-amplify/amplify-ui/commit/c3dfbe044fd18e084cd411ce0ff84dcab1a80224)]:
  - @aws-amplify/ui@6.3.0
  - @aws-amplify/ui-react@6.2.2

## 3.1.5

### Patch Changes

- [#5737](https://github.com/aws-amplify/amplify-ui/pull/5737) [`a5acab9b4`](https://github.com/aws-amplify/amplify-ui/commit/a5acab9b41f8b0b07aa871c2dd64de7d78eeb71f) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): Hide verifying screen video (#5553)

- Updated dependencies [[`6e67ab6be`](https://github.com/aws-amplify/amplify-ui/commit/6e67ab6beb65e8ac7c7db6c6586df3c4f219bdbf), [`634815ff0`](https://github.com/aws-amplify/amplify-ui/commit/634815ff07defd89123963bab98f410c5e1fc9cd)]:
  - @aws-amplify/ui@6.2.0
  - @aws-amplify/ui-react@6.2.1

## 3.1.4

### Patch Changes

- [#5526](https://github.com/aws-amplify/amplify-ui/pull/5526) [`f31a09caf`](https://github.com/aws-amplify/amplify-ui/commit/f31a09cafa2a05c10dffab462dc193e0baf252e8) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(deps): refresh @aws-sdk/util-format-url dependency in liveness package

- Updated dependencies [[`0919e55ba`](https://github.com/aws-amplify/amplify-ui/commit/0919e55ba6d5ec5f21fbf6d2062618c51b91c09b), [`50ef7ca8e`](https://github.com/aws-amplify/amplify-ui/commit/50ef7ca8e3d6ba116f587158c80ea08a5deeb868), [`d73bd9cc8`](https://github.com/aws-amplify/amplify-ui/commit/d73bd9cc84a2bd07c86d0c6937cbde35fc2c4bc2), [`29f11a53c`](https://github.com/aws-amplify/amplify-ui/commit/29f11a53cc196bde1c25d15f2f79e332f6156cdc), [`e52db7be1`](https://github.com/aws-amplify/amplify-ui/commit/e52db7be1792fb3f83fd7934f25524cdaee2d100)]:
  - @aws-amplify/ui@6.1.0
  - @aws-amplify/ui-react@6.2.0

## 3.1.3

### Patch Changes

- [#5497](https://github.com/aws-amplify/amplify-ui/pull/5497) [`325187cb9`](https://github.com/aws-amplify/amplify-ui/commit/325187cb9753bedf343364ef4f92d6eb9ad9003a) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(dependabot): Update dependencies in liveness package (@aws-sdk/client-rekognitionstreaming) to get fast-xml-parser fix

## 3.1.2

### Patch Changes

- Updated dependencies [[`a0248855b`](https://github.com/aws-amplify/amplify-ui/commit/a0248855b85fe4a95d5b941b98b9d34cbc46298f), [`98135dfac`](https://github.com/aws-amplify/amplify-ui/commit/98135dfacccd5213e52b5001adbd1702e6f883fe)]:
  - @aws-amplify/ui-react@6.1.14

## 3.1.1

### Patch Changes

- Updated dependencies [[`31b9f299e`](https://github.com/aws-amplify/amplify-ui/commit/31b9f299e0b6253b9880700f836f47292453b40e), [`0483dd833`](https://github.com/aws-amplify/amplify-ui/commit/0483dd833698b518d1c88d98871cafb1b6019c75)]:
  - @aws-amplify/ui-react@6.1.13
  - @aws-amplify/ui@6.0.17

## 3.1.0

### Minor Changes

- [#5344](https://github.com/aws-amplify/amplify-ui/pull/5344) [`407b7a52c`](https://github.com/aws-amplify/amplify-ui/commit/407b7a52c47d496cf3f158e17d617c7bc0cee065) Thanks [@esauerbo](https://github.com/esauerbo)! - feat(liveness): expose systemClockOffset to override rekognition client config.

  If there is a clock skew greater than five minutes, you can optionally pass `systemClockOffset` to the `FaceLivenessDetectorCore` config, which will be applied as an offset to signing times.

  ```
  <FaceLivenessDetectorCore
    ...
    config={{
      systemClockOffset:
        createLivenessSessionApiData['systemClockOffset'],
    }}
  />
  ```

### Patch Changes

- [#5334](https://github.com/aws-amplify/amplify-ui/pull/5334) [`a369d8b08`](https://github.com/aws-amplify/amplify-ui/commit/a369d8b083625d18ebbe9a23f70a8309f4fde4a9) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(deps): Update client-rekognitionstreaming sdk and custom fetch handler

## 3.0.24

### Patch Changes

- [#5303](https://github.com/aws-amplify/amplify-ui/pull/5303) [`47fb5ef77`](https://github.com/aws-amplify/amplify-ui/commit/47fb5ef778847c11310e4200bbfed17e9edf250a) Thanks [@esauerbo](https://github.com/esauerbo)! - fix(liveness): Fix photosensitivity text customization

## 3.0.23

### Patch Changes

- [#5298](https://github.com/aws-amplify/amplify-ui/pull/5298) [`36a211868`](https://github.com/aws-amplify/amplify-ui/commit/36a21186808c4983cbbf1460a2cad45d9e78de24) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): target android chrome 125 to use alternate mime type

- [#5276](https://github.com/aws-amplify/amplify-ui/pull/5276) [`af879d490`](https://github.com/aws-amplify/amplify-ui/commit/af879d49061cb9e0070d8f735b9a9148a3e74428) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): add more granular timeout messages, remove disconnect timeout

## 3.0.22

### Patch Changes

- Updated dependencies [[`d7098c2fd`](https://github.com/aws-amplify/amplify-ui/commit/d7098c2fda994fc1ef285b349108c0e8ada9cc34)]:
  - @aws-amplify/ui-react@6.1.12

## 3.0.21

### Patch Changes

- [#5258](https://github.com/aws-amplify/amplify-ui/pull/5258) [`dc1b3be5b`](https://github.com/aws-amplify/amplify-ui/commit/dc1b3be5bb7307a28c856547500384f9bee52d34) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(deps): update amplify scoped and RN dep versions

- Updated dependencies [[`dc1b3be5b`](https://github.com/aws-amplify/amplify-ui/commit/dc1b3be5bb7307a28c856547500384f9bee52d34)]:
  - @aws-amplify/ui-react@6.1.11
  - @aws-amplify/ui@6.0.16

## 3.0.20

### Patch Changes

- Updated dependencies [[`1ca7c38e1`](https://github.com/aws-amplify/amplify-ui/commit/1ca7c38e15c5a7d307aa7e704b77d596167accb2), [`3af3e6b7a`](https://github.com/aws-amplify/amplify-ui/commit/3af3e6b7aca2914f67870b09fd5b2d81847f8e39), [`225bde836`](https://github.com/aws-amplify/amplify-ui/commit/225bde83640e9efba1b4edfce4696c74d6569b95), [`4b3f69917`](https://github.com/aws-amplify/amplify-ui/commit/4b3f6991706b774d45eb80beea2ddd606b21ce2a), [`bad0da7b9`](https://github.com/aws-amplify/amplify-ui/commit/bad0da7b9cc70069f504a37e80849b306b04f7d7), [`b92c34a99`](https://github.com/aws-amplify/amplify-ui/commit/b92c34a992b0f3d118711527360cdceeff503abb)]:
  - @aws-amplify/ui@6.0.15
  - @aws-amplify/ui-react@6.1.10

## 3.0.19

### Patch Changes

- [#5193](https://github.com/aws-amplify/amplify-ui/pull/5193) [`de2402842`](https://github.com/aws-amplify/amplify-ui/commit/de2402842c75e186e2c5515d20cb1873bbabc4a0) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(aws-amplify): point amplify to 6.2.0

- Updated dependencies [[`de2402842`](https://github.com/aws-amplify/amplify-ui/commit/de2402842c75e186e2c5515d20cb1873bbabc4a0), [`9ce5f9d88`](https://github.com/aws-amplify/amplify-ui/commit/9ce5f9d88dce131fe15870bda9545915e72e7e01)]:
  - @aws-amplify/ui-react@6.1.9
  - @aws-amplify/ui@6.0.14

## 3.0.18

### Patch Changes

- Updated dependencies [[`18da6aede`](https://github.com/aws-amplify/amplify-ui/commit/18da6aede31bf7d82939542f1646f06c577bd2c4)]:
  - @aws-amplify/ui-react@6.1.8

## 3.0.17

### Patch Changes

- [#5141](https://github.com/aws-amplify/amplify-ui/pull/5141) [`bd3d4e07f`](https://github.com/aws-amplify/amplify-ui/commit/bd3d4e07f274f91b2f15cefc3e59cbb7cc6f9978) Thanks [@hbuchel](https://github.com/hbuchel)! - fix: removes 500 status code sent upon websocket connection timeout and adds CONNECTION_TIMEOUT event.

  A websocket connection timeout will now return the error state `CONNECTION_TIMEOUT` with message `Websocket connection timeout`. This also updates the `displayText` to include `connectionTimeoutHeaderText` and `connectionTimeoutMessageText` for displaying the error in the UI.

- [#5125](https://github.com/aws-amplify/amplify-ui/pull/5125) [`a26e9eb86`](https://github.com/aws-amplify/amplify-ui/commit/a26e9eb86b5e78cad0aaf6ee5230f46900b0a016) Thanks [@esauerbo](https://github.com/esauerbo)! - fix(Liveness): Update camera module background on verifying step to match theme

- [#5120](https://github.com/aws-amplify/amplify-ui/pull/5120) [`842c00ad4`](https://github.com/aws-amplify/amplify-ui/commit/842c00ad42701659228aea2fc526e34125a7e3d0) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(deps): update peerDep versions in public packages, point to 6.0.26 for examples and docs

- Updated dependencies [[`a26e9eb86`](https://github.com/aws-amplify/amplify-ui/commit/a26e9eb86b5e78cad0aaf6ee5230f46900b0a016), [`842c00ad4`](https://github.com/aws-amplify/amplify-ui/commit/842c00ad42701659228aea2fc526e34125a7e3d0)]:
  - @aws-amplify/ui@6.0.13
  - @aws-amplify/ui-react@6.1.7

## 3.0.16

### Patch Changes

- [#5105](https://github.com/aws-amplify/amplify-ui/pull/5105) [`3a3805f6c`](https://github.com/aws-amplify/amplify-ui/commit/3a3805f6cc22eea34d69d40919ab177eb05add49) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(Liveness): update face match algorithm. Removes `TOO_CLOSE` face match state, so "Move back" text can only appear _before_ recording. Once recording, user will not be prompted to move back.

- [#5105](https://github.com/aws-amplify/amplify-ui/pull/5105) [`3a3805f6c`](https://github.com/aws-amplify/amplify-ui/commit/3a3805f6cc22eea34d69d40919ab177eb05add49) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(liveness): Add a one second pause between face match and flashing lights, giving time to read "Hold still" text.

- [#5105](https://github.com/aws-amplify/amplify-ui/pull/5105) [`3a3805f6c`](https://github.com/aws-amplify/amplify-ui/commit/3a3805f6cc22eea34d69d40919ab177eb05add49) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(liveness): remove one second oval match criteria. "Hold still" text will still appear after face match, but we no longer wait for the user to hold still before flashing colors; this happens immediately after a match.

## 3.0.15

### Patch Changes

- [#5081](https://github.com/aws-amplify/amplify-ui/pull/5081) [`4fd4de82d`](https://github.com/aws-amplify/amplify-ui/commit/4fd4de82d38041120f8c8997a89231aabeaf96b3) Thanks [@calebpollman](https://github.com/calebpollman)! - fix(liveness): add custom signer to client (#5063)

## 3.0.14

### Patch Changes

- [#5065](https://github.com/aws-amplify/amplify-ui/pull/5065) [`c186b44aa`](https://github.com/aws-amplify/amplify-ui/commit/c186b44aa4e118e5cec63198dba8c8af25c26cce) Thanks [@kuhe](https://github.com/kuhe)! - fix type of empty VideoChunk

- Updated dependencies [[`3cc2f8fc1`](https://github.com/aws-amplify/amplify-ui/commit/3cc2f8fc121e818d68c7d10abc863eebd5620902), [`f64ea459e`](https://github.com/aws-amplify/amplify-ui/commit/f64ea459e5008ebb764697177958ee8307ce7542)]:
  - @aws-amplify/ui@6.0.12
  - @aws-amplify/ui-react@6.1.6

## 3.0.13

### Patch Changes

- Updated dependencies [[`1d9c5c862`](https://github.com/aws-amplify/amplify-ui/commit/1d9c5c8629fd94b4e1b5fa045afe0dd1ccc1b21d), [`4eae32e91`](https://github.com/aws-amplify/amplify-ui/commit/4eae32e91ecc64b24a0092c4aee234b87420ce07), [`32702d9c9`](https://github.com/aws-amplify/amplify-ui/commit/32702d9c976e81b23b4e8f1c7e935b48288e058d)]:
  - @aws-amplify/ui@6.0.11
  - @aws-amplify/ui-react@6.1.5

## 3.0.12

### Patch Changes

- Updated dependencies [[`80ad8cda6`](https://github.com/aws-amplify/amplify-ui/commit/80ad8cda66800f88150054fa51a7bbcdd0730566)]:
  - @aws-amplify/ui@6.0.10
  - @aws-amplify/ui-react@6.1.4

## 3.0.11

### Patch Changes

- Updated dependencies [[`d66aa68df`](https://github.com/aws-amplify/amplify-ui/commit/d66aa68df8e3e191015fba6f5f03d5a1ce385a97), [`7eeb0ae7c`](https://github.com/aws-amplify/amplify-ui/commit/7eeb0ae7c0ee651a0a2ec0e6e945732219dbacf2)]:
  - @aws-amplify/ui-react@6.1.3
  - @aws-amplify/ui@6.0.9

## 3.0.10

### Patch Changes

- Updated dependencies [[`0f767c7fa`](https://github.com/aws-amplify/amplify-ui/commit/0f767c7fa9d106e8be34aa53edd9f5afe064ac6a), [`9dc52eb1b`](https://github.com/aws-amplify/amplify-ui/commit/9dc52eb1b2f4ad8c1f2956c7ad8a5073cf203172), [`d61690d01`](https://github.com/aws-amplify/amplify-ui/commit/d61690d0170eba69b23a785832e107db05a038ca), [`6721c15f8`](https://github.com/aws-amplify/amplify-ui/commit/6721c15f88e9a465a12a3b79557859c8390ae944)]:
  - @aws-amplify/ui-react@6.1.2
  - @aws-amplify/ui@6.0.8

## 3.0.9

### Patch Changes

- [#4887](https://github.com/aws-amplify/amplify-ui/pull/4887) [`832677acd`](https://github.com/aws-amplify/amplify-ui/commit/832677acdbb7cdd6cf7a1ab202504795e718fd45) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): fix styling when no face on screen by not showing oval canvas and ensuring full screen camera

- [#4894](https://github.com/aws-amplify/amplify-ui/pull/4894) [`7b0666036`](https://github.com/aws-amplify/amplify-ui/commit/7b0666036863f47417959aeaa054a84a35cdbea9) Thanks [@calebpollman](https://github.com/calebpollman)! - chore(liveness): type Liveness DisplayText with DisplayTextTemplate

- [#4884](https://github.com/aws-amplify/amplify-ui/pull/4884) [`8c613ef20`](https://github.com/aws-amplify/amplify-ui/commit/8c613ef20472a390c2b6a89ec227769514ab566b) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: updated a11y texts for oval fitting, updated error text to mention camera's center

- [#4888](https://github.com/aws-amplify/amplify-ui/pull/4888) [`da41cca8c`](https://github.com/aws-amplify/amplify-ui/commit/da41cca8c62fb2c77c1f251ebc5071b947416959) Thanks [@esauerbo](https://github.com/esauerbo)! - chore(liveness): adding a11y error label to alert icon in timeout message

- [#4900](https://github.com/aws-amplify/amplify-ui/pull/4900) [`430dae7ca`](https://github.com/aws-amplify/amplify-ui/commit/430dae7ca32494da5c5f577762c842f8a4e09020) Thanks [@thaddmt](https://github.com/thaddmt)! - fix: reduce re-renders on hint component

- Updated dependencies [[`ad070697b`](https://github.com/aws-amplify/amplify-ui/commit/ad070697ba81871e26905d08f049b3486a0ce6f9), [`067e2b1cf`](https://github.com/aws-amplify/amplify-ui/commit/067e2b1cf435db2acb1c25ca3e50a65b53478530), [`7b0666036`](https://github.com/aws-amplify/amplify-ui/commit/7b0666036863f47417959aeaa054a84a35cdbea9), [`da41cca8c`](https://github.com/aws-amplify/amplify-ui/commit/da41cca8c62fb2c77c1f251ebc5071b947416959)]:
  - @aws-amplify/ui@6.0.7
  - @aws-amplify/ui-react@6.1.1

## 3.0.8

### Patch Changes

- [#4877](https://github.com/aws-amplify/amplify-ui/pull/4877) [`94d05cbff`](https://github.com/aws-amplify/amplify-ui/commit/94d05cbffe407f0880a68b819b3c7d75016ff65a) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: update toasts to be assertive

- Updated dependencies [[`8d41213bc`](https://github.com/aws-amplify/amplify-ui/commit/8d41213bc96f3f37342c09756cf16a07ea4e2090)]:
  - @aws-amplify/ui-react@6.1.0

## 3.0.7

### Patch Changes

- Updated dependencies [[`4f643b05b`](https://github.com/aws-amplify/amplify-ui/commit/4f643b05b010901226bf200f8d0b06601d0ecab5), [`190bf28d1`](https://github.com/aws-amplify/amplify-ui/commit/190bf28d1b570329f415d2d4c03e608a3b30412b)]:
  - @aws-amplify/ui@6.0.6
  - @aws-amplify/ui-react@6.0.7

## 3.0.6

### Patch Changes

- [#4822](https://github.com/aws-amplify/amplify-ui/pull/4822) [`4a5dcb0af`](https://github.com/aws-amplify/amplify-ui/commit/4a5dcb0af14aa71568d3890acf232d03a132442c) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: add explicit aria tags to hints

- [#4803](https://github.com/aws-amplify/amplify-ui/pull/4803) [`a1b4c5464`](https://github.com/aws-amplify/amplify-ui/commit/a1b4c54648bdaf2909beec25472cc0be76eda4bf) Thanks [@esauerbo](https://github.com/esauerbo)! - fix(liveness): add a11y tags to `FaceLivenessErrorModal`

- [#4811](https://github.com/aws-amplify/amplify-ui/pull/4811) [`38bae5ee5`](https://github.com/aws-amplify/amplify-ui/commit/38bae5ee522bf572cc065953b2a94710e6913cc2) Thanks [@esauerbo](https://github.com/esauerbo)! - fix(liveness): adding aria attributes for photosensitivity warning

  Use a button for photosensitivity warning toggle instead of div to it make keyboard navigable.
  Add aria roles to make the warning accessible for screen readers.

- Updated dependencies [[`38bae5ee5`](https://github.com/aws-amplify/amplify-ui/commit/38bae5ee522bf572cc065953b2a94710e6913cc2)]:
  - @aws-amplify/ui-react@6.0.6
  - @aws-amplify/ui@6.0.5

## 3.0.5

### Patch Changes

- [#4802](https://github.com/aws-amplify/amplify-ui/pull/4802) [`c526cf53b`](https://github.com/aws-amplify/amplify-ui/commit/c526cf53bc07bb85c0789aa5edfdfcb4485fa5f5) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): add a11y tags to match indicator bar

- Updated dependencies [[`c526cf53b`](https://github.com/aws-amplify/amplify-ui/commit/c526cf53bc07bb85c0789aa5edfdfcb4485fa5f5), [`cc2740b9a`](https://github.com/aws-amplify/amplify-ui/commit/cc2740b9a033e587715a37c379166388b267ff4e)]:
  - @aws-amplify/ui-react@6.0.5
  - @aws-amplify/ui@6.0.4

## 3.0.4

### Patch Changes

- [#4770](https://github.com/aws-amplify/amplify-ui/pull/4770) [`91ffe6329`](https://github.com/aws-amplify/amplify-ui/commit/91ffe6329a7106190c1e0bd1dd139a09b7f88a8f) Thanks [@thaddmt](https://github.com/thaddmt)! - fix: liveness fix customizing photosensitivity warning

- [#4809](https://github.com/aws-amplify/amplify-ui/pull/4809) [`04dc191a6`](https://github.com/aws-amplify/amplify-ui/commit/04dc191a692cf05b88d9f755744261806bb89e81) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: add i18n for a11y video text

- [#4808](https://github.com/aws-amplify/amplify-ui/pull/4808) [`6860190b3`](https://github.com/aws-amplify/amplify-ui/commit/6860190b3e1adff4df65df38bf5c716b31e7a379) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: added aria label for video element on liveness

- [#4792](https://github.com/aws-amplify/amplify-ui/pull/4792) [`fe68b66c9`](https://github.com/aws-amplify/amplify-ui/commit/fe68b66c932d64cbd338daed408ef76b39d49f45) Thanks [@ahnucl](https://github.com/ahnucl)! - fix(liveness): pass displayText to LivenessCameraModule

- Updated dependencies [[`ed55a6a36`](https://github.com/aws-amplify/amplify-ui/commit/ed55a6a36b9250db50e3edaf31b53ce4fc35edfe), [`272a05edc`](https://github.com/aws-amplify/amplify-ui/commit/272a05edcafa8f9e0e53ed1eb66f566f308d09b3)]:
  - @aws-amplify/ui@6.0.3
  - @aws-amplify/ui-react@6.0.4

## 3.0.3

### Patch Changes

- [#4780](https://github.com/aws-amplify/amplify-ui/pull/4780) [`33256ee32`](https://github.com/aws-amplify/amplify-ui/commit/33256ee32ff801ff302332a4bb8aa95dad0ac6db) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): update hold still text to show when matched

## 3.0.2

### Patch Changes

- Updated dependencies [[`4ff26e27e`](https://github.com/aws-amplify/amplify-ui/commit/4ff26e27e4bc8909cc2b86c738eca5085b2a42d1), [`bb141a719`](https://github.com/aws-amplify/amplify-ui/commit/bb141a719fd9bc2d7680e539f2ff047deb88ee7e)]:
  - @aws-amplify/ui-react@6.0.3
  - @aws-amplify/ui@6.0.2

## 3.0.1

### Patch Changes

- Updated dependencies [[`9dd0e58e5`](https://github.com/aws-amplify/amplify-ui/commit/9dd0e58e5167d307c2154b3280de3c0e52f607e1)]:
  - @aws-amplify/ui@6.0.1
  - @aws-amplify/ui-react@6.0.2

## 3.0.0

### Major Changes

- [#4728](https://github.com/aws-amplify/amplify-ui/pull/4728) [`872e27db5`](https://github.com/aws-amplify/amplify-ui/commit/872e27db598e36c017028fc0af1e5f34e7adffb4) Thanks [@thaddmt](https://github.com/thaddmt)! - breaking(liveness): update liveness UX

  Replace start screen with instructions with a new hair check start screen that lets end users interface with the camera. Also added camera selection and upgraded the blazeface model.

  Updated `disableInstructionScreen` to `disableStartScreen`

### Patch Changes

- [#4737](https://github.com/aws-amplify/amplify-ui/pull/4737) [`f5338f6c2`](https://github.com/aws-amplify/amplify-ui/commit/f5338f6c23c5228b1a44f9fb26e81fb805704949) Thanks [@reesscot](https://github.com/reesscot)! - chore(liveness): upgrade blazeface model

## 2.0.12

### Patch Changes

- Updated dependencies [[`2ab62defe`](https://github.com/aws-amplify/amplify-ui/commit/2ab62defe14da3dce3bc960aeae47b2342e36da1)]:
  - @aws-amplify/ui-react@6.0.1

## 2.0.11

### Patch Changes

- Updated dependencies [[`1dbe3f46c`](https://github.com/aws-amplify/amplify-ui/commit/1dbe3f46c2423c407aa2e499f383745b45b2e640)]:
  - @aws-amplify/ui-react@5.3.2

## 2.0.10

### Patch Changes

- [#4499](https://github.com/aws-amplify/amplify-ui/pull/4499) [`cdf6154ca`](https://github.com/aws-amplify/amplify-ui/commit/cdf6154ca6d377cdc38cffd981120a794d19e7ea) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): remove distance check while connecting

## 2.0.9

### Patch Changes

- [#4481](https://github.com/aws-amplify/amplify-ui/pull/4481) [`c88ee2640`](https://github.com/aws-amplify/amplify-ui/commit/c88ee2640206ff1fc04609048e82b22b21147623) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): remove env variable endpoint override, replace with prop

## 2.0.8

### Patch Changes

- [#4441](https://github.com/aws-amplify/amplify-ui/pull/4441) [`717b00955`](https://github.com/aws-amplify/amplify-ui/commit/717b0095573eb0fc44ef47441eb27e1c3122f6f9) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): remove predictions super class

- [#4446](https://github.com/aws-amplify/amplify-ui/pull/4446) [`ac3cfa8aa`](https://github.com/aws-amplify/amplify-ui/commit/ac3cfa8aaa430df2b73e51a6b6f0916f1f6f6382) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): add missing liveness dependencies

- [#4450](https://github.com/aws-amplify/amplify-ui/pull/4450) [`8ca045036`](https://github.com/aws-amplify/amplify-ui/commit/8ca0450363a194016fe7d1e5c4fc8359e2f4dba2) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): export error types

- Updated dependencies [[`d570694c7`](https://github.com/aws-amplify/amplify-ui/commit/d570694c7e0d9d112449d3aade2d567773555926), [`6a5a4d79c`](https://github.com/aws-amplify/amplify-ui/commit/6a5a4d79ce60124fba2dc00d86b9e1a9b5f21c39), [`c393b74af`](https://github.com/aws-amplify/amplify-ui/commit/c393b74af6574593b2e7a5c9f00d27b052966a12), [`7e11a3b7e`](https://github.com/aws-amplify/amplify-ui/commit/7e11a3b7e4761a39a973ecd9a632a619660e18dd)]:
  - @aws-amplify/ui-react@5.3.1
  - @aws-amplify/ui@5.8.1

## 2.0.7

### Patch Changes

- [#4405](https://github.com/aws-amplify/amplify-ui/pull/4405) [`e274c3eac`](https://github.com/aws-amplify/amplify-ui/commit/e274c3eac4bc627407ddb700e6643e268c9c3bb3) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): get oval fit timeout from server

- [#4371](https://github.com/aws-amplify/amplify-ui/pull/4371) [`41a7b4288`](https://github.com/aws-amplify/amplify-ui/commit/41a7b4288930f9574d037c0543167b405d62d016) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): Custom websocket handler

## 2.0.6

### Patch Changes

- [#4392](https://github.com/aws-amplify/amplify-ui/pull/4392) [`60f21e0ab`](https://github.com/aws-amplify/amplify-ui/commit/60f21e0ab7761467268cd46ac8ee1e9752df33af) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): update start screen text to remove 7 seconds

- Updated dependencies [[`276968530`](https://github.com/aws-amplify/amplify-ui/commit/276968530ba1049cfa4a9fd1efe8bd870b3e4b18), [`265f0b482`](https://github.com/aws-amplify/amplify-ui/commit/265f0b48249c89b004a40a1a06abc0c3551f45f7), [`ec495a6f6`](https://github.com/aws-amplify/amplify-ui/commit/ec495a6f638c53970edd8706a0eeb5f95d142689), [`e1fc61119`](https://github.com/aws-amplify/amplify-ui/commit/e1fc61119224a92a4648d1d1673177647b1a8e53), [`5b6c9bfe4`](https://github.com/aws-amplify/amplify-ui/commit/5b6c9bfe4ef1c0727270bffacb5f9e8045a8325d), [`14e402b6e`](https://github.com/aws-amplify/amplify-ui/commit/14e402b6eedab6bdef5cec21b0b084f230b0ce26), [`9471ea53a`](https://github.com/aws-amplify/amplify-ui/commit/9471ea53a2414879d197adb5f52c8dcb3e0df946), [`2407ac294`](https://github.com/aws-amplify/amplify-ui/commit/2407ac294270214bd20c414349d2423ab14b8066), [`64fba0fd2`](https://github.com/aws-amplify/amplify-ui/commit/64fba0fd2ec4a0c5061b461f527c8a45235eee13)]:
  - @aws-amplify/ui-react@5.3.0
  - @aws-amplify/ui@5.8.0

## 2.0.5

### Patch Changes

- Updated dependencies [[`5cc76794a`](https://github.com/aws-amplify/amplify-ui/commit/5cc76794a71584e26b1ec699c1dc1713d8a986c9), [`f8c5b77e4`](https://github.com/aws-amplify/amplify-ui/commit/f8c5b77e46f2b304e33776b28ed5a18141f9b364), [`00f2344e5`](https://github.com/aws-amplify/amplify-ui/commit/00f2344e593b47d6a7413869220606f32e5eaf1a)]:
  - @aws-amplify/ui@5.7.2
  - @aws-amplify/ui-react@5.2.0

## 2.0.4

### Patch Changes

- Updated dependencies [[`00c7abc25`](https://github.com/aws-amplify/amplify-ui/commit/00c7abc25b263bb42b67d8980b31212d0a206d1c), [`54d884dd0`](https://github.com/aws-amplify/amplify-ui/commit/54d884dd0ae7f16cc1f5b71ae767e0ccf477c4b5), [`5040faf51`](https://github.com/aws-amplify/amplify-ui/commit/5040faf51ce2dc87882d452e6f90ad4ab0bd6967)]:
  - @aws-amplify/ui-react@5.1.1
  - @aws-amplify/ui@5.7.1

## 2.0.3

### Patch Changes

- [#4314](https://github.com/aws-amplify/amplify-ui/pull/4314) [`3d5c98ba2`](https://github.com/aws-amplify/amplify-ui/commit/3d5c98ba2f5e3eb38f1ff3ca5909ec2c333ac21d) Thanks [@thaddmt](https://github.com/thaddmt)! - fix: ensure that media track constraints is not undefined

- [#4321](https://github.com/aws-amplify/amplify-ui/pull/4321) [`d0d9ac2de`](https://github.com/aws-amplify/amplify-ui/commit/d0d9ac2de9714c5e3d020bdac486291c50761441) Thanks [@thaddmt](https://github.com/thaddmt)! - chore: set amplify dependencies to be ^ instead of >=

- Updated dependencies [[`d0d9ac2de`](https://github.com/aws-amplify/amplify-ui/commit/d0d9ac2de9714c5e3d020bdac486291c50761441), [`30624bd4f`](https://github.com/aws-amplify/amplify-ui/commit/30624bd4f165ed07a1cc94071a2d5550510b07b7)]:
  - @aws-amplify/ui-react@5.1.0
  - @aws-amplify/ui@5.7.0

## 2.0.2

### Patch Changes

- Updated dependencies [[`e7e75874d`](https://github.com/aws-amplify/amplify-ui/commit/e7e75874dea238046c94e4fdd965029620171254), [`0417bd41c`](https://github.com/aws-amplify/amplify-ui/commit/0417bd41c065673eb70dd916c9008d88671445c9)]:
  - @aws-amplify/ui-react@5.0.7
  - @aws-amplify/ui@5.6.9

## 2.0.1

### Patch Changes

- Updated dependencies [[`6b71ec46c`](https://github.com/aws-amplify/amplify-ui/commit/6b71ec46ccbf63c4605c9a57d3ecff098a42938a)]:
  - @aws-amplify/ui-react@5.0.6
  - @aws-amplify/ui@5.6.8

## 2.0.0

### Major Changes

- [#4134](https://github.com/aws-amplify/amplify-ui/pull/4134) [`d09da6935`](https://github.com/aws-amplify/amplify-ui/commit/d09da69352f3330300f0b101949395c0e39db142) Thanks [@thaddmt](https://github.com/thaddmt)! - breaking(liveness): update onError callback to use LivenessError type instead of Error

- [#4106](https://github.com/aws-amplify/amplify-ui/pull/4106) [`d165ddfb2`](https://github.com/aws-amplify/amplify-ui/commit/d165ddfb20cbbae921db5774ef12735796722452) Thanks [@thaddmt](https://github.com/thaddmt)! - **Breaking**: Update liveness component default cdn to use rekognition cdn. Note: customers with CSP policies will need to update their policy to allow the new default cdn url at - https://cdn.liveness.rekognition.amazonaws.com

### Minor Changes

- [#4260](https://github.com/aws-amplify/amplify-ui/pull/4260) [`e4bf31234`](https://github.com/aws-amplify/amplify-ui/commit/e4bf3123409ab813d118e87c95777cd5bcaff313) Thanks [@thaddmt](https://github.com/thaddmt)! - feat(liveness): Liveness cred provider

### Patch Changes

- [#4238](https://github.com/aws-amplify/amplify-ui/pull/4238) [`78fab28c6`](https://github.com/aws-amplify/amplify-ui/commit/78fab28c6d83dc5d286df4adeaf4ea349963d762) Thanks [@thaddmt](https://github.com/thaddmt)! - feat(liveness): remove 3 second countdown from liveness check

- [#4194](https://github.com/aws-amplify/amplify-ui/pull/4194) [`13098b36a`](https://github.com/aws-amplify/amplify-ui/commit/13098b36a75452d839955d141bd25f57538b1a22) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): move inline css to classes

- Updated dependencies [[`78fdfd6c8`](https://github.com/aws-amplify/amplify-ui/commit/78fdfd6c8268c56204f905402162ad8cb40a0c8e), [`d3ee05415`](https://github.com/aws-amplify/amplify-ui/commit/d3ee054159e1de81861bcd9273be9b1c87924cf4), [`165a8abbd`](https://github.com/aws-amplify/amplify-ui/commit/165a8abbda8aa3e95fb9466fc60f8694c646d5bc), [`13098b36a`](https://github.com/aws-amplify/amplify-ui/commit/13098b36a75452d839955d141bd25f57538b1a22), [`f0b32d275`](https://github.com/aws-amplify/amplify-ui/commit/f0b32d27509cbc00013e96f6cfc735695b7784c8), [`c3a418d8d`](https://github.com/aws-amplify/amplify-ui/commit/c3a418d8d8bd057c27de59379033c2c538762141), [`37e490d39`](https://github.com/aws-amplify/amplify-ui/commit/37e490d3997a1dc55e2998c277790945921e6dc3), [`aea82ff1b`](https://github.com/aws-amplify/amplify-ui/commit/aea82ff1bb6e066ed8b70433f4d72cd34bf0ccae)]:
  - @aws-amplify/ui@5.6.7
  - @aws-amplify/ui-react@5.0.5

## 1.0.6

### Patch Changes

- [#4122](https://github.com/aws-amplify/amplify-ui/pull/4122) [`0dc976595`](https://github.com/aws-amplify/amplify-ui/commit/0dc9765955b8406f8f062ad65400261a8b34bc3a) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): improve face match percentage performance

- [#4174](https://github.com/aws-amplify/amplify-ui/pull/4174) [`bc5533c14`](https://github.com/aws-amplify/amplify-ui/commit/bc5533c145da3a048533813ad893a1b0d96ea341) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): liveness package name in user agent

- [#4150](https://github.com/aws-amplify/amplify-ui/pull/4150) [`699345400`](https://github.com/aws-amplify/amplify-ui/commit/699345400dafb1e2fa6b341934c6ce3fe553b1f8) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): remove websocket error showing up after connection closes

- [#4177](https://github.com/aws-amplify/amplify-ui/pull/4177) [`19d4114ce`](https://github.com/aws-amplify/amplify-ui/commit/19d4114ce2706b8dbba6df6c4f07f800f1a04c39) Thanks [@wlee221](https://github.com/wlee221)! - Bump `@aws-sdk/client-rekognitionstreaming` to 3.360.0

- Updated dependencies [[`572730f7b`](https://github.com/aws-amplify/amplify-ui/commit/572730f7b16b87a6b2ab0c40116a4c8c5acdbd36)]:
  - @aws-amplify/ui-react@5.0.4

## 1.0.5

### Patch Changes

- Updated dependencies [[`b0e16e78c`](https://github.com/aws-amplify/amplify-ui/commit/b0e16e78c6a41945aa79f3e14fa3f9e6cb0e5e76), [`d930e2ed1`](https://github.com/aws-amplify/amplify-ui/commit/d930e2ed17f3e638e2b62699ba2dd164b32f8118)]:
  - @aws-amplify/ui-react@5.0.3
  - @aws-amplify/ui@5.6.6

## 1.0.4

### Patch Changes

- [#4095](https://github.com/aws-amplify/amplify-ui/pull/4095) [`2bda547aa`](https://github.com/aws-amplify/amplify-ui/commit/2bda547aaffe9db7ffe460bf4028040a4b0a9566) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): add liveness version user agent to rekognition streaming api call

- Updated dependencies [[`3cecd0765`](https://github.com/aws-amplify/amplify-ui/commit/3cecd0765b46c77c49af24fae7cfb9054ebe2cdb)]:
  - @aws-amplify/ui@5.6.5
  - @aws-amplify/ui-react@5.0.2

## 1.0.3

### Patch Changes

- [#4103](https://github.com/aws-amplify/amplify-ui/pull/4103) [`6dee2da1f`](https://github.com/aws-amplify/amplify-ui/commit/6dee2da1fe711af1af3d21ea9eb64a2b4e2b3668) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): update progress bar to remove pin

- Updated dependencies [[`be856b057`](https://github.com/aws-amplify/amplify-ui/commit/be856b057750f9d2706c2a1e43c6ff1669e50a7b)]:
  - @aws-amplify/ui-react@5.0.1

## 1.0.2

### Patch Changes

- [#4070](https://github.com/aws-amplify/amplify-ui/pull/4070) [`88d153a88`](https://github.com/aws-amplify/amplify-ui/commit/88d153a884da968daf90a622e9c7afecdc817e79) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): add tslib@2.4.1 to react-liveness

## 1.0.1

### Patch Changes

- [#4062](https://github.com/aws-amplify/amplify-ui/pull/4062) [`c56cde0ff`](https://github.com/aws-amplify/amplify-ui/commit/c56cde0ff5c144f60dfd2bc46adf0a1c53984f0c) Thanks [@thaddmt](https://github.com/thaddmt)! - chore(liveness): increase ws connection timeout to 10s, default was 2s

- [#4053](https://github.com/aws-amplify/amplify-ui/pull/4053) [`fba989bed`](https://github.com/aws-amplify/amplify-ui/commit/fba989bed2b388d104b86f5eb17a26da6e6d5415) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): upgrade `@aws-sdk/client-rekognitionstreaming` to version patched with `fast-xml-parser` version `4.2.4`

- [#4026](https://github.com/aws-amplify/amplify-ui/pull/4026) [`6981696bb`](https://github.com/aws-amplify/amplify-ui/commit/6981696bb3c01494519b0ba6d230225ae20dc707) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): fix flickering progress bar bug

- [#4034](https://github.com/aws-amplify/amplify-ui/pull/4034) [`34efa0196`](https://github.com/aws-amplify/amplify-ui/commit/34efa0196dbb09e3c9aac54fec5910e1dfc4be49) Thanks [@thaddmt](https://github.com/thaddmt)! - fix(liveness): catch websocket connection errors

- [#4048](https://github.com/aws-amplify/amplify-ui/pull/4048) [`c19278b0b`](https://github.com/aws-amplify/amplify-ui/commit/c19278b0bee7c9b499bd619c8ee0f458cbb5da83) Thanks [@calebpollman](https://github.com/calebpollman)! - **Breaking Changes**:

  - `@aws-amplify/ui-react@5.x` removes the `to` prop on `Link` component and instead have it extended from the underlying rendered third-party `Link` if it contains a `to` prop ([PR](https://github.com/aws-amplify/amplify-ui/pull/4011)).

  - `@aws-amplify/ui-react@5.x` strictly types the `View` component and updates all component types to include the underlying rendered HTML element's attributes ([PR](https://github.com/aws-amplify/amplify-ui/pull/4011)).

- Updated dependencies [[`c19278b0b`](https://github.com/aws-amplify/amplify-ui/commit/c19278b0bee7c9b499bd619c8ee0f458cbb5da83)]:

  - @aws-amplify/ui-react@5.0.0

- Updated dependencies [[`7f59b3c4d`](https://github.com/aws-amplify/amplify-ui/commit/7f59b3c4dd27205a35c1b07ddc0f06a0db9de776), [`ca591a2fc`](https://github.com/aws-amplify/amplify-ui/commit/ca591a2fc319556f705be74bacd141d48f3531bd)]:

  - @aws-amplify/ui-react@4.6.4
  - @aws-amplify/ui@5.6.4

- [#3718](https://github.com/aws-amplify/amplify-ui/pull/3718) [`4ca838978`](https://github.com/aws-amplify/amplify-ui/commit/4ca838978d23a086f80859a7cb57f184ff49e2d4) Thanks [@0618](https://github.com/0618)! - Losslessly compress images

## 1.0.0

### Major Changes

- [#3677](https://github.com/aws-amplify/amplify-ui/pull/3677) [`bc3fd6d95`](https://github.com/aws-amplify/amplify-ui/commit/bc3fd6d951b1ab1b188722f59ce04118d04d16af) Thanks [@thaddmt](https://github.com/thaddmt)! - feat: Add ui-react-liveness and FaceLivenessDetector component

### Patch Changes

- [#3698](https://github.com/aws-amplify/amplify-ui/pull/3698) [`36d9d5922`](https://github.com/aws-amplify/amplify-ui/commit/36d9d592272a42fc920b61b85d56c240af8e9bac) Thanks [@thaddmt](https://github.com/thaddmt)! - Revert "chore(liveness): add legal disclaimer (#3695)"

- Updated dependencies [[`bc3fd6d95`](https://github.com/aws-amplify/amplify-ui/commit/bc3fd6d951b1ab1b188722f59ce04118d04d16af), [`c3918d9ab`](https://github.com/aws-amplify/amplify-ui/commit/c3918d9aba1a9bedf8f1c8d45097f85b8ca9d482), [`747516159`](https://github.com/aws-amplify/amplify-ui/commit/747516159d504b551dab09cbe8f214fa7b4505df)]:
  - @aws-amplify/ui@5.6.0
  - @aws-amplify/ui-react@4.6.0
