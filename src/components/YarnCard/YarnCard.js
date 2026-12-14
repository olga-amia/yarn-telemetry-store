import Link from "next/link";
import styles from "./YarnCard.module.css";
import { FavoriteButton } from "../FavoriteButton/FavoriteButton";

export default function YarnCard(props) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{props.yarn.company}</h3>
      <p className={styles.meta}>Color: {props.yarn.color}</p>
      <p className={styles.price}>Price: {props.yarn.price}</p>

      <div className={styles.footer}>
        <Link className={styles.link} href={`/items/${props.yarn.id}`}>
          See more...
        </Link>

        <FavoriteButton/>        
      </div>
    </article>
  );
}