---
'@aws-amplify/ui-react-core': patch
'@aws-amplify/ui-react-storage': patch
---

fix(storage): handle storage APIs that throw when `Amplify.configure()` was not called

From `aws-amplify` 6.22.0, storage APIs throw `NoAmplifyContextError` synchronously when called without a context before `Amplify.configure()`.

- Storage Browser now passes a context to `list`, `getUrl`, `getProperties`, `uploadData`, `copy` and `remove`: the global one when Amplify is configured, otherwise an empty one. Managed-auth and customer-managed setups keep working without `Amplify.configure()`.
- `useGetUrl` in `@aws-amplify/ui-react-core` turns a synchronous throw from `getUrl` into a rejection, so `StorageImage` calls `onGetUrlError` and shows `fallbackSrc` again.
