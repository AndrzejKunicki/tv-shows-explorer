import styles from './ShowHeader.module.css';
import { type ShowHeaderProps, usePresenter } from './logic/usePresenter';

/** What the ticket is for: the poster and the name of the show. */
export const ShowHeader = (props: ShowHeaderProps) => {
  const { name, imageUrl, meta } = usePresenter(props);

  return (
    <header className={styles.header}>
      {imageUrl && <img className={styles.poster} src={imageUrl} alt="" />}
      <div>
        <p className={styles.kicker}>Buy a ticket</p>
        <h1 className={styles.name}>{name}</h1>
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
    </header>
  );
};
