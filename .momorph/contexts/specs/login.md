# Screen: Login

## Screen Info

| Property           | Value                    |
| ------------------ | ------------------------ |
| **Figma Frame ID** | `GzbNeVGJHz`             |
| **Figma File Key** | `9ypp4enmFmdK3YAFJLIu6C` |
| **Screen Name**    | Login                    |
| **Status**         | reviewed                 |
| **Last Updated**   | 2026-05-07               |

---

## Description

Full-screen login page for the **Sun Annual Awards (SAA) 2025** application branded under "Root Further". The page uses a dramatic, dark-themed design with a colorful abstract background illustration. The only authentication method exposed is **Login with Google** (OAuth). There is no email/password form.

---

## Visual Overview

```
┌──────────────────────────────────────────────────────────────────┐
│  [A] HEADER  (dark semi-transparent bar, full width, h=80px)     │
│  [A.1] Logo (left, 52×48px)          [A.2] VN 🇻🇳 ▾ (right)     │
├──────────────────────────────────────────────────────────────────┤
│                                                                    │
│  [C] BACKGROUND — full-screen abstract colorful illustration       │
│      (right-aligned, warm tones: orange, green, yellow, purple)   │
│                                                                    │
│  [Overlay] Left-to-right dark gradient (#00101A → transparent)    │
│  [Overlay] Bottom-to-top dark gradient (#00101A → transparent)    │
│                                                                    │
│  [B] COVER CONTENT — left-aligned, vertical stack                 │
│    [B.1] "ROOT FURTHER" logo image (451×200px)                    │
│    [B.2] Tagline text (2 lines)                                   │
│    [B.3] "LOGIN With Google 🅖" button (yellow, 305×60px)         │
│                                                                    │
├──────────────────────────────────────────────────────────────────┤
│  [D] FOOTER — 1px top border, copyright text centered            │
└──────────────────────────────────────────────────────────────────┘
```

---

## UI Specification

### Global Frame

| Property         | Value                            |
| ---------------- | -------------------------------- |
| Width            | `1440px`                         |
| Height           | `1024px`                         |
| Background color | `#00101A` (`rgba(0, 16, 26, 1)`) |

---

### [C] Key Visual — Background Illustration

| Property                | Value                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Node ID**             | `662:14388`                                                                                                                                                                                                                                                                                                                                                  |
| **Type**                | Image (RECTANGLE inside GROUP)                                                                                                                                                                                                                                                                                                                               |
| **Position**            | `x: 0, y: 2` (absolute, behind all layers)                                                                                                                                                                                                                                                                                                                   |
| **Size**                | `1441 × 1022px`                                                                                                                                                                                                                                                                                                                                              |
| **Asset**               | `MM_MEDIA_Keyvisual` — abstract colorful wave illustration                                                                                                                                                                                                                                                                                                   |
| **Object fit**          | `background-size: cover`, no-repeat                                                                                                                                                                                                                                                                                                                          |
| **Background position** | `-440px -217.975px` (image slightly offset to align composition)                                                                                                                                                                                                                                                                                             |
| **Aspect ratio**        | `141/100`                                                                                                                                                                                                                                                                                                                                                    |
| **Description**         | Large abstract painting-style artwork with flowing curved shapes in warm/cool tones: orange, golden-yellow, deep green, dark purple, dark teal on a near-black background. Black sketch lines over the color shapes give it a distinctive style. The illustration occupies the entire right side prominently and fades into the dark background on the left. |

---

### [Overlay 1] Left Gradient

| Property       | Value                                                                      |
| -------------- | -------------------------------------------------------------------------- |
| **Node ID**    | `662:14392`                                                                |
| **Type**       | RECTANGLE                                                                  |
| **Position**   | `x: 1, y: 0`                                                               |
| **Size**       | `1442 × 1024px`                                                            |
| **Background** | `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` |
| **Purpose**    | Ensures the left content area is readable against the colorful background  |

---

### [Overlay 2] Bottom Gradient

| Property       | Value                                                             |
| -------------- | ----------------------------------------------------------------- |
| **Node ID**    | `662:14390`                                                       |
| **Type**       | RECTANGLE                                                         |
| **Position**   | `x: 0, y: 138`                                                    |
| **Size**       | `1440 × 1093px`                                                   |
| **Background** | `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)`   |
| **Purpose**    | Fades the bottom of the illustration to dark to blend into footer |

