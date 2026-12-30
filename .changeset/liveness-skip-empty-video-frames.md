---
'@aws-amplify/ui-react-liveness': patch
---

fix(liveness): skip face detection and illumination estimation while the video element has no frame, instead of failing with an `IndexSizeError`
