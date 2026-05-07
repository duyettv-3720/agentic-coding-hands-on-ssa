# Design Style: Login

**Frame ID**: `GzbNeVGJHz`
**Frame Name**: `Login`
**Figma File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-05-07

---

## Design Tokens

### Colors

| Token Name               | Value                   | Usage                                |
| ------------------------ | ----------------------- | ------------------------------------ |
| `--color-bg-primary`     | `#00101A`               | Page background, gradient stops      |
| `--color-bg-header`      | `rgba(11, 15, 18, 0.8)` | Header background (semi-transparent) |
| `--color-border-divider` | `#2E3940`               | Footer top border                    |
| `--color-cta-yellow`     | `#FFEA9E`               | Login button background              |
| `--color-text-primary`   | `#FFFFFF`               | All text on dark background          |
| `--color-text-on-yellow` | `#00101A`               | Button label text                    |
| `--color-flag-vn-red`    | `#DA251D`               | Vietnam flag background              |
| `--color-flag-vn-star`   | `#FFFF00`               | Vietnam flag star                    |
| `--color-flag-uk-blue`   | `#012169`               | UK flag background                   |

### Typography

| Token Name            | Font Family           | Size | Weight     | Line Height | Letter Spacing | Usage                        |
| --------------------- | --------------------- | ---- | ---------- | ----------- | -------------- | ---------------------------- |
| `--text-tagline`      | Montserrat            | 20px | 700 (Bold) | 40px        | 0.5px          | [B.2] Tagline text           |
| `--text-button-login` | Montserrat            | 22px | 700 (Bold) | 28px        | 0px            | [B.3] Login button label     |
| `--text-locale`       | Montserrat            | 16px | 700 (Bold) | 24px        | 0.15px         | [A.2] Language selector text |
| `--text-copyright`    | Montserrat Alternates | 16px | 700 (Bold) | 24px        | 0%             | [D] Footer copyright         |

### Spacing

| Token Name            | Value   | Usage                                           |
| --------------------- | ------- | ----------------------------------------------- |
| `--spacing-page-x`    | `144px` | Page horizontal padding (header, cover content) |
| `--spacing-footer-x`  | `90px`  | Footer horizontal padding                       |
| `--spacing-header-y`  | `12px`  | Header vertical padding                         |
| `--spacing-cover-y`   | `96px`  | Cover content vertical padding                  |
| `--spacing-cover-gap` | `120px` | Gap between B.1 logo and text group             |
| `--spacing-text-gap`  | `24px`  | Gap between tagline and button                  |
| `--spacing-btn-px`    | `24px`  | Button horizontal padding                       |
| `--spacing-btn-py`    | `16px`  | Button vertical padding                         |

### Border & Radius

| Token Name          | Value               | Usage                          |
| ------------------- | ------------------- | ------------------------------ |
| `--radius-btn`      | `8px`               | [B.3] Login button             |
| `--radius-lang-btn` | `4px`               | [A.2] Language selector button |
| `--border-footer`   | `1px solid #2E3940` | [D] Footer top border          |

---

## Layout Specifications

### Global Frame

| Property   | Value                               |
| ---------- | ----------------------------------- |
| Width      | `1440px`                            |
| Height     | `1024px`                            |
| Background | `#00101A`                           |
| Layout     | Absolute positioning for all layers |

### Layer Stack (bottom → top)

```
z-index stack (lowest → highest):
[C]  KeyVisual background image     (absolute, x:0 y:2, 1441×1022px)
[Ov1] Left dark gradient            (absolute, x:1 y:0, 1442×1024px)
[Ov2] Bottom dark gradient          (absolute, x:0 y:138, 1440×1093px)
[B]  Cover content                  (absolute, x:0 y:88, 1440×845px)
[A]  Header                         (absolute, x:0 y:0, 1440×80px)
[D]  Footer                         (absolute, x:0 y:933, 1440×91px)
```

### ASCII Layout

