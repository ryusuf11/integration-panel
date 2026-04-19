# Context: Phase 04 - Sync Detail + API Integration

**Objective:** Implement the Sync Detail view, integrate with the real Sync Now API, and refine the UI/UX of the Review process (previews, approvals, rejections) to match the senior UI/UX designer's standards (Stripe-inspired).

## Current State
- `IntegrationsList` exists and can navigate to detail views (Phase 03).
- `SyncReview.tsx` is partially implemented with basic functionality but needs a major UI/UX audit and refactor.
- `ConflictRow`, `UpdateRow`, and `EntityGroup` components exist but need styling refinements.
- Mock API for sync is not fully integrated into the detail view flow.

## Goal
- A polished, Stripe-inspired "Review" experience.
- Functional "Sync Now" trigger with real-time feedback (simulated via async mock).
- High-fidelity change preview (approve/reject).
- Robust error handling for sync actions.

## Requirements Covered (from .planning/REQUIREMENTS.md)
- **SYNC-01**: Integration summary in detail view.
- **SYNC-02**: "Sync Now" button with loading state.
- **SYNC-03**: Change preview (field name, type, old/new values).
- **SYNC-04**: Approve/Reject sync preview.
- **SYNC-05**: Navigation back to list.
- **ERR-01** through **ERR-05**: Loading and error feedback for sync actions.

## UI/UX Improvements (Senior Designer Focus)
- Typographic precision: `Inter` weight 300 for headers, `ss01` globally.
- Depth: Multi-layer blue-tinted shadows for change cards.
- Layout: Balanced density with generous chrome.
- Feedback: Micro-interactions and smooth transitions for approvals/rejections.
- Color: Consistent use of Deep Navy (#061b31) and Stripe Purple (#533afd).
