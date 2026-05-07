# my-app Constitution

## Core Principles

### I. Clean Code & Single Responsibility

- Mỗi file/module chỉ có một trách nhiệm duy nhất.
- Hàm ngắn gọn, tên biến/hàm mô tả rõ ý nghĩa, tránh magic numbers/strings.
- 2-space indentation, ~100 ký tự mỗi dòng, single quotes cho strings.
- Xóa dead code, console.log, và TODO comments trước khi merge.

### II. Architecture: Next.js App Router + Supabase

- **Cấu trúc thư mục**:
  ```
  app/                    # Next.js App Router pages & layouts
  components/             # Shared UI components (PascalCase)
  lib/                    # Utilities, helpers, constants
  lib/supabase/           # Supabase client setup (server & browser)
  services/               # Business logic layer
  types/                  # TypeScript types & interfaces
  hooks/                  # Custom React hooks
  public/assets/          # Static assets (kebab-case filenames)
  ```
- **Naming**: PascalCase cho React components (`UserCard.tsx`), kebab-case cho modules (`user-service.ts`).
- **Controllers (Route Handlers) phải thin** — chỉ xử lý HTTP I/O, delegate logic xuống services.
- **Services** chứa business logic, không phụ thuộc vào framework types.

### III. Supabase Best Practices

- Dùng **server-side Supabase client** (`createServerClient`) trong Server Components, Route Handlers và Server Actions.
- Dùng **browser client** (`createBrowserClient`) chỉ trong Client Components.
- **KHÔNG** expose `service_role` key ra phía client — chỉ dùng `anon` key ở browser.
- Luôn bật **Row Level Security (RLS)** trên mọi bảng; không tắt RLS để tiện lợi.
- Validate dữ liệu đầu vào trước khi gửi lên Supabase.
- Xử lý lỗi từ Supabase rõ ràng — không bỏ qua `error` object.

### IV. TypeScript Strict Mode (NON-NEGOTIABLE)

- `strict: true` trong `tsconfig.json` — không được tắt bất kỳ strict flag nào.
- Không dùng `any`; dùng `unknown` và narrowing khi cần.
- Định nghĩa types/interfaces cho mọi data shape (đặc biệt Supabase responses).
- Dùng `@Exclude()` hoặc DTO pattern để không leak sensitive fields (passwords, tokens) ra response.

### V. Security — OWASP Secure Coding

- **Input Validation**: Validate & sanitize tất cả user input ở server (dùng Zod hoặc tương đương).
- **Authentication**: Dùng Supabase Auth; không tự implement auth logic. Kiểm tra session trong middleware.
- **Authorization**: Enforce RLS trên Supabase; kiểm tra quyền trong service layer trước khi truy vấn.
- **XSS**: Không dùng `dangerouslySetInnerHTML`; escape output đúng cách.
- **CSRF**: Dùng Next.js Server Actions hoặc kiểm tra `Origin`/`Referer` header trong route handlers.
- **Sensitive Data**: Không log sensitive data (passwords, tokens, PII). Dùng `.env.local` và không commit secrets.
- **Dependencies**: Audit dependencies định kỳ (`npm audit`); tránh outdated packages có CVE.

### VI. UI & Responsive Web Design

- **Design System**: Dùng Tailwind CSS v4 với CSS variables làm design tokens (định nghĩa trong `app/globals.css`).
- **Không hard-code** màu sắc, spacing, font-size — luôn dùng Tailwind utility classes hoặc CSS variables.
- **Mobile-first**: Implement responsive trước cho mobile, sau đó override cho tablet/desktop.
- **Accessibility (a11y)**: Dùng semantic HTML, ARIA labels, đảm bảo keyboard navigation hoạt động.
- Asset filenames dùng kebab-case, đặt trong `public/assets/{group}/{icons|images|logos}/`.

### VII. Navigation — No Guesswork

- **TUYỆT ĐỐI KHÔNG** tự đoán URLs. Mọi `href` và navigation phải dựa trên `SCREENFLOW.md` hoặc spec tài liệu.
- Centralize routes trong một file constants (ví dụ `lib/routes.ts`).
- Dùng Next.js `<Link>` cho client-side navigation; không dùng `<a>` cho internal links.

### VIII. Test-First Mindset

- Viết unit tests cho business logic trong services.
- Viết integration tests cho API routes quan trọng.
- E2E tests với Playwright cho critical user flows.
- Minimum coverage: 70% cho services, 50% overall.

## Development Workflow

### Branch Strategy

- `main` — production-ready code
- `develop` — integration branch
- Feature branches: `feature/{ticket-id}-short-description`
- Bugfix: `fix/{ticket-id}-short-description`

### Code Review Checklist

- [ ] Không có `any` type
- [ ] RLS enabled cho Supabase tables mới
- [ ] Input validation với Zod
- [ ] Không có hardcoded secrets/credentials
- [ ] Responsive & accessible UI
- [ ] Tests đã pass

### Commit Convention (Conventional Commits)

```
feat: add user profile page
fix: correct RLS policy for posts table
chore: upgrade supabase-js to latest
```

## Tech Stack

| Layer      | Technology                             |
| ---------- | -------------------------------------- |
| Framework  | Next.js 16 (App Router)                |
| Language   | TypeScript 5 (strict)                  |
| Styling    | Tailwind CSS v4                        |
| Backend/DB | Supabase (PostgreSQL + Auth + Storage) |
| Validation | Zod                                    |
| Testing    | Vitest + Playwright                    |

## Governance

- Constitution này là nguồn sự thật tối cao về coding standards.
- Mọi PR/review phải verify compliance với constitution này.
- Sửa đổi constitution cần: tạo issue thảo luận → approval từ team → cập nhật tài liệu → thông báo toàn team.
- Tham khảo `.momorph/guidelines/frontend.md` và `.momorph/guidelines/backend.md` cho chi tiết từng layer.

**Version**: 1.0.0 | **Ratified**: 2026-05-07 | **Last Amended**: 2026-05-07
