# Implementation Plan: Login Screen

**Frame**: `GzbNeVGJHz-Login`
**Date**: 2026-05-07
**Spec**: `.momorph/contexts/specs/login.md`
**Design Style**: `.momorph/contexts/specs/login-design-style.md`

---

## Summary

Implement the **Login** page for the Sun Annual Awards (SAA) 2025 application. The screen is a full-viewport dark-themed page with an abstract background illustration, an OAuth-only login flow via Google (Supabase Auth), and a language selector (VN/EN). All assets are already available in `public/login/`.

**Implementation order: UI static shell first → auth wiring second.** This allows visual review and pixel-perfect verification before adding Supabase dependencies.

---

## Technical Context

| Property               | Value                                                                                                                                               |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Language/Framework** | TypeScript 5 strict / Next.js 16 App Router                                                                                                         |
| **Styling**            | Tailwind CSS v4 + CSS custom properties (design tokens)                                                                                             |
| **Auth**               | Supabase Auth — `signInWithOAuth({ provider: 'google' })`                                                                                           |
| **Supabase Client**    | `@supabase/ssr` (server client in middleware + route handler, browser client in `'use client'` components)                                          |
| **i18n**               | Cookie-based locale (`VN` \| `EN`) — simple `document.cookie` write + Server Component cookie read; no `next-intl` needed for 2 locales on 1 screen |
| **Validation**         | Zod (for URL search params, e.g. `?error=`)                                                                                                         |
| **State Management**   | React `useState` local state (no global store needed)                                                                                               |
| **Testing**            | Vitest + React Testing Library (unit/component), Playwright (E2E)                                                                                   |

---

## Constitution Compliance Check

_GATE: Must pass before implementation can begin_

- [x] TypeScript strict mode — no `any`
- [x] Supabase server client in Server Components / Route Handlers only
- [x] Supabase browser client only inside `'use client'` components
- [x] No hardcoded colors/spacing — all via CSS variables or Tailwind tokens
- [x] Semantic HTML + ARIA attributes (as specified in `login.md` Accessibility section)
- [x] RLS — no DB writes needed for login, N/A for this screen
- [x] Zod validation for URL search params (`?error=`)
- [x] Keyboard navigation: Tab, Enter/Space on button, Escape on dropdown
- [x] Routes from spec: `/login`, `/auth/callback`, redirect → `/dashboard`
- [x] Centralized routes in `lib/routes.ts`; `<Link>` for internal navigation
- [x] Testing with Vitest + Playwright (matches constitution §VIII)

**Known deviation — acknowledged:**

| Rule                                          | Deviation                             | Justification                                                                                                                                                        |
| --------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §VI: `public/assets/{group}/...` | Assets are in `public/login/`         | Assets were pre-placed by design tooling in this structure; no functional impact. Do NOT move — it would break existing asset paths.                                 |
| Constitution §VI: Mobile-first responsive     | Design spec is desktop-first (1440px) | Figma frame is desktop-only. Responsive breakpoints are added on top of the desktop base for this screen only. Mobile-first will apply to new screens going forward. |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Atomic design — atoms (`Logo`, `LanguageSelectorButton`), molecules (`LanguageDropdown`, `LoginButton`), organism (`LoginPage`)
- **Page Type**: Server Component (`app/login/page.tsx`) for initial render + auth session check. Interactive sub-components are `'use client'`.
- **Styling Strategy**: Tailwind CSS v4 utility classes + CSS variables from `globals.css`. No inline styles, no hardcoded hex values in JSX.
- **Data Fetching**: Server Component reads Supabase session to redirect if already authenticated.
- **Font Loading**: `next/font/google` — Montserrat + Montserrat Alternates.

### Backend Approach

- **Auth flow**: Redirect-based OAuth via Supabase. No custom API endpoints needed except the callback route handler.
- **Route Handler**: `app/auth/callback/route.ts` — exchanges OAuth code for session, redirects to `/dashboard` or `/login?error=auth_failed`.
- **Middleware**: `middleware.ts` — intercepts all routes, checks session, redirects unauthenticated users to `/login` (protects future `/dashboard` etc.).
- **Validation**: Zod schema for `?error` search param in login page.

### Integration Points

