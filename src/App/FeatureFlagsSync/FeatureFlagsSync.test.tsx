import { render } from '@testing-library/react';
import { FeatureFlagsSync } from './FeatureFlagsSync';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

describe('FeatureFlagsSync', () => {
  it('runs its presenter and renders nothing', () => {
    const { container } = render(<FeatureFlagsSync />);

    expect(usePresenter).toHaveBeenCalled();
    expect(container.innerHTML).toBe('');
  });
});
