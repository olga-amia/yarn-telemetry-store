"use client"
import FilterByColor from "../ColorFilter/ColorFilter";
import FilterByPrice from "../PriceFilter/PriceFilter";
import styles from "./FiltersBox.module.css";

export default function FilterBox() {


  return (
    <div className={styles.FilterBox}>
      <FilterByColor />
      <FilterByPrice />
    </div>
  )
}