---
'@aws-amplify/ui-react': patch
---

fix(react): keep bounds and loading state working in `StepperField` and `Button` when `isDisabled` is explicitly `false`

The disabled checks used `??`, so when `isDisabled={false}` (or `isReadOnly={false}`) was set explicitly, the rest of the expression was not evaluated.

Because of this, `StepperField` kept its increase/decrease buttons enabled even at `max` or `min`, and the value could go out of range. `Button` also stayed enabled even when `isLoading` or `disabled` was set.

The flags are now combined with a logical OR (`||`), the same as before `??` was introduced.
