import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const ventasData = [
  { name: "Producto A", ventas: 120 },
  { name: "Producto B", ventas: 80 },
  { name: "Producto C", ventas: 150 },
  { name: "Producto D", ventas: 60 },
];

const preferidosData = [
  { name: "Producto A", value: 35 },
  { name: "Producto B", value: 25 },
  { name: "Producto C", value: 20 },
  { name: "Producto D", value: 20 },
];

// Colores desde tu paleta
const COLORS = ["#b8653a", "#d4a574", "#4a3829", "#9b8066"];

function DashboardCharts() {
  return (
    <div className="charts-container">
      {/* Gráfico de Barras */}
      <div className="chart-card">
        <h2>Productos más vendidos</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ventasData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="ventas" fill="#b8653a" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de Pie */}
      <div className="chart-card">
        <h2>Productos más preferidos</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={preferidosData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {preferidosData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DashboardCharts;
