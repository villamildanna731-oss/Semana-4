import React from "react";

interface Props {
  setSort: (value: string) => void;
}

export default function SortSelector({ setSort }: Props) {
  return (
    <select onChange={(e) => setSort(e.target.value)}>
      <option value="">Sin orden</option>
      <option value="nombre">Nombre</option>
      <option value="precio">Precio</option>
    </select>
  );
}