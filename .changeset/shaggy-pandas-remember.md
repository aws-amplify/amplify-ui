---
'@aws-amplify/ui-angular': patch
'@aws-amplify/ui': patch
---

Build `@aws-amplify/ui-angular` with Angular 22 instead of Angular 20. Templates
now use block control flow (`@if`/`@for`) and the published bundles carry Angular
22 partial-compilation metadata. The supported range is unchanged: the
`@angular/core` and `@angular/common` peer dependencies stay at `>= 20.0.0`, and
the partial linker in Angular 20 and 21 still accepts the emitted declarations.

`listenToAuthHub` in `@aws-amplify/ui` now declares its return type as
`() => void` rather than inferring Amplify's structurally identical
`StopListenerCallback`, so the emitted declaration no longer references a path
outside `@aws-amplify/core`'s exports map.
