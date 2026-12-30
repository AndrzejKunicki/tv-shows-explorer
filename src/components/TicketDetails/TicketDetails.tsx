import styles from './TicketDetails.module.css';
import { type TicketDetailsProps, usePresenter } from './logic/usePresenter';

/** A ticket like a paper one: the show, the cinema, the day and time, the seat (the summary and the tickets page). */
export const TicketDetails = (props: TicketDetailsProps) => {
  const { name, imageUrl, cinemaName, address, day, time, seatLabel } = usePresenter(props);

  return (
    <article className={styles.ticket}>
      {imageUrl ? <img className={styles.poster} src={imageUrl} alt="" /> : <div className={styles.poster} />}
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <dl className={styles.facts}>
          <div>
            <dt>Cinema</dt>
            <dd>
              {cinemaName}
              <span className={styles.address}>{address}</span>
            </dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>
              {day}, {time}
            </dd>
          </div>
          <div>
            <dt>Seat</dt>
            <dd>{seatLabel}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
};
