# Phase 0 Research: Task Management (TaskFlow MVP)

This document resolves the open technical decisions for the MVP. There were no
`NEEDS CLARIFICATION` markers in the spec; the items below justify the technology choices
implied by the plan.

## Decision 1: Application architecture — client-only SPA

- **Decision**: Build a client-only single-page application; no backend service in v1.
- **Rationale**: The spec scopes the MVP to a single user per device with no authentication
  or sharing (Assumptions). A client-only app is the simplest thing that satisfies all
  functional requirements and honors Principle I (User-First Simplicity).
- **Alternatives considered**:
  - *Full-stack (API + DB)*: Rejected for v1 — adds servers, deployment, and auth with no
    user-facing benefit given the single-user scope.
  - *Static HTML + vanilla JS*: Rejected — harder to keep the domain logic cleanly testable
    and to scale the UI as stories P2/P3 are added.

## Decision 2: UI framework — React 18 + Vite + TypeScript

- **Decision**: React 18 with Vite as the build/dev tool, written in TypeScript.
- **Rationale**: Widely adopted and well-maintained (Technology Constraints), fast dev
  server and build, first-class TypeScript and testing support. TypeScript gives compile-time
  guarantees on the Task contract (Principle III).
- **Alternatives considered**:
  - *Svelte / Vue*: Comparable, but React maximizes available examples and reviewer
    familiarity.
  - *Plain JS*: Rejected — loses type safety on the data contract.

## Decision 3: Persistence — localStorage behind a repository interface

- **Decision**: Persist the task list to `localStorage`, accessed only through a
  `TaskRepository` interface (see `contracts/task-repository.md`).
- **Rationale**: Meets FR-006 (durable across restarts) and SC-003 (no data loss) with zero
  infrastructure. The repository abstraction (Principle III) means a future remote backend can
  replace the implementation without touching domain or UI code.
- **Alternatives considered**:
  - *IndexedDB*: More powerful but unnecessary for a small JSON list; more boilerplate.
  - *In-memory only*: Rejected — fails FR-006/SC-003 (data lost on reload).

## Decision 4: Testing — Vitest + Testing Library

- **Decision**: Vitest for unit/integration tests, @testing-library/react for component
  tests, jsdom for the localStorage/DOM environment.
- **Rationale**: Native Vite integration (single toolchain), fast, Jest-compatible API.
  Supports the Test-First mandate (Principle II) at all layers: pure domain (unit), repository
  (integration against jsdom localStorage), and UI (component).
- **Alternatives considered**:
  - *Jest*: Works but needs extra config to align with Vite; Vitest is the native fit.
  - *Playwright E2E*: Valuable later, but heavier than needed to validate the MVP loop.

## Decision 5: Data integrity & observability approach

- **Decision**: All writes go through the repository, which persists synchronously and only
  then returns success; failures throw and are logged with context and surfaced to the UI.
- **Rationale**: Directly implements FR-011 (acknowledge only after persistence) and
  Principle IV (Observability) within a client-only app.
- **Alternatives considered**:
  - *Fire-and-forget writes*: Rejected — violates FR-011 and risks silent data loss.

## Summary of resolved unknowns

| Topic | Resolution |
|-------|-----------|
| Backend needed? | No — client-only SPA for v1 |
| UI stack | React 18 + Vite + TypeScript |
| Persistence | localStorage via repository interface |
| Testing | Vitest + Testing Library (jsdom) |
| Integrity/observability | Synchronous persist-then-acknowledge with logged failures |
