"use client"
import FilterByColor from "../FilterColor/FilterColor";
import FilterByPrice from "../FilterPrice/FilterPrice";
import styles from "./FiltersBox.module.css";

export default function FilterBox() {


  return (
    <div className={styles.FilterBox}>
      <FilterByColor />
      <FilterByPrice />
    </div>
  )
}