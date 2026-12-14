"use client"
import styles from "./FiltersBox.module.css";

export default function FilterBox(props) {

  function ChangeColor(e) {
    props.setColor(e.target.value)
  }

  function SortByPrice(e) {
    props.setSortType(e.target.value)
  }


  return (
    <>
      <select onChange={ChangeColor} className={styles.select} >
        <option value="All">All</option>
        <option value="White">White</option>
        <option value="Green">Green</option>
        <option value="Yellow">Yellow</option>
      </select>

      <select onChange={SortByPrice} className={styles.select} >
        <option value="price_d">Price: default</option>
        <option value="price_h2l">Price: high to low</option>
        <option value="price_l2h">Price: low to high</option>
      </select>
    </>
    )
}