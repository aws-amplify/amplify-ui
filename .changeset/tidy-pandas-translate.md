---
'@aws-amplify/ui': minor
'@aws-amplify/ui-react': minor
'@aws-amplify/ui-vue': minor
---

Export each Authenticator language dictionary individually (`deDict`, `enDict`, `jaDict`, and the rest) from `@aws-amplify/ui`, re-exported from `@aws-amplify/ui-react` and `@aws-amplify/ui-vue`. Apps can now load one language, for example `I18n.putVocabularies({ ja: jaDict })`, without bundling every dictionary through `translations`, which is unchanged.
