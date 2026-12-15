"use client";

import { useState } from "react";
import styles from "./FavoriteButton.module.css";

export function FavoriteButton(props) {
  const [isFavorite, setFavorite] = useState(false);

  function toggleFavorite(e) {
    e.stopPropagation();
    setFavorite((prev) => !prev);
  }

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorite}
      className={`${styles.favButton} ${isFavorite ? styles.favButtonActive : ""}`}
    >
      <svg
        className={styles.favIcon}
        viewBox="0 0 24 24"
        fill={isFavorite ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.6 4.8 7 4.8c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.4 0 5.4 3.2 4.2 6.5-1.7 4.5-9.2 9.2-9.2 9.2z" />
      </svg>
    </button>
  );
}