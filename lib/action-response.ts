/**
 * Normalized server action response shape.
 * Use with useActionState or form actions for consistent handling on the client.
 */
export type ActionResponse<TData = unknown, TErrors = unknown> =
  | { ok: true; data: TData; errors?: never }
  | { ok: false; errors: TErrors; data?: never }

export function actionSuccess<TData>(
  data: TData,
): ActionResponse<TData, never> {
  return { ok: true, data }
}

export function actionError<TErrors>(
  errors: TErrors,
): ActionResponse<never, TErrors> {
  return { ok: false, errors }
}
