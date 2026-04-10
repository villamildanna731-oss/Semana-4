import React from "react";

interface Props {
  categoria: string;
  setCategoria: (value: string) => void;
  soloDisponibles: boolean;
  setSoloDisponibles: (value: boolean) => void;
}

export default function FilterPanel({
  categoria,
  setCategoria,
  soloDisponibles,
  setSoloDisponibles,
}: Props) {
  return (
    <div>
      <select onChange={(e) => setCategoria(e.target.value)}>
        <option value="">Todas</option>
        <option value="cuadernos">Cuadernos</option>
        <option value="lapices">Lápices</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={soloDisponibles}
          onChange={(e) => setSoloDisponibles(e.target.checked)}
        />
        Solo disponibles
      </label>
    </div>
  );
}