```
┌──────────────────────────────────────────────────────────── 1440px ──┐
│ [A] Header  h=80px  bg=rgba(11,15,18,0.8)  px=144px                  │
│ ┌─ Logo 52×48px ──────────────────────── Lang 108×56px ────────────┐ │
│ └──────────────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────┤
│                                                                        │
│ [C] KeyVisual (bg image, full bleed, right-heavy)                      │
│ [Ov1] gradient left→transparent (covers left 25%)                      │
│ [Ov2] gradient bottom→transparent (covers bottom ~50%)                 │
│                                                                        │
│ [B] Cover Content  py=96px  px=144px                                   │
│ ┌────────────────────────────────────────────────────────────────────┐ │
│ │ [B.1] ROOT FURTHER logo   451×200px                                │ │
│ │                           (y=288 from top of screen)               │ │
│ │                                                                    │ │
│ │ [B.2] Tagline text        480×80px  Montserrat Bold 20px           │ │
│ │        "Bắt đầu hành trình..." (y=568)                             │ │
│ │                                                                    │ │
│ │ [B.3] Login Button        305×60px  bg=#FFEA9E  r=8px (y=672)     │ │
│ │        [Label 225px] [Google icon 24×24px]                         │ │
│ └────────────────────────────────────────────────────────────────────┘ │
│                                                                        │
├──────────────────────────────────────────────────────────────────────┤
│ [D] Footer  py=40px  px=90px  border-top=1px #2E3940                  │
│                "Bản quyền thuộc về Sun* © 2025"                        │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### [A] Header

| Property        | Value                   | CSS                                        |
| --------------- | ----------------------- | ------------------------------------------ |
| **Node ID**     | `662:14391`             | —                                          |
| position        | absolute, top: 0        | `position: absolute; top: 0; left: 0`      |
| width           | 1440px                  | `width: 100%`                              |
| height          | 80px                    | `height: 80px`                             |
| background      | `rgba(11, 15, 18, 0.8)` | `background-color: var(--color-bg-header)` |
| display         | flex                    | `display: flex`                            |
| flex-direction  | row                     | `flex-direction: row`                      |
| justify-content | space-between           | `justify-content: space-between`           |
| align-items     | center                  | `align-items: center`                      |
| padding         | 12px 144px              | `padding: 12px var(--spacing-page-x)`      |
| gap             | 238px                   | `gap: 238px`                               |

---

### [A.1] Logo

| Property    | Value                   | CSS                    |
| ----------- | ----------------------- | ---------------------- |
| **Node ID** | `I662:14391;186:2166`   | —                      |
| width       | 52px                    | `width: 52px`          |
| height      | 48px                    | `height: 48px`         |
| object-fit  | cover                   | `object-fit: cover`    |
| cursor      | default (not clickable) | `pointer-events: none` |
| asset       | `/login/icons/logo.png` | —                      |

---

### [A.2] Language Selector Button

| Property             | Value                 | CSS                                     |
| -------------------- | --------------------- | --------------------------------------- |
| **Node ID**          | `I662:14391;186:1601` | —                                       |
| width                | 108px                 | `width: 108px`                          |
| height               | 56px                  | `height: 56px`                          |
| padding              | 16px                  | `padding: 16px`                         |
| border-radius        | 4px                   | `border-radius: var(--radius-lang-btn)` |
| display              | flex                  | `display: flex`                         |
| flex-direction       | row                   | `flex-direction: row`                   |
| align-items          | center                | `align-items: center`                   |
| gap (flag+text)      | 4px                   | `gap: 4px`                              |
| cursor               | pointer               | `cursor: pointer`                       |
| background (default) | transparent           | `background: transparent`               |

**Flag icon:**

| Property | Value                                  |
| -------- | -------------------------------------- |
| VN asset | `/login/icons/flag-vn.png`             |
| EN asset | `/login/icons/flag-en.svg`             |
| size     | 24×24px container, 20×15px actual flag |

**Locale text:**

| Property       | Value      | CSS                                     |
| -------------- | ---------- | --------------------------------------- |
| font-family    | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-weight    | 700        | `font-weight: 700`                      |
| font-size      | 16px       | `font-size: 16px`                       |
| line-height    | 24px       | `line-height: 24px`                     |
| letter-spacing | 0.15px     | `letter-spacing: 0.15px`                |
| color          | `#FFFFFF`  | `color: var(--color-text-primary)`      |
| width          | 25px       | `width: 25px`                           |

