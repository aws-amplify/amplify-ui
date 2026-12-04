---
'@aws-amplify/ui-react-core': patch
'@aws-amplify/ui-react-storage': patch
---

fix(react-core): apply actions to the current controlled state in `useControlledReducer`, so a controlled `StorageBrowser` calls `onValueChange` when navigating back to a location after `value` was changed from outside
