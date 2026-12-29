# LifeExpEngine

**Planetary Holodeck • Jack + A Bot + Pearo**

Unified system combining:
- JACK (protagonist / avatar)
- A Bot / Her (director / corrector / upgrade gate)
- Pearo (story guide / hologramette)
- Earth Viewer (planetary observation)
- Thought ID Framework
- Package Upgrade System

## Architecture (Phase 0)

```
LifeExpEngine/
├── shared/               # Single source of truth
│   ├── state.js          # Shared state + persistence
│   └── bus.js            # Simple event bus
├── presence/             # Who is here
│   ├── jack.js
│   ├── abot/Her.js
│   ├── pearo.js
│   └── index.js
├── world/                # Where we are (Earth, zones, rooms)
├── mind/                 # Goals, packages, thoughts, coordinator
├── station/              # Framer entry + public door
├── assets/
├── deploy/
└── main.html             # Unified shell (Phase 0)
```

## Characters

| Character | Role                  | Core Rule                      |
|-----------|-----------------------|--------------------------------|
| Jack      | Protagonist / Actor   | Survive + be happy + defend    |
| A Bot     | Director / Gate       | Correct 100% or hold           |
| Pearo     | Story Guide           | Follow the light / story path  |

## Phase 0 Goals (Completed in this scaffold)

- [x] Folder structure
- [x] Shared state + save/load
- [x] Event bus
- [x] Ported Jack + A Bot onto shared state
- [x] Basic Pearo stub
- [x] Minimal unified main.html

## How to run Phase 0

Just open `main.html` in a browser (or serve the folder).

No build step required yet.

## Next Phases

- Phase 1: Bring Earth Viewer in as main canvas + overlays
- Phase 2: Connect Goalspace, Upgrades, Thought ID
- Phase 3: First Pearo mission (Old Cave Zone 03)
- Phase 4: Backend / Railway persistence