**Chevron icon:**

| Property | Value                           |
| -------- | ------------------------------- |
| asset    | `/login/icons/chevron-down.png` |
| size     | 24×24px                         |
| color    | white                           |

**States:**

| State                         | Changes                              |
| ----------------------------- | ------------------------------------ |
| Hover                         | `background: rgba(255,255,255,0.08)` |
| Active / Selected option open | `background: rgba(255,255,255,0.12)` |

---

### [B.1] ROOT FURTHER Key Visual Logo

| Property     | Value                                 | CSS                      |
| ------------ | ------------------------------------- | ------------------------ |
| **Node ID**  | `2939:9548`                           | —                        |
| width        | 451px                                 | `width: 451px`           |
| height       | 200px                                 | `height: 200px`          |
| aspect-ratio | 115/51                                | `aspect-ratio: 115 / 51` |
| object-fit   | cover                                 | `object-fit: cover`      |
| asset        | `/login/images/root-further-logo.png` | —                        |

---

### [B.2] Tagline Text

| Property       | Value       | CSS                                     |
| -------------- | ----------- | --------------------------------------- |
| **Node ID**    | `662:14753` | —                                       |
| width          | 480px       | `width: 480px`                          |
| height         | 80px        | `height: 80px`                          |
| font-family    | Montserrat  | `font-family: 'Montserrat', sans-serif` |
| font-weight    | 700         | `font-weight: 700`                      |
| font-size      | 20px        | `font-size: 20px`                       |
| line-height    | 40px        | `line-height: 40px`                     |
| letter-spacing | 0.5px       | `letter-spacing: 0.5px`                 |
| color          | `#FFFFFF`   | `color: var(--color-text-primary)`      |
| text-align     | left        | `text-align: left`                      |
| padding-left   | 16px        | `padding-left: 16px` (parent frame)     |

---

### [B.3] Login Button

| Property        | Value       | CSS                                                    |
| --------------- | ----------- | ------------------------------------------------------ |
| **Node ID**     | `662:14425` | —                                                      |
| width           | 305px       | `width: 305px`                                         |
| height          | 60px        | `height: 60px`                                         |
| padding         | 16px 24px   | `padding: var(--spacing-btn-py) var(--spacing-btn-px)` |
| background      | `#FFEA9E`   | `background-color: var(--color-cta-yellow)`            |
| border-radius   | 8px         | `border-radius: var(--radius-btn)`                     |
| border          | none        | `border: none`                                         |
| display         | flex        | `display: flex`                                        |
| flex-direction  | row         | `flex-direction: row`                                  |
| align-items     | center      | `align-items: center`                                  |
| justify-content | flex-start  | `justify-content: flex-start`                          |
| gap             | 8px         | `gap: 8px`                                             |
| cursor          | pointer     | `cursor: pointer`                                      |

**Label:**

| Property       | Value               | CSS                                     |
| -------------- | ------------------- | --------------------------------------- |
| text           | `LOGIN With Google` | —                                       |
| font-family    | Montserrat          | `font-family: 'Montserrat', sans-serif` |
| font-weight    | 700                 | `font-weight: 700`                      |
| font-size      | 22px                | `font-size: 22px`                       |
| line-height    | 28px                | `line-height: 28px`                     |
| letter-spacing | 0px                 | `letter-spacing: 0`                     |
| color          | `#00101A`           | `color: var(--color-text-on-yellow)`    |
| text-align     | center              | `text-align: center`                    |
| width          | 225px               | `width: 225px`                          |

**Google Icon:**

| Property | Value                     |
| -------- | ------------------------- |
| asset    | `/login/icons/google.png` |
| size     | 24×24px                   |

**States:**

