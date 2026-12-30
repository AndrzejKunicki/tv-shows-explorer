/** The feature flag that turns the ticket purchase on (see `server/src/storage/featureFlags.ts`). */
export const BUY_TICKET_FLAG = 'buy-ticket';

/** `waiting`: the flags have not arrived yet; `on` / `off`: whether tickets can be bought. */
export type BuyTicketMode = 'waiting' | 'on' | 'off';

/** Tickets only for `on`: any other value (or one this client does not know) keeps them off. */
export const toBuyTicketMode = (value: string | undefined): BuyTicketMode => {
  if (value === undefined) {
    return 'waiting';
  }
  const mode = value === 'on' ? 'on' : 'off';

  return mode;
};
