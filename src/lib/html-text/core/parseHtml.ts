/** The browser's own HTML parser: unlike a regex it decodes entities and copes with any markup. */
export const parseHtml = (html: string): Document => new DOMParser().parseFromString(html, 'text/html');
