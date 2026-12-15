import Link from "next/link";
import styles from "./YarnCard.module.css";
import { FavoriteButton } from "../FavoriteButton/FavoriteButton";

export default function YarnCard(props) {
  return (
    <article className={styles.card}>
      <div className={styles.favoriteSlot}>
        <FavoriteButton yarnId={props.yarn.id} />
      </div>

      <h3 className={styles.title}>
        <Link className={styles.cardLink} href={`/items/${props.yarn.id}`}>
          {props.yarn.company}
        </Link>
      </h3>

      <p className={styles.meta}>Color: {props.yarn.color}</p>

      <p className={styles.price}>${props.yarn.price}</p>
    </article>
  );
}