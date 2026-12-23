import { MAX_EVENT_AGE_MS, toServerTime } from './toServerTime.ts';

describe('toServerTime', () => {
  it('keeps the age of the event, whatever the client clock says', () => {
    // The client clock is an hour behind: the event happened 3 s before the batch was sent
    expect(toServerTime(1_000_000, 1_003_000, 5_000_000)).toBe(4_997_000);
  });

  it('never puts an event into the future or more than a day back', () => {
    expect(toServerTime(2_000, 1_000, 5_000)).toBe(5_000);
    expect(toServerTime(0, MAX_EVENT_AGE_MS * 3, MAX_EVENT_AGE_MS * 2)).toBe(MAX_EVENT_AGE_MS);
  });
});
