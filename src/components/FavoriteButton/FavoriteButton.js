"use client";
import { useState } from "react";
import styles from "./FavoriteButton.module.css";

export function FavoriteButton(props){
    const [isFavorite, setFavorite] = useState(false);
    
    function toggleFavorite() {
      setFavorite(!isFavorite) 
    }
    return (
        <button
          type="button"
          onClick={toggleFavorite}
          className={`${styles.favButton} ${isFavorite ? styles.favButtonActive : ""}`}
        >
          <span className={styles.favIcon}>
            {isFavorite ? "♥" : "♡"}
          </span>
        </button>
    )
}