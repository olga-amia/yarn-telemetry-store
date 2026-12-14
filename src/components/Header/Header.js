"use client"
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header({ totalCount }) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        Yarn Catalog
      </Link>

      <span className={styles.total}>Total items: {totalCount}</span>
    </header>
  );
}