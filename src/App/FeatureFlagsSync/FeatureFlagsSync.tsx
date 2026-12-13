import { usePresenter } from './logic/usePresenter';

/**
 * A listener with nothing to show: it keeps the feature flags up to date. Its own component on purpose:
 * the page visibility it follows re-renders only this component, not the whole app.
 */
export const FeatureFlagsSync = () => {
  usePresenter();

  return null;
};
