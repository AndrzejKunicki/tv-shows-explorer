import { useFeatureFlag } from '@src/features/feature-flags';
import { makeShow } from '@src/store/shows/testShows';
import { trackEvent } from '@src/tasks/trackEvent';
import { usePresenter } from './usePresenter';

vi.mock('@src/features/feature-flags', () => ({ useFeatureFlag: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

const show = makeShow(7, []);

beforeEach(() => {
  vi.mocked(trackEvent).mockReset();
});

it('leads to the purchase of the show when tickets are on', () => {
  vi.mocked(useFeatureFlag).mockReturnValue('on');
  const { result } = renderHook(() => usePresenter({ show, place: 'results' }));

  expect(useFeatureFlag).toHaveBeenCalledWith('buy-ticket');
  expect(result.current).toMatchObject({ isVisible: true, path: '/buy-ticket/7', label: 'Buy a ticket for Show 7' });
});

it('is hidden with tickets off and until the flags arrive', () => {
  vi.mocked(useFeatureFlag).mockReturnValue('off');
  const { result, rerender } = renderHook(() => usePresenter({ show, place: 'results' }));
  expect(result.current.isVisible).toBe(false);

  vi.mocked(useFeatureFlag).mockReturnValue(undefined);
  rerender();

  expect(result.current.isVisible).toBe(false);
});

it('records where the purchase was started', () => {
  vi.mocked(useFeatureFlag).mockReturnValue('on');
  const { result } = renderHook(() => usePresenter({ show, place: 'discover' }));

  result.current.handleClick();

  expect(trackEvent).toHaveBeenCalledWith('ticket_flow_started', { showId: 7, showName: 'Show 7', place: 'discover' });
});
