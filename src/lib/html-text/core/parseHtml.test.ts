import { parseHtml } from './parseHtml';

it('parses HTML into a document', () => {
  const document = parseHtml('<p>Tom &amp; <b>Jerry</b></p>');

  expect(document.querySelector('b')?.textContent).toBe('Jerry');
  expect(document.body.textContent).toBe('Tom & Jerry');
});
