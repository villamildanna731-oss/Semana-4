import React, { useState } from "react";
import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";
import SortSelector from "./SortSelector";
import ItemList from "./ItemList";

const items = [
  { id: 1, nombre: "Cuaderno", precio: 5000, categoria: "cuadernos", disponible: true },
  { id: 2, nombre: "Lápiz", precio: 1000, categoria: "lapices", disponible: true },
  { id: 3, nombre: "Borrador", precio: 800, categoria: "lapices", disponible: false },
];

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("");
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [sort, setSort] = useState("");

  let filtered = items
    .filter((item) =>
      item.nombre.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) => (categoria ? item.categoria === categoria : true))
    .filter((item) => (soloDisponibles ? item.disponible : true));

  if (sort === "nombre") {
    filtered.sort((a, b) => a.nombre.localeCompare(b.nombre));
  }

  if (sort === "precio") {
    filtered.sort((a, b) => a.precio - b.precio);
  }

  return (
  <>
    {/* HEADER */}
    <div className="header">
      📦 Sistema de Papelería
    </div>

    {/* CONTENIDO */}
    <div className="page">
      <div className="container">
        <h1>🛍️ Catálogo</h1>

        <div className="controls">
          <SearchBar search={search} setSearch={setSearch} />

          <FilterPanel
            categoria={categoria}
            setCategoria={setCategoria}
            soloDisponibles={soloDisponibles}
            setSoloDisponibles={setSoloDisponibles}
          />

          <SortSelector setSort={setSort} />
        </div>

        <ItemList items={filtered} />

        <p className="footer">
          Proyecto académico - Gestión de Inventario
        </p>
      </div>
    </div>
  </>
);
}