import type { AnalyticsSubjects } from '@src/api/types';
import { buildSubjectItems, type SubjectItem } from './utils/buildSubjectItems';

export interface SubjectListProps {
  subjects: AnalyticsSubjects;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/** What the `SubjectList` view gets: the guests group and the users, which one is chosen, and the handler. */
export interface SubjectListPresenter {
  items: (SubjectItem & { isSelected: boolean })[];
  isEmpty: boolean;
  handleSelect: (id: string) => void;
}

export const usePresenter = ({ subjects, selectedId, onSelect }: SubjectListProps): SubjectListPresenter => {
  const items = buildSubjectItems(subjects).map((item) => ({ ...item, isSelected: item.id === selectedId }));
  const isEmpty = items.length === 0;
  const handleSelect = (id: string) => onSelect(id);

  return { items, isEmpty, handleSelect };
};
