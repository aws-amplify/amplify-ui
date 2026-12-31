---
'@aws-amplify/ui-react': patch
---

Fix React warnings when `TableCell` renders a `td` or `th` with `rowspan` or `colspan`. Both props now accept numbers and numeric strings in TypeScript.
