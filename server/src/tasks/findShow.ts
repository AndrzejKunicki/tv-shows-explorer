import { fetchShow, TvmazeError } from '#src/api/tvmaze.ts';
import type { Show } from '#src/api/types.ts';
import { getCached } from './getCached.ts';

export type FindShowResult = { ok: true; show: Show } | { ok: false; error: 'not-found' };

/** One show by its TVmaze id (through the cache): the ticket flow shows what the user is buying a ticket for. */
export const findShow = async (id: number): Promise<FindShowResult> => {
  try {
    const show = await getCached(`show:${id}`, () => fetchShow(id));

    return { ok: true, show };
  } catch (error) {
    // Other TVmaze errors are an outage, not a wrong id: the app answers them with 502
    if (error instanceof TvmazeError && error.status === 404) {
      return { ok: false, error: 'not-found' };
    }
    throw error;
  }
};
