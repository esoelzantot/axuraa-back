/**
 * An email is cleared by removing the field: the sparse unique index ignores
 * missing values but would allow only one null.
 */
export const clearEmail = (
  update: Record<string, any>
): Record<string, unknown> => {
  if (update.email !== null) return update
  const result: Record<string, unknown> = { ...update, $unset: { email: 1 } }
  delete result.email
  return result
}
