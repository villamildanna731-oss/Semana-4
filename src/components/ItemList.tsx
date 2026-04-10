import React from "react";

interface Item {
  id: number;
  nombre: string;
  precio: number;
  disponible?: boolean;
}

export default function ItemList({ items }: { items: Item[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <div className="item-info">
            <span className="item-nombre">{item.nombre}</span>
            <span className="item-precio">${item.precio}</span>
          </div>

          <span
            className={`badge ${
              item.disponible ? "disponible" : "no-disponible"
            }`}
          >
            {item.disponible ? "Disponible" : "Agotado"}
          </span>
        </li>
      ))}
    </ul>
  );
}