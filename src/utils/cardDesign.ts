/** The feature flag that switches the card design (see `server/src/storage/featureFlags.ts`). */
export const CARD_DESIGN_FLAG = 'card-design';

/** `classic`: poster on top, text below; `poster`: the text lies on the poster. */
export type CardDesign = 'classic' | 'poster';

/** The card design for a flag value: classic until the flags arrive and for a value this client does not know. */
export const toCardDesign = (value: string | undefined): CardDesign => {
  const design = value === 'poster' ? 'poster' : 'classic';

  return design;
};
