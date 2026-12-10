import { parseHtml } from '@src/lib/html-text/core/parseHtml';

/** The plain text of an HTML fragment (e.g. a show summary from TVmaze): tags removed, entities decoded. */
export const getTextFromHtml = (html: string): string => {
  const text = parseHtml(html).body.textContent ?? '';
  const trimmed = text.trim();

  return trimmed;
};
