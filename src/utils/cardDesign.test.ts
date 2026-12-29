import { toCardDesign } from './cardDesign';

describe('toCardDesign', () => {
  it('takes poster and classic, and falls back to classic for anything else', () => {
    expect(toCardDesign('poster')).toBe('poster');
    expect(toCardDesign('classic')).toBe('classic');
    expect(toCardDesign('neon')).toBe('classic');
    expect(toCardDesign(undefined)).toBe('classic');
  });
});
