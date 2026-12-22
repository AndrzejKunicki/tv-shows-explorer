/** The middle point of a box on the page, e.g. where a flying star starts and lands. */
export const getCenter = (rect: DOMRect) => ({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
