---
'@aws-amplify/ui-angular': major
'@aws-amplify/ui': patch
---

`@aws-amplify/ui-angular` now supports Angular 21 and 22. Angular 20 is no
longer supported, and the `@angular/core` and `@angular/common` peer
dependencies move from `>= 20.0.0` to `>= 21.0.0`.

Angular 20 is a hard break, not only a change of supported range. The library
is built in partial compilation mode, and every component declaration now emits
`changeDetection: i0.ChangeDetectionStrategy.Eager`, a member Angular 20's
`ChangeDetectionStrategy` does not have. Angular 20's partial linker rejects it
with `Unsupported change detection strategy`, so an Angular 20 application
fails at build time. Angular 21's linker accepts it, which is what the new
floor rests on.

Templates in the library now use block control flow (`@if` / `@for`) and the
published bundles carry Angular 22 partial-compilation metadata. There is no
API change: no public export, input, output or service signature moves.

`listenToAuthHub` in `@aws-amplify/ui` now declares its return type as
`() => void` rather than inferring Amplify's `StopListenerCallback`, which is
defined as exactly `() => void`, so the emitted declaration no longer
references a path outside `@aws-amplify/core`'s exports map.
