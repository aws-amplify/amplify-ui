---
'@aws-amplify/ui-react': patch
---

fix(autocomplete): let elements in the menu `Header` and `Footer` slots receive clicks

Pressing an element in the `Header` or `Footer` menu slot moved focus away from the input. The menu then closed on blur and was removed before the `click` event fired, so the element's `onClick` never ran. The menu now prevents the default `mousedown` behavior, as options already did, so the input keeps focus and the click reaches the element.

This changes behavior for existing apps:

- Pressing anywhere inside the menu that is not an option no longer closes it. This includes plain content in `Header` and `Footer`, and the `Empty` and `LoadingIndicator` slots, including the default "No options found" text and loader.
- After a click on an element in `Header` or `Footer`, the menu stays open. To close it from the element's handler, blur the input through the `ref` passed to `Autocomplete`, for example `inputRef.current?.blur()`.

Known limit: a text input or `select` placed in a menu slot still cannot be used with the mouse. Pressing it no longer closes the menu, but the control does not take focus, and typed text goes to the Autocomplete input.
