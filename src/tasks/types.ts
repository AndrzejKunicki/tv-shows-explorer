/**
 * What a task returns to the presenter — the contract between them. The presenter learns only the outcome,
 * not how the task got it (store, server, cache); the task knows nothing about the presenter.
 * - failure: `{ error }`;
 * - success with data: `{ data }`; success without data: `{}`.
 * A task that cannot fail and has nothing to tell returns nothing.
 * Check the outcome with `error !== undefined`: then TypeScript knows that `data` is there.
 */
export type TaskResult<Data = void> =
  | { error: string; data?: undefined }
  | ([Data] extends [void] ? { error?: undefined; data?: undefined } : { error?: undefined; data: Data });