| Integration                      | How                                                                              |
| -------------------------------- | -------------------------------------------------------------------------------- |
| Supabase Auth Google OAuth       | `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })` |
| OAuth callback                   | `supabase.auth.exchangeCodeForSession(code)` in `app/auth/callback/route.ts`     |
| Session check on login page load | `createServerClient` in `app/login/page.tsx` → redirect if session exists        |
| Locale persistence               | Cookie via `next-intl` or manual cookie read/write                               |

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/GzbNeVGJHz-login/
├── plan.md              # This file
└── (tasks.md)           # Task breakdown — next step
```

### Source Code (new files to create)

```text
app/
├── login/
│   └── page.tsx                      # Login page (Server Component, auth redirect guard)
├── auth/
│   └── callback/
│       └── route.ts                  # OAuth callback route handler
├── globals.css                       # Add Login design tokens (CSS variables)
└── layout.tsx                        # Add Montserrat + Montserrat Alternates via next/font

components/
└── login/
    ├── LoginBackground.tsx           # [C] + [Ov1] + [Ov2] background layers — server-renderable
    ├── LoginHeader.tsx               # [A] Header organism (Logo + LanguageSelector) — server-renderable
    ├── LoginFooter.tsx               # [D] Footer organism — server-renderable
    ├── LoginCoverContent.tsx         # [B] Cover section (RootFurtherLogo + Tagline + LoginButton + error) — server-renderable
    ├── LoginButton.tsx               # [B.3] Yellow CTA button — 'use client' (loading state, signInWithOAuth)
    ├── LanguageSelector.tsx          # [A.2] Flag + text + chevron + inline dropdown — 'use client'
    └── ErrorMessage.tsx              # Error alert atom (role="alert") — 'use client' (aria-live)

lib/
├── supabase/
│   ├── server.ts                     # createServerClient (Server Components, Route Handlers)
│   └── client.ts                     # createBrowserClient ('use client' components)
├── routes.ts                         # Centralized route constants: LOGIN, DASHBOARD, AUTH_CALLBACK
└── schemas/
    └── login.ts                      # Zod schema: { error: z.enum(['auth_failed', ...]).optional() }

middleware.ts                         # Session guard — redirect unauthenticated to /login

types/
├── i18n.ts                           # export type Locale = 'VN' | 'EN'
└── login.ts                          # LoginButtonProps, LanguageSelectorProps, ErrorMessageProps, etc.

