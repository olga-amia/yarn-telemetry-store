"use client"
import { initialItems } from "@/data/yarns_database";
import YarnCard from "@/components/YarnCard/YarnCard";
import Header from "@/components/Header/Header";
import { useState, useContext, createContext} from "react";
import FilterBox from "@/components/FiltersBox/FiltersBox";
import { FilterContext } from '../context/FilterContext.js';

export default function HomePage() {

  const [color, setColor] = useState('All')
  let items = (color === "All" ? initialItems : initialItems.filter(el => el.color === color))

  const [sortType, setSortType] = useState('price_d')
  items = (sortType === "price_d" ? items : sortType === "price_l2h" ? items.toSorted((a, b) => a.price - b.price) : items.toSorted((a, b) => b.price - a.price))


  return (
    <>
      <Header totalCount={initialItems.length} />

      <FilterContext.Provider value={{ color, setColor, sortType, setSortType }}>
        <FilterBox />
      </FilterContext.Provider>
        

      <main>
        <h1>Yarn Catalog</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "12px",
            marginTop: "16px",
          }}
        >
          {items.map((item) => (
            <YarnCard key={item.id} yarn={item} />
          ))}
        </div>
      </main>
    </>
  );
}