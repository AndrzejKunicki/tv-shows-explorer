/**
 * A small store of a feature (src/features/), outside the app's Redux: `get`, `set(fields)` and `subscribe`
 * (the shape `useSyncExternalStore` takes). A write replaces the state with a new object, so React sees the change.
 * Only the feature's `actions` and `selectors` use it: who uses the feature does not know where the data is.
 */
export const createSmallStore = <State extends object>(initialState: State) => {
  let state = initialState;
  const listeners = new Set<() => void>();

  const get = () => state;
  const set = (fields: Partial<State>) => {
    state = { ...state, ...fields };
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  };

  return { get, set, subscribe };
};
