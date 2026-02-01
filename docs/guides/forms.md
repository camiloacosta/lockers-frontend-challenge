# Forms

- **React Hook Form + Zod**: Use `useForm` with `zodResolver` for form state and client-side validation. See [shadcn React Hook Form docs](https://ui.shadcn.com/docs/forms/react-hook-form).
- **Field pattern**: Wrap each controlled input in `Controller` from React Hook Form. Use `Field`, `FieldLabel`, and `FieldError` from shared UI. Set `data-invalid={fieldState.invalid}` on `Field` and `aria-invalid` on the input for accessibility.
- **Server Actions**: When the Server Action expects `FormData` (e.g. via `useActionState`), build `FormData` from validated values in the form's `onSubmit` callback and call the action's formAction manually with `formAction(prevState, formData)`.
- **Form id pattern**: Use `id` on the form and `form` on the submit button when the button lives outside the form element (e.g. in a dialog footer).
