import { getTextFromHtml } from './getTextFromHtml';

describe('getTextFromHtml', () => {
  it('removes tags and decodes entities', () => {
    expect(getTextFromHtml('<p><b>Tom &amp; Jerry</b> &quot;classic&quot; &#39;cartoon&#39;</p>')).toBe(
      'Tom & Jerry "classic" \'cartoon\'',
    );
  });

  it('keeps a "<" that is part of the text and trims the ends', () => {
    expect(getTextFromHtml('  <p>1 &lt; 2 and 3 > 2</p>  ')).toBe('1 < 2 and 3 > 2');
  });

  it('returns an empty string for an empty fragment', () => {
    expect(getTextFromHtml('')).toBe('');
  });
});
