# AGENTS.md

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, shadcn/ui, React Hook Form, Zod, JWT (jose)

## Commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Format: `npm run format`

## Structure

- `src/app/` - Next.js pages and routes
- `src/modules/` - Feature modules (domain-driven)
  - `shared/ui/components/` - shadcn/ui components
  - `shared/ui/screens/` - Reusable screen components
  - `shared/ui/hooks/` - Shared hooks
  - `shared/types/` - Shared types
  - `shared/value-objects/` - Shared value objects
  - `<module>/contracts/` - Repository interfaces
  - `<module>/domain/` - Entities and value objects
  - `<module>/server/actions/` - Server actions
  - `<module>/ui/components/` - Module-specific components
  - `<module>/ui/screens/` - Module-specific screens (e.g., tables, lists)
- `src/infra/` - Infrastructure (database, repository implementations)
- `src/lib/` - Core utilities (session, action-response, zod)

## Code Style

- No semicolons, double quotes, 2-space indent
- Import order: React > Next.js > Built-ins > Third-party > `@/` > Relative
- Server Components by default, `"use client"` when needed
- Server Actions with `"use server"`

## Patterns

- `ActionResponse<TData, TErrors>` for server actions
- `cn()` utility for conditional classes
- Zod for validation with structured error parsing
- JWT sessions in HTTP-only cookies
- Barrel files (`index.ts`) for subfolders within modules (e.g., `domain/`, `ui/`), but not for the module root itself

### Data Transfer

- **Domain entities stay server-side**: Classes like value objects (`LockerId`, `Coordinates`) cannot be serialized to Client Components
- **Use DTOs for client data**: Create plain object interfaces (e.g., `LockerListItem`) in server actions when data needs to reach the client
- **Transform in server actions**: Map domain entities to plain objects before returning to pages/components

### Forms

- **React Hook Form + Zod**: Use `useForm` with `zodResolver` for form state and client-side validation. See [shadcn React Hook Form docs](https://ui.shadcn.com/docs/forms/react-hook-form).
- **Field pattern**: Wrap each controlled input in `Controller` from React Hook Form. Use `Field`, `FieldLabel`, and `FieldError` from shared UI. Set `data-invalid={fieldState.invalid}` on `Field` and `aria-invalid` on the input for accessibility.
- **Server Actions**: When the Server Action expects `FormData` (e.g. via `useActionState`), build `FormData` from validated values in the form's `onSubmit` callback and call the action's formAction manually with `formAction(prevState, formData)`.
- **Form id pattern**: Use `id` on the form and `form` on the submit button when the button lives outside the form element (e.g. in a dialog footer).

### Repository Methods

- Use domain-friendly names: `list()` over `findAll()`, `get()` over `findById()`
- Repository implementations live in `src/infra/repositories/`
- Contracts (interfaces) live in `src/modules/<module>/contracts/`

## Use Cases (Application Layer)

Use cases orchestrate business logic by coordinating domain entities and repositories. They are framework-agnostic and contain application-level business rules.

**When to use:**

- Multiple repositories involved
- Complex business rules beyond simple CRUD
- Logic reused across multiple entry points

**When to skip:**

- Simple CRUD operations (call repository directly from server action)
- Single repository call with no additional logic

**Location:** `src/modules/<module>/use-cases/`