| State    | Changes                                                                          |
| -------- | -------------------------------------------------------------------------------- |
| Hover    | `background: #FFE070` (slightly darker yellow)                                   |
| Active   | `background: #FFD84D`                                                            |
| Loading  | Disabled, reduced opacity `0.7`, show spinner (replace Google icon with spinner) |
| Disabled | `opacity: 0.7`, `cursor: not-allowed`, `pointer-events: none`                    |
| Focus    | `outline: 2px solid #FFEA9E`, `outline-offset: 2px`                              |

---

### [C] Key Visual Background

| Property            | Value                               | CSS                                      |
| ------------------- | ----------------------------------- | ---------------------------------------- |
| **Node ID**         | `662:14389`                         | —                                        |
| position            | absolute                            | `position: absolute; top: 2px; left: 0`  |
| width               | 1441px                              | `width: 100%`                            |
| height              | 1022px                              | `height: 100%`                           |
| background-size     | cover                               | `background-size: cover`                 |
| background-repeat   | no-repeat                           | `background-repeat: no-repeat`           |
| background-position | `-440px -217.975px`                 | `background-position: -440px -217.975px` |
| aspect-ratio        | 141/100                             | `aspect-ratio: 141 / 100`                |
| asset               | `/login/images/hero-background.png` | —                                        |

---

### [Overlay 1] Left Gradient

| Property       | Value             | CSS                                                                                    |
| -------------- | ----------------- | -------------------------------------------------------------------------------------- |
| **Node ID**    | `662:14392`       | —                                                                                      |
| position       | absolute, x:1 y:0 | `position: absolute; top: 0; left: 0`                                                  |
| width          | 1442px            | `width: 100%`                                                                          |
| height         | 1024px            | `height: 100%`                                                                         |
| background     | gradient          | `background: linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` |
| pointer-events | none              | `pointer-events: none`                                                                 |

---

### [Overlay 2] Bottom Gradient

| Property       | Value               | CSS                                                                         |
| -------------- | ------------------- | --------------------------------------------------------------------------- |
| **Node ID**    | `662:14390`         | —                                                                           |
| position       | absolute, x:0 y:138 | `position: absolute; top: 138px; left: 0`                                   |
| width          | 1440px              | `width: 100%`                                                               |
| height         | 1093px              | `height: 1093px`                                                            |
| background     | gradient            | `background: linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` |
| pointer-events | none                | `pointer-events: none`                                                      |

---

### [D] Footer

| Property        | Value               | CSS                                      |
| --------------- | ------------------- | ---------------------------------------- |
| **Node ID**     | `662:14447`         | —                                        |
| position        | absolute, y:933     | `position: absolute; bottom: 0; left: 0` |
| width           | 1440px              | `width: 100%`                            |
| padding         | 40px 90px           | `padding: 40px var(--spacing-footer-x)`  |
| border-top      | `1px solid #2E3940` | `border-top: var(--border-footer)`       |
| display         | flex                | `display: flex`                          |
| flex-direction  | row                 | `flex-direction: row`                    |
| justify-content | space-between       | `justify-content: space-between`         |
| align-items     | center              | `align-items: center`                    |

**Copyright Text:**

| Property    | Value                            | CSS                                                |
| ----------- | -------------------------------- | -------------------------------------------------- |
| text        | `Bản quyền thuộc về Sun* © 2025` | —                                                  |
| font-family | Montserrat Alternates            | `font-family: 'Montserrat Alternates', sans-serif` |
| font-weight | 700                              | `font-weight: 700`                                 |
| font-size   | 16px                             | `font-size: 16px`                                  |
| line-height | 24px                             | `line-height: 24px`                                |
| color       | `#FFFFFF`                        | `color: var(--color-text-primary)`                 |

---

## Assets Manifest

> Assets are located in `/public/login/`.
> Figma File Key: `9ypp4enmFmdK3YAFJLIu6C`

