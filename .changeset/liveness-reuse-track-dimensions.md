---
'@aws-amplify/ui-react-liveness': patch
---

fix(liveness): reuse the track dimensions read when recording starts for the session end event, so a completed check no longer fails with `Invalid Track Dimensions` when the browser omits them after recording stops
