---
status: draft
phase: 04
name: Sync Detail + API Integration
design_system: manual
tool: none
---

# UI-SPEC: Phase 04 - Sync Detail + API Integration

## Design Strategy
Phase 04 transitions the app from a simple list to a functional data operations tool. The design must convey **precision** and **safety**—operators are modifying production data, so the UI should be calm, authoritative (weight 300), and deeply elevated (multi-layer shadows).

- **Stripe-Inspired:** High density for data, generous whitespace for chrome.
- **Authority through Lightness:** Use Inter weight 300 for all primary headings (D-01).
- **Safety through Contrast:** Distinct colors for "Keep Local" vs "Accept External" (Ruby vs Success Green).

## Spacing & Layout
| Scale | Value | Use Case |
|-------|-------|----------|
| 1     | 4px   | Micro-spacing (icon to text, tight lists) |
| 2     | 8px   | Small spacing (badge padding, group gaps) |
| 4     | 16px  | Standard spacing (card padding, flex gaps) |
| 5     | 24px  | Layout padding (drawer margins, container gaps) |
| 6     | 32px  | Section spacing |
| 7     | 48px  | Major layout offsets |

### Layout Patterns
- **DetailDrawer:** Fixed 480px width, right-aligned, 24px internal padding.
- **SyncReview:** Max-width 760px, centered, 56px sticky header.
- **Grid:** Use 8px base grid for all component alignments.
- **Loading Pattern (ERR-01):** 3-layer skeleton for DetailDrawer (Title, 2-column stats grid, 5-row history list).
- **Navigation Pattern (SYNC-05):** "← Back to Integrations" ghost button in Drawer header (14px/600, Stripe Purple).

## Typography
| Role | Size | Weight | Line Height | Letter Spacing | Features |
|------|------|--------|-------------|----------------|----------|
| Display/Heading | 32px | 300 | 1.1 | -0.64px | `ss01` |
| Sub-heading | 22px | 300 | 1.1 | -0.22px | `ss01` |
| Section Head | 16px | 600 | 1.2 | -0.02em | `ss01` |
| Body/Label | 14px | 300-600 | 1.5 | normal | `ss01` |

**Rule:** Always enable `"ss01"` globally. Use `tnum` for numeric versioning and timestamps. Only weights 300 and 600 are permitted.

## Colors
| Role | Hex | Alpha | Use Case |
|------|-----|-------|----------|
| Dominant Surface | `#ffffff` | 100% | Backgrounds, Cards, Header |
| Primary Heading | `#061b31` | 100% | Headings, Strong Labels |
| Interactive | `#533afd` | 100% | CTAs, Links, Active Borders |
| Body Text | `#64748d` | 100% | Descriptions, Metadata |
| Success Accent | `#16a34a` | 100% | "Synced", "Accept External" |
| Destructive | `#dc2626` | 100% | "Error", "Keep Local" |

**Split (60/30/10):**
- 60% White (Surfaces)
- 30% Deep Navy (Headings/Nav)
- 10% Stripe Purple (Interactive/Accent)

## Shadows & Depth
| Level | Treatment | Use Case |
|-------|-----------|----------|
| Standard (Card) | `0 2px 8px rgba(6,27,49,0.08)` | Small components |
| Deep (Drawer/Group) | `rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px` | DetailDrawer, EntityGroup |
| Modal/Overlay | `rgba(3,3,39,0.25) 0px 14px 21px -14px, rgba(0,0,0,0.1) 0px 8px 17px -8px` | Popovers, active SyncReview rows |

## Component Inventory

### 1. DetailDrawer
- **Header:** Integration name at 22px/300. Back button "←" left of title.
- **Trigger:** "Sync Now" button must use `#533afd` with 4px radius and 8px 16px padding.
- **Stats:** 2-column grid, 14px uppercase labels in `#94a3b8` (weight 300).

### 2. SyncReview
- **Sticky Top Bar:** 56px height, `backdrop-filter: blur(12px)`.
- **Progress:** Summary pills (e.g., "3 conflicts") at 14px/600 with 20px radius.
- **Transition:** Smooth 0.2s fade when moving from drawer to review view.

### 3. EntityGroup
- **Header:** 14px weight 600 entity type (uppercase) + 16px/600 record name.
- **Shadow:** Apply the "Deep" shadow layer.
- **Radius:** 8px (`lg` in tokens).

### 4. UpdateRow
- **Typography:** 14px/600 for label, 14px/300 for values.
- **Diff:** Background colors for values:
  - Old: `#fef2f2` (Ruby tint)
  - New: `#f0fdf4` (Success Green tint)
- **Interaction:** Row opacity drops to 0.5 when unselected.

## Copywriting
| Element | Copy |
|---------|------|
| Primary CTA (Drawer) | "↻ Sync Now" |
| Primary CTA (Review) | "Apply [N] change(s)" |
| Secondary CTA (Review) | "Discard" |
| Empty State (History) | "No past syncs recorded for this integration." |
| Error State (Sync) | "Sync failed. [Error Message]. [Retry Button]" |
| Conflict Subtext | "Last sync found [N] unresolved fields. Click Sync Now to review." |
| Discard Confirmation | "Are you sure you want to discard these changes? This action cannot be undone." |

## Interaction & Feedback
- **Micro-interactions:**
  - `Approve/Reject`: Instant UI feedback (opacity shift), with 1.2s simulated API delay on "Apply".
  - `Loading`: `MiniSpinner` inside the button text.
  - `Hover`: Background shifts of +/- 5% for interactive elements.
  - `Discard`: Triggers a "Confirm Discard" toast or browser confirmation before state reset.
- **Transitions:**
  - Drawer slide: `translateX(100%)` to `translateX(0)` over 0.22s ease-out.
  - Status change: Cross-fade status pills over 0.15s.

## Registry & Safety
- **Third-party Registries:** none
- **Safety Gate:** Not applicable (no third-party blocks declared).
