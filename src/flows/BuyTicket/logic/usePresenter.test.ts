import { createElement, type ReactNode } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { useFeatureFlag } from '@src/features/feature-flags';
import { makeShow } from '@src/store/shows/testShows';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { startTicketFlow } from './tasks/startTicketFlow';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/startTicketFlow', () => ({ startTicketFlow: vi.fn() }));
vi.mock('@src/features/feature-flags', () => ({ useFeatureFlag: vi.fn() }));

/** The presenter at an address of the flow, mounted like in Routes.tsx. */
const renderAt = (path: string) => {
  // A .ts test has no JSX: the same tree with createElement
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(
      MemoryRouter,
      { initialEntries: [path] },
      createElement(Routes, null, createElement(Route, { path: '/buy-ticket/:showId/*', element: children })),
    );

  return renderHook(() => usePresenter(), { wrapper });
};

beforeEach(() => {
  ticketChoicesStore.set(initialChoices);
  vi.mocked(useFeatureFlag).mockReturnValue('on');
  vi.mocked(startTicketFlow)
    .mockReset()
    .mockImplementation(async (showId) => {
      ticketChoicesStore.set({ show: makeShow(showId, []) });

      return { data: makeShow(showId, []) };
    });
});

it('starts the purchase of the show of the address', async () => {
  const { result } = renderAt('/buy-ticket/7/cinema');
  expect(result.current.isLoading).toBe(true);

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(startTicketFlow).toHaveBeenCalledWith(7);
  expect(result.current).toEqual({ redirectTo: null, isLoading: false, error: null, show: makeShow(7, []), step: 'cinema' });
});

it('shows the error when the show cannot be loaded', async () => {
  vi.mocked(startTicketFlow).mockResolvedValue({ error: 'Show not found' });
  const { result } = renderAt('/buy-ticket/7/cinema');

  await waitFor(() => expect(result.current.error).toBe('Show not found'));

  expect(result.current.show).toBeNull();
});

it('sends a later step without the earlier choices to the first step', async () => {
  const { result } = renderAt('/buy-ticket/7/summary');

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(result.current.redirectTo).toBe('/buy-ticket/7/cinema');
});

it('sends home when tickets are off, and waits while the flags are on their way', async () => {
  vi.mocked(useFeatureFlag).mockReturnValue(undefined);
  const { result, rerender } = renderAt('/buy-ticket/7/cinema');
  await waitFor(() => expect(startTicketFlow).toHaveBeenCalled());
  expect(result.current).toMatchObject({ isLoading: true, redirectTo: null });

  vi.mocked(useFeatureFlag).mockReturnValue('off');
  rerender();

  expect(result.current.redirectTo).toBe('/');
});

it('does not start anything for a wrong show id', () => {
  const { result } = renderAt('/buy-ticket/abc/cinema');

  expect(result.current.redirectTo).toBe('/');
  expect(startTicketFlow).not.toHaveBeenCalled();
});
