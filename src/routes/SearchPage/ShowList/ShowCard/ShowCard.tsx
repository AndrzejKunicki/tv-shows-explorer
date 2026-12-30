import { BuyTicketButton } from '@src/components/BuyTicketButton/BuyTicketButton';
import { FavoriteStar } from '@src/components/FavoriteStar/FavoriteStar';
import { RatingBadge } from '@src/components/RatingBadge/RatingBadge';
import styles from './ShowCard.module.css';
import { type ShowCardProps, usePresenter } from './logic/usePresenter';

export const ShowCard = (props: ShowCardProps) => {
  const { design, name, url, imageUrl, rating, meta, genres, summary } = usePresenter(props);

  return (
    <article className={styles.card} data-design={design}>
      <div className={styles.media}>
        {rating && <RatingBadge rating={rating} />}
        <div className={styles.star}>
          <FavoriteStar show={props.show} place="results" />
        </div>
        {imageUrl ? (
          <img className={styles.image} src={imageUrl} alt={name} loading="lazy" />
        ) : (
          <div className={styles.placeholder}>No image</div>
        )}
      </div>
      <div className={styles.body}>
        <h2 className={styles.name}>
          <a href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        </h2>
        {meta && <p className={styles.meta}>{meta}</p>}
        {genres && <p className={styles.genres}>{genres}</p>}
        {summary && <p className={styles.summary}>{summary}</p>}
        {/* Above the link that covers the whole card, like the star */}
        <div className={styles.ticket}>
          <BuyTicketButton show={props.show} place="results" />
        </div>
      </div>
    </article>
  );
};
