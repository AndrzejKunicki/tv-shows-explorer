import { request } from './request';
import type { SearchPage, SearchParams, Show } from './types';
import { buildSearchQuery } from './utils/buildSearchQuery';

/**
 * The search request in flight. There is one search on the page, so only one search request runs at a time:
 * a new one aborts the previous one, and an outdated response can never overwrite newer results.
 * Tasks know nothing about it: an aborted request rejects with an AbortError (see `isAbortError`).
 */
let searchController: AbortController | null = null;

/** Aborts the search request in flight, if any, without starting a new one (e.g. the field was cleared). */
export const abortSearch = () => {
  searchController?.abort();
  searchController = null;
};

/** One page of search results, filtered by genre and sorted on the server; aborts the previous search request. */
export const searchShows = async (params: SearchParams): Promise<SearchPage> => {
  abortSearch();
  const controller = new AbortController();
  searchController = controller;

  const query = buildSearchQuery(params);
  const page = await request<SearchPage>(`/api/shows/search?${query}`, { signal: controller.signal });
  // The response may have arrived right before a newer search started
  controller.signal.throwIfAborted();

  return page;
};

/** Shows airing today on US TV, most popular first (chosen by the server). */
export const fetchAiringToday = async (): Promise<Show[]> => {
  const shows = await request<Show[]>('/api/discover/airing-today');

  return shows;
};

/** The highest rated well known shows, best first (chosen by the server). */
export const fetchTopRated = async (): Promise<Show[]> => {
  const shows = await request<Show[]>('/api/discover/top-rated');

  return shows;
};

/** Well rated, less known shows, different on every request (chosen by the server). */
export const fetchHiddenGems = async (): Promise<Show[]> => {
  const shows = await request<Show[]>('/api/discover/hidden-gems');

  return shows;
};

/** One show by its TVmaze id. */
export const fetchShow = async (id: number): Promise<Show> => {
  const show = await request<Show>(`/api/shows/${id}`);

  return show;
};
