import { MAX_BATCH_EVENTS, parseAnalyticsBatch } from './parseAnalyticsBatch.ts';

const event = { name: 'search_completed', at: 1, props: { query: 'lost', count: 3, ok: true, genre: null }, flags: {} };
const batch = { visitorId: 'v1', sentAt: 2, events: [event] };

describe('parseAnalyticsBatch', () => {
  it('accepts a batch of events', () => {
    expect(parseAnalyticsBatch(batch)).toEqual({ ok: true, value: batch });
  });

  it('needs a visitor, the send time and a list of events', () => {
    expect(parseAnalyticsBatch(null).ok).toBe(false);
    expect(parseAnalyticsBatch({ ...batch, visitorId: '' }).ok).toBe(false);
    expect(parseAnalyticsBatch({ ...batch, sentAt: '2' }).ok).toBe(false);
    expect(parseAnalyticsBatch({ ...batch, events: {} }).ok).toBe(false);
  });

  it('rejects events with a bad name, nested props or too long texts', () => {
    const bad = [
      { ...event, name: 'Search Completed' },
      { ...event, props: { query: { text: 'lost' } } },
      { ...event, props: { query: 'x'.repeat(201) } },
      { ...event, flags: { 'card-design': 1 } },
      { ...event, at: 'now' },
    ];

    for (const item of bad) {
      expect(parseAnalyticsBatch({ ...batch, events: [item] }).ok).toBe(false);
    }
  });

  it('rejects too big batches', () => {
    const events = Array.from({ length: MAX_BATCH_EVENTS + 1 }, () => event);

    expect(parseAnalyticsBatch({ ...batch, events }).ok).toBe(false);
  });
});
