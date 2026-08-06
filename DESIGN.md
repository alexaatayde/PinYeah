# PinYeah Design System

Extracted from `frontend/src/index.css`, `components.json`, and existing component patterns.

## Spacing Scale

Based on Tailwind's default 4px scale. All margins, paddings, and gaps must land on these steps:

| Token | Tailwind | Pixels | Usage |
|-------|----------|--------|-------|
| xs | `0.5` | 2px | tight icon offsets, badge internal |
| sm | `1` | 4px | inline gaps, small offsets |
| md | `2` | 8px | button internal, chip padding |
| lg | `3` | 12px | compact card padding, table cells |
| xl | `4` | 16px | **default card/container padding**, section gaps |
| 2xl | `6` | 24px | large section spacing, card padding (generous) |
| 3xl | `8` | 32px | page section margins, hero spacing |

**Rule:** No `p-5` (20px), `p-2.5` (10px), `p-1.5` (6px inconsistent usage). Use `p-4` (16px) for cards, `p-3` (12px) for compact, `p-2` (8px) for tight.

## Component Padding Reference

| Component | Padding | Notes |
|-----------|---------|-------|
| Card | `p-6` (24px) | Established by Card component |
| StatTile | `p-4` (16px) | Compact metric tile |
| Section heading | `mb-4` (16px) | Space before content |
| Page section | `mb-8` or `space-y-8` (32px) | Between major sections |
| Table cell | `px-4 py-3` (16px / 12px) | Standard data table |
| Button (default) | `h-8 px-2.5` | 32px height, 10px horizontal |

## Typography Scale

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `text-label-mono` | 12px | 500 | Labels, metadata, mono text |
| `text-body-base` | 14px | 400 | Body text |
| `text-title-sm` | 18px | 600 | Card titles, section headers |
| `text-headline-md` | 24px | 600 | Stat values, prominent headings |
| `text-display-lg` | 30px | 700 | Page titles |

## Color Tokens

**Surfaces:** `background` → `surface` → `surface-container-lowest` → `surface-container-low` → `surface-container` → `surface-container-high` → `surface-container-highest`

**Text:** `on-surface` (primary), `on-surface-variant` (secondary/muted)

**Borders:** `outline-variant` (default), `outline` (hover/active)

**Classes:** A = `#10b981` (emerald), B = `#f59e0b` (amber), C = `#3b82f6` (blue)

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-lg` | 8px | Cards, containers |
| `rounded-xl` | 12px | Large cards, modals |
| `rounded-full` | 9999px | Pills, badges, chips |

## Anti-patterns

- ❌ `p-5` (20px) — falls between 16px and 24px steps
- ❌ `p-2.5` (10px) — not on the 4px grid
- ❌ `p-1.5` for card/chip padding — use `p-2` (8px)
- ❌ `gap-3` alongside `gap-4` — pick one grid-gap and stick to it
- ❌ `h-16` table rows (64px) — oversized, use `h-12` (48px) or natural `py-3`/`py-4`
- ❌ Mixing `mb-6`/`mb-8`/`space-y-8` arbitrarily between sections — prefer `space-y-8` on parent
