# Rules for LLMs
- Do not deploy or touch production.
- Do not push commits.
- Have the user do these operations.

# File structure (feature-oriented)

All app code lives in `app/src/`. Organize by **feature**, not by file type.

```
app/src/
├── main.tsx, App.tsx, App.css, index.css   # entry point + root shell only
├── types.ts                                # domain types shared app-wide
├── features/<feature>/                     # one folder per feature
│   ├── components/                         # React components for the feature
│   └── *.ts                                # feature logic: stores, utils, converters
├── shared/                                 # used by 2+ features, feature-agnostic
│   ├── components/  context/  lib/
└── __tests__/                              # all tests
```

## Features
- `auth/` – `authz`, `userRolesStore`, AuthGate, LogoutButton
- `admin/` – UserManagement
- `lineup/` – lineupUtils, djAvailability, stageColors, scorePeekUtils, declinedContext, peekTooltipPosition, grids/panels
- `submissions/` – csvColumns, scoreCalculation, loadSubmissions, submissionConverters, list/detail/import
- `projects/` – projectStore, migrateMultiEvent, create/list
- `results/`, `navigation/`

## Shared
- `shared/lib/firebase.ts` – Firebase init
- `shared/context/` – AppPreferencesContext, ProjectContext
- `shared/components/` – SplitPane, SequentialSlotCell, AppPreferencesControls

## Rules
1. New code goes in the feature that owns it. Do not add loose files to `src/` root (only entry/root files and `types.ts`).
2. Only move code to `shared/` when a second feature needs it.
3. Features may import from `shared/` and `types.ts`; avoid importing a feature's internals from many other features.
4. Tests go in `src/__tests__/`; if you move a module, update `vi.mock` paths too.
5. Use `git mv` when relocating files and fix relative imports (the `.ts`/`.tsx` extensions are kept as-is).
6. Verify with `npx tsc -b` and `npx vitest run` from `app/`.
