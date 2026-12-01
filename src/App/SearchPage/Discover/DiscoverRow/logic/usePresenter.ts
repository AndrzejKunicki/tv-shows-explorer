import { useRef, type RefObject } from 'react';
import type { Show } from '@src/api/types';

/** Share of the visible width scrolled by one click on the arrows. */
export const SCROLL_STEP = 0.85;

/** Props of `DiscoverRow`: the view gets them from `Discover` and passes `show` on to each card. */
export interface DiscoverRowProps {
  id: string;
  title: string;
  subtitle: string;
  shows: Show[];
}

/** What the `DiscoverRow` view gets: ready values and handlers. */
export interface DiscoverRowPresenter {
  trackRef: RefObject<HTMLUListElement | null>;
  titleId: string;
  prevLabel: string;
  nextLabel: string;
  handlePrev: () => void;
  handleNext: () => void;
}

export const usePresenter = ({ id, title }: Pick<DiscoverRowProps, 'id' | 'title'>): DiscoverRowPresenter => {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollByStep = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    track.scrollBy({ left: direction * track.clientWidth * SCROLL_STEP, behavior: 'smooth' });
  };
  const handlePrev = () => scrollByStep(-1);
  const handleNext = () => scrollByStep(1);
  const titleId = `${id}-title`;
  const prevLabel = `Scroll ${title} back`;
  const nextLabel = `Scroll ${title} forward`;

  return { trackRef, titleId, prevLabel, nextLabel, handlePrev, handleNext };
};
