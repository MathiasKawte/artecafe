import React from "react";

function DashboardCards() {
  const categorias = ["Murales", "Réplica", "Originales"];

  return (
    <div className="cards-grid">
      {categorias.map((categoria, index) => (
        <div key={index} className="card">
          <h3>{categoria}</h3>
          <button className="add-btn">Agregar nuevo</button>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
