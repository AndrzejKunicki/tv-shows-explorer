import type { AnalyticsValue } from '@src/api/types';

type Props = Record<string, AnalyticsValue>;

const countResults = (total: AnalyticsValue) => {
  if (total === 0) {
    return 'nothing found';
  }

  return total === 1 ? '1 result' : `${total} results`;
};

/** What the user did to see these results, by what started the search. */
const describers: Record<string, (query: string, props: Props) => string> = {
  typing: (query, props) => `Searched for ${query}: ${countResults(props.total)}`,
  suggestion: (query, props) => `Picked ${query} from "Popular on TV today": ${countResults(props.total)}`,
  genre: (query, props) =>
    props.genre ? `Filtered ${query} by ${props.genre}: ${props.pageCount} page(s)` : `Showed all genres for ${query}`,
  sort: (query, props) => `Sorted ${query} by ${props.sort === 'rating' ? 'rating' : 'best match'}`,
  next_page: (query, props) => `Went to page ${props.page} of ${props.pageCount} for ${query}`,
  previous_page: (query, props) => `Went back to page ${props.page} of ${props.pageCount} for ${query}`,
};

/** A `search_results_shown` event in words: "Searched for "murder": 10 results". */
export const describeSearch = (props: Props) => {
  const query = `"${props.query}"`;
  const describe = describers[String(props.trigger)] ?? describers.typing;
  const text = describe(query, props);

  return text;
};
