# Tasks: Login Screen

**Frame**: `GzbNeVGJHz-Login`
**Spec**: `.momorph/contexts/specs/login.md`
**Design Style**: `.momorph/contexts/specs/login-design-style.md`
**Plan**: `.momorph/specs/GzbNeVGJHz-login/plan.md`

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no in-flight dependencies)
- **[US1/US2/US3]**: Which user story this belongs to
- **|**: File path created or modified by this task

---

## Phase 1: Setup

**Purpose**: Install dependencies and create project scaffolding before any implementation begins.

- [x] T001 Install npm packages: `@supabase/supabase-js`, `@supabase/ssr`, `zod` | package.json
- [x] T002 [P] Create `.env.local.example` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` | .env.local.example
- [x] T003 [P] Create `Locale` type and export | types/i18n.ts
- [x] T004 [P] Create component prop interfaces: `LoginButtonProps`, `LanguageSelectorProps`, `LoginCoverContentProps`, `LoginFooterProps`, `ErrorMessageProps` | types/login.ts

**Checkpoint**: Dependencies installed, types defined — ready to implement.

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Design tokens, fonts, and route constants required by ALL components.

⚠️ **CRITICAL**: No component work can begin until this phase is complete.

- [x] T005 Add Login CSS design tokens (all `--color-*`, `--spacing-*`, `--radius-*`, `--border-*` variables from `login-design-style.md`) | app/globals.css
- [x] T006 [P] Load `Montserrat` (weight 700) and `Montserrat Alternates` (weight 700) via `next/font/google`; apply CSS variable `--font-montserrat` and `--font-montserrat-alt` to `<html>` | app/layout.tsx
- [x] T007 [P] Create centralized route constants: `ROUTES.LOGIN`, `ROUTES.DASHBOARD`, `ROUTES.AUTH_CALLBACK` | lib/routes.ts
- [x] T008 [P] Create Zod schema `loginSearchParamsSchema` — `{ error: z.enum(['auth_failed']).optional() }` | lib/schemas/login.ts

**Checkpoint**: Tokens, fonts, routes ready — component implementation can begin.

---

## Phase 3: User Story 1 — Display Login Screen (Priority: P1) 🎯 MVP

**Goal**: A fully styled, pixel-perfect static login page renders at `/login` with all visual layers: background, header (logo only), cover content (ROOT FURTHER logo + tagline + button), and footer.

**Independent Test**: Navigate to `localhost:3000/login` at 1440px viewport. All visual elements match `login-design-style.md` layout. No auth or interaction required.

### Background Layers [C, Ov1, Ov2] (US1)

- [x] T009 [P] [US1] Create `LoginBackground` with `[C]` hero-background image (`fill`, `object-cover`, `priority`, `z-[1]`), `[Ov1]` left gradient div (`bg-gradient-to-r from-[#00101A] from-[25%] to-transparent`, `z-[2]`, `pointer-events-none`), and `[Ov2]` bottom gradient div (`bg-gradient-to-t from-[#00101A] from-[22%] to-transparent`, `top-[138px]`, `z-[2]`, `pointer-events-none`) | components/login/LoginBackground.tsx

### Header [A] (US1)

- [x] T010 [P] [US1] Create `LoginHeader` (Server Component): `absolute top-0 left-0 w-full h-[80px] bg-[rgba(11,15,18,0.8)] flex justify-between items-center px-[144px] py-3 z-[10]`; render `[A.1]` logo `<Image>` (`/login/icons/logo.png`, 52×48px, `pointer-events-none`, `alt="Sun Annual Awards logo"`) and a placeholder `<div>` for LanguageSelector | components/login/LoginHeader.tsx

### Cover Content [B] (US1)

- [x] T011 [P] [US1] Create `LoginCoverContent` (Server Component): `absolute top-[88px] left-0 w-full flex flex-col gap-[120px] pt-[96px] px-[144px] z-[5]`; render `[B.1]` ROOT FURTHER `<Image>` (`/login/images/root-further-logo.png`, 451×200px, `aspect-ratio: 115/51`, `object-cover`) and text+button group (`flex flex-col gap-6 pl-4`) with hardcoded VN tagline | components/login/LoginCoverContent.tsx
- [x] T012 [P] [US1] Create `LoginButton` (`'use client'`): `w-[305px] h-[60px] bg-[#FFEA9E] rounded-lg flex items-center gap-2 px-6 py-4 cursor-pointer`; label "LOGIN With Google" (Montserrat Bold 22px, `text-[#00101A]`, `w-[225px]`); Google icon (`/login/icons/google.png`, 24×24px); loading state (spinner replaces icon, `opacity-70`, `cursor-not-allowed`); hover `bg-[#FFE070]`; active `bg-[#FFD84D]`; focus `outline-2 outline-[#FFEA9E] outline-offset-2`; `aria-label="Login with Google"`; `onClick` → `setLoading(true)` no-op for now | components/login/LoginButton.tsx
- [x] T013 [P] [US1] Create `ErrorMessage` (`'use client'`): `role="alert"`, `aria-live="polite"`; renders error text with warning styling; renders `null` when no message | components/login/ErrorMessage.tsx

### Footer [D] (US1)

- [x] T014 [P] [US1] Create `LoginFooter` (Server Component): `absolute bottom-0 left-0 w-full border-t border-[#2E3940] py-10 px-[90px] flex justify-between items-center z-[10]`; hardcoded VN copyright text (Montserrat Alternates Bold 16px, white) | components/login/LoginFooter.tsx

### Page Assembly (US1)

- [x] T015 [US1] Create static `LoginPage` assembling all components: `<main className="relative w-full h-screen overflow-hidden bg-[#00101A]">`; pass `locale="VN"` hardcoded; include `<LoginBackground />`, `<LoginHeader />`, `<LoginCoverContent />`, `<LoginFooter />` | app/login/page.tsx

**Checkpoint**: User Story 1 complete — static login page visually matches design at 1440px.

---

## Phase 4: User Story 2 — Login with Google (Priority: P2)

**Goal**: Clicking "LOGIN With Google" initiates Google OAuth. On success, user lands on `/dashboard`. On failure, error message is shown. Already-authenticated users visiting `/login` are redirected to `/dashboard`.

**Independent Test**: Click login button → Google OAuth opens. Complete auth → redirected to `/dashboard`. Visit `/login` with active session → redirect occurs. Visit `/login?error=auth_failed` → error banner shown.

### Supabase Infrastructure (US2)

- [x] T016 [P] [US2] Implement `createServerClient` factory using `@supabase/ssr` with `next/headers` cookie adapter (read/write/delete); export as named function | lib/supabase/server.ts
- [x] T017 [P] [US2] Implement `createBrowserClient` factory using `@supabase/ssr`; export as named function; safe for `'use client'` components only | lib/supabase/client.ts

### Middleware (US2)

- [x] T018 [US2] Implement session middleware: refresh session on every request; redirect unauthenticated requests (except `/login`, `/auth/callback`, public assets) → `ROUTES.LOGIN`; redirect authenticated requests to `/login` → `ROUTES.DASHBOARD`; configure `matcher` to exclude `_next/static`, `_next/image`, `favicon.ico` | middleware.ts

### OAuth Callback (US2)

- [x] T019 [US2] Implement `GET /auth/callback` route handler: read `code` from `searchParams`; call `supabase.auth.exchangeCodeForSession(code)`; on success → `redirect(ROUTES.DASHBOARD)`; on missing code or error → `redirect('/login?error=auth_failed')` | app/auth/callback/route.ts

### Wire Button & Page (US2)

- [x] T020 [US2] Wire `LoginButton` with real `signInWithOAuth`: call `createBrowserClient`, then `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: process.env.NEXT_PUBLIC_SITE_URL + ROUTES.AUTH_CALLBACK } })`; set `isLoading(true)` before call; handle errors by setting error state | components/login/LoginButton.tsx
- [x] T021 [US2] Update `LoginPage` to Server Component with auth guard: call `createServerClient` → `getUser()`; if session → `redirect(ROUTES.DASHBOARD)`; read `?error` search param, validate with `loginSearchParamsSchema`; pass `errorMessage` to `LoginCoverContent` | app/login/page.tsx

**Checkpoint**: User Story 2 complete — full OAuth flow works end-to-end.

---

## Phase 5: User Story 3 — Language Switcher (Priority: P3)

**Goal**: Language selector in the header lets users toggle between VN and EN. Selection updates the flag icon, locale label, page tagline, and footer copyright. Selection persists across page reloads via a cookie.

**Independent Test**: Click language selector → dropdown opens with VN and EN options. Select EN → flag changes to UK, label shows "EN", tagline and copyright update to English. Reload page → EN persists.

- [x] T022 [US3] Create `LanguageSelector` (`'use client'`): props `locale: Locale`; trigger button (108×56px, `rounded-[4px]`) shows active flag image + locale label (`w-[25px]`, Montserrat Bold 16px, white) + chevron `/login/icons/chevron-down.png`; inline dropdown (`role="listbox"`) with VN and EN `role="option"` items each showing flag + label; `aria-haspopup="listbox"`, `aria-expanded`, `aria-label="Select language"`, `aria-selected` on active option; on select: write `document.cookie = 'locale=VN|EN; path=/'`, call `router.refresh()`, close dropdown; `Escape` closes; `ArrowDown`/`ArrowUp` navigates; `Enter` selects; `useEffect` + `mousedown` outside-click handler; hover `rgba(255,255,255,0.08)` on button | components/login/LanguageSelector.tsx
- [x] T023 [US3] Update `LoginHeader` to accept `locale: Locale` prop; replace placeholder `<div>` with `<LanguageSelector locale={locale} />` | components/login/LoginHeader.tsx
- [x] T024 [US3] Update `LoginCoverContent` to accept `locale: Locale` prop; add `CONTENT` map with VN/EN tagline strings; render locale-specific tagline lines | components/login/LoginCoverContent.tsx
- [x] T025 [US3] Update `LoginFooter` to accept `locale: Locale` prop; add `CONTENT` map with VN/EN copyright strings; render locale-specific copyright | components/login/LoginFooter.tsx
- [x] T026 [US3] Update `LoginPage` to read `locale` cookie from `cookies()` (`next/headers`), default `'VN'`; pass `locale` as prop to `LoginHeader`, `LoginCoverContent`, `LoginFooter` | app/login/page.tsx

**Checkpoint**: All three user stories complete — login screen fully functional.

---

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: Responsive layout, accessibility hardening, focus management.

- [x] T027 [P] Add responsive overrides: tablet (`md:` 768–1279px) `px-12`, B.1 logo `max-w-full`, button `w-full`; mobile (`<768px`) stack layout, button `w-full`, tagline `text-base`, header `px-4` | components/login/LoginBackground.tsx, components/login/LoginHeader.tsx, components/login/LoginCoverContent.tsx, components/login/LoginFooter.tsx
- [x] T028 [P] Add focus management to `LanguageSelector`: store `triggerRef`; on dropdown close (Escape or select) call `triggerRef.current?.focus()` | components/login/LanguageSelector.tsx
- [x] T029 [P] Verify Tab order: Logo → Language Selector → Login Button; ensure footer elements are non-interactive; add `tabIndex={-1}` to logo image wrapper | components/login/LoginHeader.tsx
- [x] T030 Full a11y audit: verify `role="alert"` announces on error; confirm `aria-live="polite"` on `ErrorMessage`; test keyboard-only navigation through all interactive elements | components/login/ErrorMessage.tsx, components/login/LanguageSelector.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──────────────────────────────────────────► can start immediately
Phase 2 (Foundation) ─── depends on Phase 1 ──────────────► BLOCKS all user stories
Phase 3 (US1 - Static UI) ── depends on Phase 2 ──────────► UI components in parallel
Phase 4 (US2 - Auth) ─── depends on Phase 3 ──────────────► Supabase infra in parallel
Phase 5 (US3 - i18n) ─── depends on Phase 3 ──────────────► can start alongside Phase 4
Final Phase ──────────────── depends on Phase 3+4+5 ───────► polish last
```

### Within Each Phase — Parallel Opportunities

| Phase   | Parallelizable Tasks          | Sequential Tasks                          |
| ------- | ----------------------------- | ----------------------------------------- |
| Phase 1 | T002, T003, T004              | T001 must run first                       |
| Phase 2 | T006, T007, T008              | T005 must complete (tokens used by fonts) |
| Phase 3 | T009–T014 (all components)    | T015 waits for T009–T014                  |
| Phase 4 | T016, T017 (Supabase clients) | T018 → T019 → T020 → T021 in order        |
| Phase 5 | T022–T025 (all updates)       | T026 waits for T022–T025                  |
| Final   | T027, T028, T029              | T030 after T027–T029                      |

---

## Implementation Strategy

### MVP Scope (Recommended First Deploy)

1. Complete Phase 1 + 2
2. Complete Phase 3 (US1 — static UI shell T009–T015)
3. **STOP and validate**: visual review at 1440px against `login-design-style.md`
4. Complete Phase 4 (US2 — auth wiring T016–T021)
5. **STOP and validate**: full OAuth flow end-to-end

### Full Delivery

1. Phase 1 + 2 → Phase 3 → Phase 4 → Phase 5 → Final Phase

---

## Task Summary

| Phase                  | Tasks        | Parallelizable        | Story |
| ---------------------- | ------------ | --------------------- | ----- |
| Phase 1: Setup         | T001–T004    | T002, T003, T004      | —     |
| Phase 2: Foundation    | T005–T008    | T006, T007, T008      | —     |
| Phase 3: US1 Static UI | T009–T015    | T009–T014             | US1   |
| Phase 4: US2 Auth      | T016–T021    | T016, T017            | US2   |
| Phase 5: US3 i18n      | T022–T026    | T022–T025             | US3   |
| Final: Polish          | T027–T030    | T027, T028, T029      | —     |
| **Total**              | **30 tasks** | **18 parallelizable** |       |