```
public/login/
├── images/
│   ├── hero-background.png             # [C] Full-page abstract background illustration
│   └── root-further-logo.png           # [B.1] "ROOT FURTHER" typographic lockup
└── icons/
    ├── flag-vn.png                     # [A.2] Vietnam flag icon
    ├── flag-en.svg                     # [A.2] UK (Union Jack) flag icon
    ├── chevron-down.png                # [A.2] Dropdown chevron arrow
    ├── google.png                      # [B.3] Google "G" color logo
    └── logo.png                        # [A.1] Sun Annual Awards logo
```

| File                           | Figma Node ID                           | Format | Dimensions  | Public URL                            |
| ------------------------------ | --------------------------------------- | ------ | ----------- | ------------------------------------- |
| `images/hero-background.png`   | `662:14389`                             | PNG    | 1441×1022px | `/login/images/hero-background.png`   |
| `icons/logo.png`               | `I662:14391;178:1033;178:1030`          | PNG    | 52×48px     | `/login/icons/logo.png`               |
| `images/root-further-logo.png` | `2939:9548`                             | PNG    | 451×200px   | `/login/images/root-further-logo.png` |
| `icons/flag-vn.png`            | `I662:14391;186:1696;186:1821;186:1709` | PNG    | 24×24px     | `/login/icons/flag-vn.png`            |
| `icons/flag-en.svg`            | _(new asset)_                           | SVG    | 24×24px     | `/login/icons/flag-en.svg`            |
| `icons/chevron-down.png`       | `I662:14391;186:1696;186:1821;186:1441` | PNG    | 24×24px     | `/login/icons/chevron-down.png`       |
| `icons/google.png`             | `I662:14426;186:1766`                   | PNG    | 24×24px     | `/login/icons/google.png`             |

---

## CSS Variables (globals.css)

Add the following to `app/globals.css`:

```css
:root {
  /* Login Screen — Colors */
  --color-bg-primary: #00101a;
  --color-bg-header: rgba(11, 15, 18, 0.8);
  --color-border-divider: #2e3940;
  --color-cta-yellow: #ffea9e;
  --color-text-primary: #ffffff;
  --color-text-on-yellow: #00101a;

  /* Login Screen — Spacing */
  --spacing-page-x: 144px;
  --spacing-footer-x: 90px;
  --spacing-header-y: 12px;
  --spacing-cover-y: 96px;
  --spacing-cover-gap: 120px;
  --spacing-btn-px: 24px;
  --spacing-btn-py: 16px;

  /* Login Screen — Border Radius */
  --radius-btn: 8px;
  --radius-lang-btn: 4px;

  /* Login Screen — Borders */
  --border-footer: 1px solid #2e3940;
}
```

---

## Tailwind Mapping

| Design Element    | Tailwind Classes                                                                    |
| ----------------- | ----------------------------------------------------------------------------------- |
| Page background   | `bg-[#00101A]`                                                                      |
| Header background | `bg-[rgba(11,15,18,0.8)]`                                                           |
| Header layout     | `flex flex-row justify-between items-center px-36 py-3 h-20`                        |
| Login button      | `flex flex-row items-center gap-2 px-6 py-4 rounded-lg bg-[#FFEA9E] cursor-pointer` |
| Button label      | `font-bold text-[22px] leading-7 text-[#00101A]`                                    |
| Tagline text      | `font-bold text-[20px] leading-[40px] tracking-[0.5px] text-white`                  |
| Footer border     | `border-t border-[#2E3940]`                                                         |
| Left gradient     | `bg-gradient-to-r from-[#00101A] from-[25%] to-transparent`                         |
| Bottom gradient   | `bg-gradient-to-t from-[#00101A] from-[22%] to-transparent`                         |

---

## Responsive Breakpoints

| Breakpoint | Width            | Behavior                                                    |
| ---------- | ---------------- | ----------------------------------------------------------- |
| Desktop    | `≥ 1280px`       | Full design as specified                                    |
| Tablet     | `768px – 1279px` | `--spacing-page-x: 48px`, scale B.1 logo, full-width button |
| Mobile     | `< 768px`        | Stack layout, full-width button, reduced font sizes         |
