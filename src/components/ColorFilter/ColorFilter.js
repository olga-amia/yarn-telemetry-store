"use client"
import { FilterContext } from '../../context/FilterContext.js';
import { useContext } from 'react';

export default function FilterByColor() {

  const {color, setColor} = useContext(FilterContext)

  function ChangeColor(e) {
    setColor(e.target.value)
  }

  return (
    <select onChange={ChangeColor} >
      <option value="All">All</option>
      <option value="White">White</option>
      <option value="Green">Green</option>
      <option value="Yellow">Yellow</option>
    </select>
  )
}