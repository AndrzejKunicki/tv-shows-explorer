import { buildSubjectItems } from './buildSubjectItems';

const lastSeenAt = new Date(2026, 11, 23, 14, 2, 5).getTime();

describe('buildSubjectItems', () => {
  it('puts the guests group first, then the users', () => {
    const items = buildSubjectItems({
      users: [{ id: 'ann@x.io', eventCount: 1, visitorCount: 1, lastSeenAt }],
      guests: { id: 'guests', eventCount: 12, visitorCount: 3, lastSeenAt },
    });

    expect(items).toEqual([
      {
        id: 'guests',
        title: 'Guests (not logged in)',
        meta: '12 events · 3 guests · last active 23 Dec 2026, 14:02:05',
        isGuests: true,
      },
      { id: 'ann@x.io', title: 'ann@x.io', meta: '1 event · 1 device · last active 23 Dec 2026, 14:02:05', isGuests: false },
    ]);
  });

  it('gives an empty list without analytics', () => {
    expect(buildSubjectItems({ users: [], guests: null })).toEqual([]);
  });
});
