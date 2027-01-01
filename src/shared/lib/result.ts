/** Expected outcome of an operation. Exceptions are only for defects. */
export type Result<Value, ErrorCode extends string> =
  { ok: true; value: Value } | { ok: false; error: ErrorCode };

export const success = <Value>(value: Value) => ({ ok: true, value }) as const;

export const failure = <ErrorCode extends string>(error: ErrorCode) =>
  ({ ok: false, error }) as const;
