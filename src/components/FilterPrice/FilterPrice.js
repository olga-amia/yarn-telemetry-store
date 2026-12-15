"use client"
import { FilterContext } from '../../context/FilterContext.js';
import { useContext } from 'react';
import styles from "./FilterPrice.module.css";

export default function FilterByPrice() {

  const {sortType, setSortType} = useContext(FilterContext)

  function SortByPrice(e) {
    setSortType(e.target.value)
  }

  return (
    <select onChange={SortByPrice} className={styles.select}>
      <option value="price_d">Price: default</option>
      <option value="price_h2l">Price: high to low</option>
      <option value="price_l2h">Price: low to high</option>
    </select>
  )
}