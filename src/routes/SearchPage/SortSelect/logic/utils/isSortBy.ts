import type { SortBy } from '@src/api/types';

/** Whether the value of the select is one of the offered sort orders (and so a `SortBy`). */
export const isSortBy = (value: string, options: { value: SortBy }[]): value is SortBy =>
  options.some((option) => option.value === value);
