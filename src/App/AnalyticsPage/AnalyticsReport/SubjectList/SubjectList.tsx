import styles from './SubjectList.module.css';
import { usePresenter, type SubjectListProps } from './logic/usePresenter';

/** The users with analytics and the guests group; choosing one shows their history. */
export const SubjectList = (props: SubjectListProps) => {
  const { items, isEmpty, handleSelect } = usePresenter(props);

  if (isEmpty) {
    return <p className={styles.empty}>No analytics yet. Use the app (search, favorites, log in), then refresh.</p>;
  }

  return (
    <nav className={styles.list} aria-label="Users with analytics">
      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.item}
              data-guests={item.isGuests || undefined}
              aria-pressed={item.isSelected}
              onClick={() => handleSelect(item.id)}
            >
              <span className={styles.title}>{item.title}</span>
              <span className={styles.meta}>{item.meta}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};