---

### [A] Header

| Property       | Value                                                               |
| -------------- | ------------------------------------------------------------------- |
| **Node ID**    | `662:14391`                                                         |
| **Type**       | INSTANCE (Header component)                                         |
| **Position**   | `x: 0, y: 0`                                                        |
| **Size**       | `1440 × 80px`                                                       |
| **Background** | `rgba(11, 15, 18, 0.8)` — semi-transparent dark                     |
| **Layout**     | `flex-row`, `justify-content: space-between`, `align-items: center` |
| **Padding**    | `12px 144px`                                                        |
| **Gap**        | `238px`                                                             |

#### [A.1] Logo

| Property        | Value                                                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Node ID**     | `I662:14391;186:2166`                                                                                                                     |
| **Position**    | `x: 144, y: 12` (within screen)                                                                                                           |
| **Size**        | `52 × 56px` (container), inner logo image `52 × 48px`                                                                                     |
| **Asset**       | `MM_MEDIA_Logo` — Sun Annual Awards logo                                                                                                  |
| **Object fit**  | `cover`, centered                                                                                                                         |
| **Description** | The Sun Annual Awards brand logo. Small square-ish logo image positioned at the far left of the header. **Display only — not clickable.** |

#### [A.2] Language Selector

| Property                          | Value                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Node ID**                       | `I662:14391;186:1601`                                                                                                                                                                                                                                                                                                                                        |
| **Position**                      | `x: 1188, y: 12` (within screen)                                                                                                                                                                                                                                                                                                                             |
| **Size**                          | `108 × 56px`                                                                                                                                                                                                                                                                                                                                                 |
| **Layout**                        | `flex-row`, `align-items: center`                                                                                                                                                                                                                                                                                                                            |
| **Inner button**                  | `108 × 56px`, `padding: 16px`, `border-radius: 4px`                                                                                                                                                                                                                                                                                                          |
| **Contents**                      | Flag icon (24×24px) + locale text ("VN" or "EN") + dropdown chevron icon (24×24px)                                                                                                                                                                                                                                                                           |
| **Default locale**                | Vietnamese (`VN`) — shown on initial render                                                                                                                                                                                                                                                                                                                  |
| **Flag icon (VN)**                | `MM_MEDIA_VN` — Vietnam flag, 20×15px actual flag inside 24×24px wrapper. Red background (`#DA251D`) with a centered five-pointed yellow star (`#FFFF00`).                                                                                                                                                                                                   |
| **Flag icon (EN)**                | `MM_MEDIA_EN` — United Kingdom flag (Union Jack), 20×15px inside 24×24px wrapper. Deep blue background (`#012169`); white diagonal saltire (St Andrew's cross) spanning full flag; red diagonal cross (St Patrick's cross) outlined in white, overlaid on the saltire; bold red vertical + horizontal cross (St George's cross) centered, outlined in white. |
| **Locale text**                   | Font: Montserrat Bold, 16px, line-height 24px, letter-spacing 0.15px, color `#FFFFFF`. Displays `VN` when Vietnamese is active, `EN` when English is active. Width: `25px`.                                                                                                                                                                                  |
| **Chevron icon**                  | `MM_MEDIA_Down` — 24×24px down arrow icon, white                                                                                                                                                                                                                                                                                                             |
| **Gap between flag+text**         | `4px`                                                                                                                                                                                                                                                                                                                                                        |
| **Gap between group and chevron** | within 16px button padding                                                                                                                                                                                                                                                                                                                                   |
| **Dropdown options**              | Option 1: 🇻🇳 Vietnam flag + "VN" · Option 2: 🇬🇧 UK flag + "EN"                                                                                                                                                                                                                                                                                               |
| **Description**                   | A compact language switcher button displaying the active locale. Clicking opens a dropdown with two options: Vietnamese (VN) and English (EN). Selecting an option updates the flag icon + label text and switches the app locale.                                                                                                                           |

---

### [B] Cover Content Section

| Property        | Value                                                                    |
| --------------- | ------------------------------------------------------------------------ |
| **Node ID**     | `662:14393`                                                              |
| **Type**        | FRAME                                                                    |
| **Position**    | `x: 0, y: 88`                                                            |
| **Size**        | `1440 × 845px`                                                           |
| **Layout**      | `flex-column`, `gap: 120px`                                              |
| **Padding**     | `96px 144px`                                                             |
| **Background**  | None (transparent, overlays on top of background layers)                 |
| **Description** | Main content container. All visible text and CTA are here, left-aligned. |

#### [B.1] "Root Further" Key Visual Logo

| Property         | Value                                                                                                                                                                                                                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Node ID**      | `2939:9548`                                                                                                                                                                                                                                                                                                        |
| **Type**         | RECTANGLE (image)                                                                                                                                                                                                                                                                                                  |
| **Position**     | `x: 144, y: 288` (within screen)                                                                                                                                                                                                                                                                                   |
| **Size**         | `451 × 200px`                                                                                                                                                                                                                                                                                                      |
| **Asset**        | `MM_MEDIA_Root Further Logo` — typographic logo image                                                                                                                                                                                                                                                              |
| **Object fit**   | `cover`, centered                                                                                                                                                                                                                                                                                                  |
| **Aspect ratio** | `115/51`                                                                                                                                                                                                                                                                                                           |
| **Description**  | Large bold typographic lockup displaying "ROOT FURTHER" in two lines. Custom uppercase serif/sans lettering in white. The "O" in "ROOT" has a circular cutout design. The "H" in "FURTHER" is stylized as two vertical bars with a horizontal bar resembling a crosshair. This is an image asset, not actual text. |

#### [B.2] Tagline Text

| Property                   | Value                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Node ID**                | `662:14753`                                                                                                  |
| **Position**               | `x: 160, y: 568` (within screen)                                                                             |
| **Size**                   | `480 × 80px`                                                                                                 |
| **Font**                   | Montserrat Bold                                                                                              |
| **Font size**              | `20px`                                                                                                       |
| **Line height**            | `40px`                                                                                                       |
| **Letter spacing**         | `0.5px`                                                                                                      |
| **Color**                  | `#FFFFFF` (`rgba(255, 255, 255, 1)`)                                                                         |
| **Text align**             | Left                                                                                                         |
| **Text content**           | Line 1: `Bắt đầu hành trình của bạn cùng SAA 2025.` <br> Line 2: `Đăng nhập để khám phá!`                    |
| **Container padding-left** | `16px` (parent frame)                                                                                        |
| **Description**            | Two-line motivational tagline inviting users to log in. White bold text on the dark left side of the screen. |

#### [B.3] Login Button

| Property          | Value                                                                        |
| ----------------- | ---------------------------------------------------------------------------- |
| **Node ID**       | `662:14425`                                                                  |
| **Type**          | FRAME → Button INSTANCE                                                      |
| **Position**      | `x: 160, y: 672` (within screen)                                             |
| **Size**          | `305 × 60px`                                                                 |
| **Background**    | `#FFEA9E` (`rgba(255, 234, 158, 1)`) — warm golden yellow                    |
| **Border radius** | `8px`                                                                        |
| **Padding**       | `16px 24px`                                                                  |
| **Layout**        | `flex-row`, `align-items: center`, `justify-content: flex-start`, `gap: 8px` |
| **Contents**      | Text label + Google icon                                                     |

**Button Label:**

| Property           | Value                                                         |
| ------------------ | ------------------------------------------------------------- |
| **Node ID**        | `I662:14426;186:1568`                                         |
| **Text**           | `LOGIN With Google ` (trailing space before icon)             |
| **Font**           | Montserrat Bold                                               |
| **Font size**      | `22px`                                                        |
| **Line height**    | `28px`                                                        |
| **Letter spacing** | `0px`                                                         |
| **Color**          | `#00101A` (`rgba(0, 16, 26, 1)`) — very dark navy, near-black |
| **Text align**     | Center                                                        |
| **Width**          | `225px`                                                       |

**Google Icon:**

| Property     | Value                                          |
| ------------ | ---------------------------------------------- |
| **Node ID**  | `I662:14426;186:1766`                          |
| **Asset**    | `MM_MEDIA_Google` — Google "G" multicolor logo |
| **Size**     | `24 × 24px`                                    |
| **Position** | Immediately to the right of the text label     |

---

### [D] Footer

| Property       | Value                                                               |
| -------------- | ------------------------------------------------------------------- |
| **Node ID**    | `662:14447`                                                         |
| **Type**       | INSTANCE (Footer component)                                         |
| **Position**   | `x: 0, y: 933`                                                      |
| **Size**       | `1440px` wide (height auto)                                         |
| **Border top** | `1px solid #2E3940`                                                 |
| **Padding**    | `40px 90px`                                                         |
| **Layout**     | `flex-row`, `justify-content: space-between`, `align-items: center` |

**Copyright Text:**

| Property           | Value                                          |
| ------------------ | ---------------------------------------------- |
| **Node ID**        | `I662:14447;342:1413`                          |
| **Text**           | `Bản quyền thuộc về Sun* © 2025`               |
| **Font**           | Montserrat Alternates Bold                     |
| **Font size**      | `16px`                                         |
| **Line height**    | `24px`                                         |
| **Letter spacing** | `0%`                                           |
| **Color**          | `#FFFFFF`                                      |
| **Text align**     | Center                                         |
| **Size**           | `275 × 11px`                                   |
| **Position**       | Horizontally centered within footer (`x: 582`) |

---

## Component Schema

### Component Hierarchy

```
LoginPage (1440×1024)
├── [C] KeyVisual — background image (absolute, z-index: 1, behind all)
├── [Overlay1] LeftGradient — dark gradient left-to-right (absolute)
├── [Overlay2] BottomGradient — dark gradient bottom-to-top (absolute)
├── [A] Header (absolute, top: 0)
│   ├── [A.1] Logo — image asset (left)
│   └── [A.2] LanguageSelector — flag + text + chevron (right)
├── [B] CoverContent (absolute, top: 88px)
│   ├── [B.1] KeyVisualLogo — "ROOT FURTHER" image (451×200px)
│   ├── [B.2] TaglineText — 2-line bold white text
│   └── [B.3] LoginButton — yellow CTA with Google icon
└── [D] Footer (absolute, bottom)
    └── CopyrightText
```

### Main Components

| ID  | Component        | Type              | Node ID               | Reusable |
| --- | ---------------- | ----------------- | --------------------- | -------- |
| A   | Header           | Organism (shared) | `662:14391`           | Yes      |
| A.1 | Logo             | Atom              | `I662:14391;186:2166` | Yes      |
| A.2 | LanguageSelector | Molecule          | `I662:14391;186:1601` | Yes      |
| B   | CoverContent     | Organism          | `662:14393`           | No       |
| B.1 | RootFurtherLogo  | Atom (image)      | `2939:9548`           | No       |
| B.2 | TaglineText      | Atom              | `662:14753`           | No       |
| B.3 | LoginButton      | Molecule          | `662:14425`           | Possibly |
| C   | KeyVisual        | Atom (image bg)   | `662:14388`           | No       |
| D   | Footer           | Organism (shared) | `662:14447`           | Yes      |

---

## Design Tokens Used

| Token                    | Value                   | Usage                           |
| ------------------------ | ----------------------- | ------------------------------- |
| `--color-bg-primary`     | `#00101A`               | Page background, gradient stops |
| `--color-bg-header`      | `rgba(11, 15, 18, 0.8)` | Header background               |
| `--color-border-divider` | `#2E3940`               | Footer top border               |
| `--color-cta-yellow`     | `#FFEA9E`               | Login button background         |
| `--color-text-primary`   | `#FFFFFF`               | All text on dark bg             |
| `--color-text-on-yellow` | `#00101A`               | Button label text               |
| `--font-primary`         | `Montserrat`            | Body text, button, nav          |
| `--font-display`         | `Montserrat Alternates` | Footer copyright                |

---

## Assets Required

> All assets are available in `/public/login/`. Use path `/login/{subfolder}/{filename}` in `<img>` / `next/image`.

| Asset Name                   | Node ID                                 | File                                  | Description                                    |
| ---------------------------- | --------------------------------------- | ------------------------------------- | ---------------------------------------------- |
| `MM_MEDIA_Logo`              | `I662:14391;178:1033;178:1030`          | `/login/icons/logo.png`               | Sun Annual Awards logo                         |
| `MM_MEDIA_Keyvisual`         | `662:14389`                             | `/login/images/hero-background.png`   | Abstract colorful wave background illustration |
| `MM_MEDIA_Root_Further_Logo` | `2939:9548`                             | `/login/images/root-further-logo.png` | "ROOT FURTHER" typographic lockup              |
| `MM_MEDIA_VN`                | `I662:14391;186:1696;186:1821;186:1709` | `/login/icons/flag-vn.png`            | Vietnamese flag icon (red + yellow star)       |
| `MM_MEDIA_EN`                | _(new asset)_                           | `/login/icons/flag-en.svg`            | United Kingdom flag icon (Union Jack)          |
| `MM_MEDIA_Down`              | `I662:14391;186:1696;186:1821;186:1441` | `/login/icons/chevron-down.png`       | Dropdown chevron/arrow icon                    |
| `MM_MEDIA_Google`            | `I662:14426;186:1766`                   | `/login/icons/google.png`             | Google "G" color logo                          |

---

## Responsive Notes

> This design is specified at **1440px** (desktop). Responsive breakpoints are not defined in this Figma frame. Suggested behavior:

| Breakpoint            | Behavior                                                      |
| --------------------- | ------------------------------------------------------------- |
| `≥ 1280px`            | Full design as specified                                      |
| `768–1279px` (tablet) | Reduce padding (144px → 48px), scale down B.1 logo and button |
| `< 768px` (mobile)    | Stack layout, full-width button, reduce font sizes            |

---

## Navigation Analysis

### Incoming Navigations (From)

| Source Screen | Trigger                | Condition         |
| ------------- | ---------------------- | ----------------- |
| —             | Direct URL / App entry | Not authenticated |

### Outgoing Navigations (To)

| Target Screen            | Trigger Element            | Condition     | Notes                                |
| ------------------------ | -------------------------- | ------------- | ------------------------------------ |
| Dashboard (`/dashboard`) | "LOGIN With Google" button | OAuth success | Redirect after Google OAuth callback |

### Navigation Rules

- **URL path**: `/login`
- **Auth required**: No (this IS the auth screen)
- **Redirect if already logged in**: Yes → if a valid session is detected on page load, immediately redirect to `/dashboard` before rendering the login UI
- **OAuth callback URL**: `/auth/callback` — Supabase handles the OAuth token exchange at this route

---

## User Stories & Acceptance Scenarios

### US-1: Unauthenticated user visits the app

**Given** a user is not authenticated  
**When** they navigate to the login page  
**Then** the login screen is displayed with the "LOGIN With Google" button visible

**Given** a user already has a valid session  
**When** they navigate to the login page  
**Then** they are immediately redirected to `/dashboard` without seeing the login UI

---

### US-2: User logs in with Google

**Given** the user is on the login page  
**When** they click "LOGIN With Google"  
**Then** the button enters a loading state (disabled, spinner or opacity change)  
**And** a Google OAuth consent screen is opened (redirect or popup)

**Given** the user completes Google OAuth consent  
**When** the OAuth callback succeeds  
**Then** a Supabase session is created  
**And** the user is redirected to `/dashboard`

**Given** the user dismisses or denies the Google OAuth consent  
**When** the OAuth callback returns an error  
**Then** the login page is shown again  
**And** an error message is displayed (e.g. "Login failed. Please try again.")

**Given** a network/server error occurs during OAuth  
**When** the callback route fails to exchange the token  
**Then** an error message is displayed and the button returns to its default state

---

### US-3: User switches language

**Given** the language selector shows "VN" (default)  
**When** the user clicks the language selector  
**Then** a dropdown appears with two options: VN and EN

**Given** the dropdown is open  
**When** the user selects "EN"  
**Then** the dropdown closes  
**And** the flag and label update to the UK flag + "EN"  
**And** the app locale switches to English (UI text updates accordingly)

**Given** the dropdown is open  
**When** the user presses Escape or clicks outside  
**Then** the dropdown closes without changing the locale

---

## Behavior & Interaction

| Element                            | Interaction | Behavior                                                                                                                                                                |
| ---------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[B.3] LOGIN With Google button** | Click       | Triggers Google OAuth flow. On success → redirect to `/dashboard`. On failure → show error message inline.                                                              |
| **[A.2] Language Selector**        | Click       | Opens a dropdown with two options: **VN** (🇻🇳 Vietnam) and **EN** (🇬🇧 United Kingdom). Selecting an option updates the active flag + label and switches the app locale. |
| **[A.1] Logo**                     | —           | Display only. No interaction. Not clickable.                                                                                                                            |

---

## API Specification

### Google OAuth via Supabase Auth

| Property         | Value                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------- |
| **Trigger**      | User clicks [B.3] "LOGIN With Google" button                                                  |
| **Method**       | Supabase client: `supabase.auth.signInWithOAuth({ provider: 'google' })`                      |
| **Redirect URL** | `{APP_URL}/auth/callback` (configured in Supabase dashboard + `NEXT_PUBLIC_SITE_URL` env var) |
| **Scopes**       | `openid`, `email`, `profile` (default Google OAuth scopes via Supabase)                       |
| **Flow**         | Redirect-based (full page redirect to Google, then back to `/auth/callback`)                  |

### OAuth Callback Handler

| Property           | Value                                                                                               |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| **Route**          | `GET /auth/callback`                                                                                |
| **Responsibility** | Exchange the OAuth `code` for a Supabase session using `supabase.auth.exchangeCodeForSession(code)` |
| **On success**     | Redirect user to `/dashboard`                                                                       |
| **On error**       | Redirect to `/login?error=auth_failed` and display error message                                    |
| **Implementation** | Next.js Route Handler (`app/auth/callback/route.ts`) — server-side only                             |

### Error States

| Error Code / Scenario        | User-Facing Message                                        |
| ---------------------------- | ---------------------------------------------------------- |
| OAuth denied / dismissed     | "Login was cancelled. Please try again."                   |
| Token exchange failure       | "Login failed. Please try again."                          |
| Network timeout              | "Connection error. Please check your network and retry."   |
| Supabase service unavailable | "Service temporarily unavailable. Please try again later." |

---

## State Management

### Local State

| State            | Type             | Initial Value | Description                                                                        |
| ---------------- | ---------------- | ------------- | ---------------------------------------------------------------------------------- |
| `isLoading`      | `boolean`        | `false`       | `true` while OAuth redirect is in progress; disables the login button              |
| `error`          | `string \| null` | `null`        | Set from URL param `?error=` on callback redirect failure; cleared on button click |
| `locale`         | `'VN' \| 'EN'`   | `'VN'`        | Currently selected locale; persisted in `localStorage` or cookie                   |
| `isDropdownOpen` | `boolean`        | `false`       | Controls visibility of the language selector dropdown                              |

### Global / Session State

| State        | Managed By                      | Description                                                                                     |
| ------------ | ------------------------------- | ----------------------------------------------------------------------------------------------- |
| Auth session | Supabase Auth (server + client) | Set via `exchangeCodeForSession` in callback route; accessible via `supabase.auth.getSession()` |
| User profile | Supabase Auth                   | `user.email`, `user.user_metadata.full_name`, `user.user_metadata.avatar_url` from Google       |

### Loading & Error States

| Scenario                                  | UI Behavior                                                                               |
| ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| OAuth in progress                         | Login button disabled, shows loading indicator (spinner inside button or reduced opacity) |
| Callback error (`?error=auth_failed`)     | Error banner/toast displayed below or above the button. Button re-enabled.                |
| Already authenticated (detected on mount) | Immediate redirect to `/dashboard` — login UI never renders                               |

---

## Accessibility

| Element                   | Requirement                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| [B.3] Login Button        | `role="button"`, `aria-label="Login with Google"`, focusable via Tab, activatable via Enter/Space         |
| [A.2] Language Selector   | `aria-haspopup="listbox"`, `aria-expanded` reflects open/closed state, `aria-label="Select language"`     |
| Language Dropdown Options | `role="option"`, `aria-selected` reflects active option, navigable via Up/Down arrow keys                 |
| [A.1] Logo                | `<img alt="Sun Annual Awards logo">` or `aria-label` if SVG                                               |
| Error message             | `role="alert"` or `aria-live="polite"` so screen readers announce it                                      |
| Focus trap                | When language dropdown is open, Tab cycles within dropdown; Escape closes it and returns focus to trigger |

---

## Clarification Needed

> ✅ All clarifications resolved.
