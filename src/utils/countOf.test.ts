import { countOf } from './countOf';

describe('countOf', () => {
  it('uses the singular only for one', () => {
    expect(countOf(1, 'show', 'shows')).toBe('1 show');
    expect(countOf(0, 'show', 'shows')).toBe('0 shows');
    expect(countOf(3, 'page', 'pages')).toBe('3 pages');
  });
});
