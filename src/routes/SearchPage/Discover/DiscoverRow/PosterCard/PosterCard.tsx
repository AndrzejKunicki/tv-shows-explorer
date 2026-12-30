import { BuyTicketButton } from '@src/components/BuyTicketButton/BuyTicketButton';
import { FavoriteStar } from '@src/components/FavoriteStar/FavoriteStar';
import { RatingBadge } from '@src/components/RatingBadge/RatingBadge';
import styles from './PosterCard.module.css';
import { type PosterCardProps, usePresenter } from './logic/usePresenter';

/** Compact show card for the discovery rows; opens the show page on TVMaze. */
export const PosterCard = (props: PosterCardProps) => {
  const { design, name, url, imageUrl, rating, meta } = usePresenter(props);

  return (
    <article className={styles.card} data-design={design}>
      <a className={styles.link} href={url} target="_blank" rel="noreferrer">
        <div className={styles.media}>
          {rating && <RatingBadge rating={rating} />}
          {imageUrl && <img className={styles.image} src={imageUrl} alt="" loading="lazy" />}
        </div>
        <div className={styles.body}>
          <h3 className={styles.name}>{name}</h3>
          {meta && <p className={styles.meta}>{meta}</p>}
        </div>
      </a>
      {/* Outside the link: a button (or another link) inside a link is not allowed */}
      <div className={styles.star}>
        <FavoriteStar show={props.show} place="discover" />
      </div>
      <div className={styles.ticket}>
        <BuyTicketButton show={props.show} place="discover" />
      </div>
    </article>
  );
};
