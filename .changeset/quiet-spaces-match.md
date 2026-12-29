---
'@aws-amplify/ui': patch
---

fix(authenticator): do not trim `confirm_password` on submit, so matching passwords that start or end with a space are no longer reported as "Your passwords must match"
