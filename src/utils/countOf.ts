/** A number with its noun in the right form: "1 show", "2 shows". */
export const countOf = (value: unknown, one: string, many: string) => {
  const noun = value === 1 ? one : many;

  return `${value} ${noun}`;
};
