---
'@aws-amplify/ui-react': patch
---

fix(react): ignore stale `getUrl` results in `useStorageURL`

The cleanup that marks a request as stale was returned from the `.catch()` callback, not from the effect, so it never runs.

Because of this, a request that finishes after `key` changes can overwrite the URL of the newer request.

Each request is now tracked by an id, and only the latest request of a mounted hook updates state.
