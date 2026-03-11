# Authentication & Route Protection

This document describes how authentication is handled throughout the Link Shortener project.  All development work involving user sign‑in, route guards, or related features must follow these rules precisely.

## Core Principles

- **Clerk is the sole authentication provider.**  The application must never implement or rely on any other auth mechanism (cookies, JWTs, OAuth providers, custom code, etc.).
- **Modal-based flows.**  Both sign‑in and sign‑up actions should open Clerk’s modal widget.  Do not redirect users to a separate page for authentication.

## Protected Routes

- **`/dashboard`** is a protected route.  It should only be accessible by authenticated users.
  - Attempting to open `/dashboard` when not signed in should result in a client‑side redirect to the Clerk sign‑in modal.
  - Use Clerk’s `auth` utilities or hooks in the layout or page component to guard access.

- The **home page (`/`)** is public by default, but:
  - If a signed‑in user navigates to `/`, they must be automatically redirected to `/dashboard`.
  - This ensures a smooth experience and prevents logged‑in users from seeing the marketing view unnecessarily.

## Implementation Notes

- Leverage Clerk’s React components/hooks (`useAuth`, `<SignedIn>`, `<SignedOut>`, `<SignInButton>`, `<SignUpButton>`, etc.) for conditional rendering and redirects.
- Perform redirects client side to avoid flash of unauthenticated content.
- Protect API routes separately if they rely on user identity; use Clerk middleware or verify requests server‑side as needed.

## Testing

- Write unit/integration tests that simulate both authenticated and unauthenticated states to verify redirects and visibility of components.
- Confirm the modal opens correctly for sign‑in/sign‑up scenarios.

> **Note:** Any deviation from Clerk or introduction of another auth method must be reviewed and approved before merging.  Consistency with these rules is critical for security and maintainability.