.env.local.example                    # Template: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SITE_URL
```

### Source Code (files to modify)

| File              | Changes                                                        |
| ----------------- | -------------------------------------------------------------- |
| `app/globals.css` | Add all Login CSS design tokens from `login-design-style.md`   |
| `app/layout.tsx`  | Load Montserrat + Montserrat Alternates via `next/font/google` |
| `package.json`    | Add `@supabase/ssr`, `@supabase/supabase-js`, `zod`            |

### New Dependencies

| Package                 | Purpose                                |
| ----------------------- | -------------------------------------- |
| `@supabase/supabase-js` | Supabase client                        |
| `@supabase/ssr`         | SSR-compatible Supabase client helpers |
| `zod`                   | URL search param validation            |

> **`next-intl` removed**: 2 static locales (VN/EN) on a single screen do not justify the overhead of `next-intl`. Locale will be stored in a plain cookie (`locale=VN|EN`) read by the Server Component and written by the client `LanguageSelector`.

---

## Implementation Strategy

> **Phase order: UI static shell first, auth wiring second.**
> Each UI phase produces a visually verifiable deliverable in the browser (with mock/hardcoded data) before any Supabase code is introduced.

### Phase 0: Foundation — Tokens, Fonts, Routes

**Deliverable**: Design system ready; fonts load correctly; route constants defined.

- [ ] Add CSS design tokens from `login-design-style.md` to `app/globals.css`
  ```css
  :root {
    --color-bg-primary: #00101a;
    --color-bg-header: rgba(11, 15, 18, 0.8);
    --color-border-divider: #2e3940;
    --color-cta-yellow: #ffea9e;
    --color-text-primary: #ffffff;
    --color-text-on-yellow: #00101a;
    --spacing-page-x: 144px;
    --spacing-footer-x: 90px;
    --radius-btn: 8px;
    --radius-lang-btn: 4px;
    --border-footer: 1px solid #2e3940;
  }
  ```
- [ ] Load `Montserrat` (weight 700) + `Montserrat Alternates` (weight 700) in `app/layout.tsx` via `next/font/google`
- [ ] Create `lib/routes.ts` with `ROUTES.LOGIN`, `ROUTES.DASHBOARD`, `ROUTES.AUTH_CALLBACK`
- [ ] Create `types/i18n.ts` (`Locale = 'VN' | 'EN'`) and `types/login.ts` (all component prop interfaces)

---

### Phase 1: UI — Background Layers [C, Ov1, Ov2]

**Deliverable**: Full-screen dark page with background image and gradient overlays at `localhost:3000/login`.

- [ ] Create `app/login/page.tsx` (static shell — no auth check yet)
- [ ] Create `components/login/LoginBackground.tsx`:
  - `[C]` `<Image>` — `/login/images/hero-background.png`, `fill`, `object-cover`, `priority` (LCP), `alt=""`, absolute positioned, `z-[1]`
  - `[Ov1]` left gradient: `bg-gradient-to-r from-[#00101A] from-[25%] to-transparent`, absolute, full bleed, `z-[2]`, `pointer-events-none`
  - `[Ov2]` bottom gradient: `bg-gradient-to-t from-[#00101A] from-[22%] to-transparent`, absolute, `top-[138px]`, `z-[2]`, `pointer-events-none`
- [ ] Confirm: dark base, colorful illustration on right, gradients blend correctly

---

### Phase 2: UI — Header [A]

**Deliverable**: Styled header with logo and working language selector dropdown.

- [ ] Create `components/login/LoginHeader.tsx` (Server Component, `z-[10]`):
  - `absolute top-0 left-0 w-full h-[80px] bg-[rgba(11,15,18,0.8)] flex justify-between items-center px-[144px] py-3`
  - `[A.1]` `<Image>` — `/login/icons/logo.png`, 52×48px, `pointer-events-none`, `alt="Sun Annual Awards logo"`
  - Renders `<LanguageSelector locale={locale} />`
- [ ] Create `components/login/LanguageSelector.tsx` (`'use client'`):
  - Props: `locale: Locale`
  - Button: `/login/icons/flag-vn.png` or `/login/icons/flag-en.svg` + locale text + `/login/icons/chevron-down.png`, 108×56px, `rounded-[4px]`
  - Inline dropdown list: two options with `role="listbox"`, each `role="option"` + `aria-selected`
  - `aria-haspopup="listbox"`, `aria-expanded` on trigger button, `aria-label="Select language"`
  - On select: `document.cookie = 'locale=VN'` or `'locale=EN'`; `router.refresh()`; close
  - Keyboard: `Escape` closes, `ArrowDown`/`ArrowUp` moves focus between options, `Enter` selects
  - Outside click: `useEffect` + `mousedown` listener
  - Hover: `rgba(255,255,255,0.08)` background

---

### Phase 3: UI — Cover Content [B]

**Deliverable**: ROOT FURTHER logo, tagline, and login button rendered and styled.

- [ ] Create `components/login/LoginCoverContent.tsx` (Server Component):
  - Props: `errorMessage?: string`, `locale: Locale`
  - `absolute top-[88px] left-0 w-full flex flex-col gap-[120px] pt-[96px] px-[144px] z-[5]`
  - `[B.1]` `<Image>` — `/login/images/root-further-logo.png`, `w-[451px] h-[200px]`, `aspect-ratio: 115/51`, `object-cover`
  - Text + button group (`flex flex-col gap-6 pl-4`):
    - `[B.2]` Tagline `<p>`: locale-specific 2 lines, Montserrat Bold 20px, white, `leading-[40px] tracking-[0.5px] w-[480px]`
    - `<LoginButton />` (disabled=false for static shell)
    - `<ErrorMessage message={errorMessage} />` if `errorMessage` set
- [ ] Create `components/login/LoginButton.tsx` (`'use client'`):
  - `w-[305px] h-[60px] bg-[#FFEA9E] rounded-lg flex items-center gap-2 px-6 py-4 cursor-pointer`
  - Label "LOGIN With Google": Montserrat Bold 22px, `text-[#00101A]`, `w-[225px]`
  - Google icon: `/login/icons/google.png`, 24×24px
  - Loading state: `disabled`, `opacity-70`, spinner replaces Google icon
  - Hover `bg-[#FFE070]`; Active `bg-[#FFD84D]`; Focus `outline-2 outline-[#FFEA9E] outline-offset-2`
  - `aria-label="Login with Google"`, `type="button"`
  - Static shell: `onClick` → `() => setLoading(true)` with no-op (replaced in Phase 5)
- [ ] Create `components/login/ErrorMessage.tsx` (`'use client'`):
  - `role="alert"`, `aria-live="polite"`, error text below button (red-ish tint or white with warning icon)

---

### Phase 4: UI — Footer [D]

**Deliverable**: Footer rendered; full page assembled and visually complete.

- [ ] Create `components/login/LoginFooter.tsx` (Server Component):
  - `absolute bottom-0 left-0 w-full border-t border-[#2E3940] py-10 px-[90px] flex justify-between items-center z-[10]`
  - Copyright: "Bản quyền thuộc về Sun\* © 2025" (locale-aware), Montserrat Alternates Bold 16px, white
- [ ] Assemble full page in `app/login/page.tsx`:
  ```tsx
  export default function LoginPage() {
    return (
      <main className="relative w-full h-screen overflow-hidden bg-[#00101A]">
        <LoginBackground />
        <LoginHeader locale="VN" />
        <LoginCoverContent locale="VN" />
        <LoginFooter locale="VN" />
      </main>
    );
  }
  ```
- [ ] **Full visual review at 1440px** — pixel-perfect check against `login-design-style.md`

---

### Phase 5: Auth Wiring — Supabase + Middleware

**Deliverable**: Real OAuth flow works end-to-end; session guard protects routes.

- [ ] Install `@supabase/supabase-js`, `@supabase/ssr`, `zod`
- [ ] Create `.env.local.example` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`
- [ ] Implement `lib/supabase/server.ts` — `createServerClient` with `next/headers` cookie adapter
- [ ] Implement `lib/supabase/client.ts` — `createBrowserClient`
- [ ] Implement `middleware.ts`:
  - Unauthenticated on non-login routes → `redirect(ROUTES.LOGIN)`
  - Authenticated on `/login` → `redirect(ROUTES.DASHBOARD)`
  - Pass-through for `/auth/callback`
- [ ] Implement `app/auth/callback/route.ts`:
  - Read `code` from search params
  - `supabase.auth.exchangeCodeForSession(code)`
  - Success → `redirect(ROUTES.DASHBOARD)`
  - Error → `redirect('/login?error=auth_failed')`
- [ ] Create `lib/schemas/login.ts`:
  ```ts
  export const loginSearchParamsSchema = z.object({
    error: z.enum(["auth_failed"]).optional(),
  });
  ```
- [ ] Wire `LoginButton.tsx` — replace no-op with `signInWithOAuth`:
  ```ts
  const supabase = createBrowserClient(...)
  await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` },
  })
  ```
- [ ] Update `app/login/page.tsx` — add auth guard + read locale cookie + read error param

---

### Phase 6: Language Switcher (US-3)

**Deliverable**: VN/EN locale switch works; text updates; cookie persists across reloads.

- [ ] Read `locale` cookie in `app/login/page.tsx` via `cookies()` from `next/headers`, default `'VN'`
- [ ] Pass `locale` as prop to `LoginHeader`, `LoginCoverContent`, `LoginFooter`
- [ ] Add content map in each component:
  ```ts
  const CONTENT = {
    VN: {
      tagline1: "Bắt đầu hành trình...",
      tagline2: "Đăng nhập để khám phá!",
      copyright: "Bản quyền thuộc về Sun* © 2025",
    },
    EN: {
      tagline1: "Start your journey with SAA 2025.",
      tagline2: "Log in to explore!",
      copyright: "Copyright © Sun* 2025",
    },
  };
  ```
- [ ] `LanguageSelector` writes cookie + calls `router.refresh()` to re-render Server Components with new locale
- [ ] Verify: switching locale updates tagline, copyright, and flag; persists on page reload

---

### Phase 7: Polish & Accessibility

**Deliverable**: Responsive at all breakpoints; full a11y audit passed.

- [ ] Responsive (override desktop base):
  - Tablet (768–1279px): `px-[48px]`, B.1 logo max-width 100%, full-width button
  - Mobile (< 768px): column stack, full-width button, tagline font-size 16px, header padding `px-4`
- [ ] Focus management: after language dropdown closes, `triggerRef.current?.focus()`
- [ ] Tab order audit: Logo (skipped) → Language Selector → Login Button → (footer non-interactive)
- [ ] Screen reader: `role="alert"` on error, `aria-live="polite"`, logo `alt` text

---

## Risk Assessment

| Risk                                                                 | Probability | Impact | Mitigation                                                                                                             |
| -------------------------------------------------------------------- | ----------- | ------ | ---------------------------------------------------------------------------------------------------------------------- |
| Supabase OAuth redirect URL misconfiguration                         | Medium      | High   | Document required Supabase dashboard settings in `.env.local.example`; test callback route in dev with `localhost` URL |
| `next/font` loading delay for Montserrat causing FOUT                | Low         | Medium | Use `font-display: swap`; preload critical font weight (700)                                                           |
| Language switcher state lost on page refresh                         | Low         | Low    | Persist locale in cookie, read in Server Component or middleware                                                       |
| hero-background.png is large → slow LCP                              | Medium      | Medium | Use `next/image` with `priority` prop; optimize image size                                                             |
| `background-position: -440px -217.975px` breaks on smaller viewports | Medium      | Medium | Override position in responsive CSS; test at tablet/mobile breakpoints                                                 |

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: `LoginButton` loading state, `LanguageSelector` open/close/select
- [x] **External dependencies**: Supabase Auth Google OAuth (mock in unit tests, real in E2E staging)
- [x] **Auth redirect logic**: middleware guards, callback route handler
- [x] **User workflows**: Full OAuth flow (login button → Google consent → callback → dashboard)

### Test Categories

| Category           | Applicable? | Key Scenarios                                                    |
| ------------------ | ----------- | ---------------------------------------------------------------- |
| UI ↔ Logic         | Yes         | Button loading state, dropdown open/close, error message display |
| App ↔ External API | Yes         | Google OAuth via Supabase (mock `signInWithOAuth` in Vitest)     |
| App ↔ Data Layer   | No          | No DB reads/writes on login screen                               |
| Cross-platform     | Yes         | Responsive layout at 375px, 768px, 1440px                        |

### Test Scenarios Outline

**Happy Path:**

- [ ] Unauthenticated user visits `/login` → sees login screen (no redirect)
- [ ] Authenticated user visits `/login` → redirected to `/dashboard`
- [ ] Click "LOGIN With Google" → `signInWithOAuth` called → button enters loading state
- [ ] OAuth callback with valid code → session created → redirect to `/dashboard`
- [ ] Language selector: click opens dropdown, select EN → flag + label updates

**Error Handling:**

- [ ] `/login?error=auth_failed` → error message displayed with `role="alert"`
- [ ] OAuth callback without `code` param → redirect to `/login?error=auth_failed`
- [ ] `exchangeCodeForSession` throws → redirect to `/login?error=auth_failed`

**Edge Cases:**

- [ ] Dropdown closes on Escape key
- [ ] Dropdown closes on outside click
- [ ] Login button is not clickable during loading state (`pointer-events: none`)
- [ ] Logo has no click handler / no pointer cursor

### Tooling

- **Unit/component tests**: Vitest + React Testing Library
- **E2E**: Playwright
- **CI**: `vitest run` + `playwright test` in GitHub Actions on PR

### Coverage Goals

| Area                          | Target          | Priority |
| ----------------------------- | --------------- | -------- |
| `LoginButton` component       | 90%             | High     |
| `LanguageSelector` component  | 90%             | High     |
| `app/auth/callback/route.ts`  | 95%             | High     |
| `middleware.ts` session guard | 85%             | High     |
| Responsive layout             | Key breakpoints | Medium   |

---

## Open Questions

- [ ] **Locale cookie scope**: Should it be `httpOnly` (server-only read) or client-accessible? → Current plan uses client-writable cookie + `router.refresh()`. If `httpOnly` is required, locale write must go through a Server Action.
- [ ] **`/dashboard` route**: The callback handler redirects to `/dashboard` — does this route exist yet? If not, it must return a 200 or the post-login flow will hit a 404.
- [ ] **`NEXT_PUBLIC_SITE_URL`**: Hardcoded per environment (`.env.local`, `.env.production`) or runtime-detected via `headers().get('host')`? Affects OAuth redirect URL registered in Supabase dashboard.
