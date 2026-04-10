import { Item } from "../types";

import React from "react";
export default function ItemCard({ item }: { item: Item }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
      <h3>{item.nombre}</h3>
      <p>{item.descripcion}</p>
      <p><strong>${item.precio}</strong></p>

      {item.disponible ? (
        <span>✅ Disponible</span>
      ) : (
        <span>❌ Agotado</span>
      )}

      {item.entregaRapida && <p>🚀 Entrega rápida</p>}
    </div>
  );
}