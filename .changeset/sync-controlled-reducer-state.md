---
'@aws-amplify/ui-react-core': patch
'@aws-amplify/ui-react-storage': patch
---

fix(storage-browser): a controlled `StorageBrowser` (`value` and `onValueChange`) now calls `onValueChange` when the user navigates back to a location after the app changed `value` from outside, for example clicking a folder again after resetting `value` to the root. User actions are now applied to the current `value` instead of the last value the user picked.

When `onValueChange` is called does not change: it is called once with the final value for the actions that an interaction dispatches together (for example one call with both the location and the action type cleared when navigating home with an action selected), after the render that the interaction triggers, so after callbacks such as a view's `onExit`. It is still not called on mount or when `value` changes from outside.

`useControlledReducer` in `@aws-amplify/ui-react-core` applies actions dispatched in controlled mode to the current `controlledState`, and calls `onStateChange` once after the next render with the final state.
