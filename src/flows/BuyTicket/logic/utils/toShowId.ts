/** The show id from the address, or null for anything but a whole number from 1. */
export const toShowId = (value: string | undefined): number | null => {
  const id = Number(value);
  const showId = Number.isInteger(id) && id > 0 ? id : null;

  return showId;
};
