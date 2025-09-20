import {
  ResponsiveContainer,
  ScatterChart, Scatter, CartesianGrid, XAxis, YAxis, Tooltip,
  BarChart, Bar,
  PieChart, Pie, Cell,
  LineChart, Line,
  AreaChart, Area,
  ComposedChart, Legend
} from "recharts";

import "./Estadisticas.css";

const scatterData = [
  { x: 10, y: 30 },
  { x: 20, y: 50 },
  { x: 30, y: 70 },
];

const barData = [
  { name: "Ene", ventas: 400 },
  { name: "Feb", ventas: 300 },
  { name: "Mar", ventas: 500 },
];

const pieData = [
  { name: "Obras A", value: 400 },
  { name: "Obras B", value: 300 },
  { name: "Obras C", value: 300 },
];

const lineData = [
  { mes: "Ene", ventas: 400 },
  { mes: "Feb", ventas: 300 },
  { mes: "Mar", ventas: 500 },
  { mes: "Abr", ventas: 200 },
];

const areaData = [
  { mes: "Ene", ingresos: 400 },
  { mes: "Feb", ingresos: 350 },
  { mes: "Mar", ingresos: 500 },
  { mes: "Abr", ingresos: 450 },
];

const composedData = [
  { mes: "Ene", ventas: 400, ingresos: 240 },
  { mes: "Feb", ventas: 300, ingresos: 139 },
  { mes: "Mar", ventas: 500, ingresos: 390 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function Estadisticas() {
  return (
    <div className="estadisticas-grid">
      
      {/* Scatter */}
      <div className="widget">
        <h4>Dispersión</h4>
        <ResponsiveContainer width="100%" height={200}>
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="x" />
            <YAxis type="number" dataKey="y" />
            <Tooltip />
            <Scatter data={scatterData} fill="#8884d8" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Bar */}
      <div className="widget">
        <h4>Barras</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="ventas" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie */}
      <div className="widget">
        <h4>Pastel</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Line */}
      <div className="widget">
        <h4>Línea</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="ventas" stroke="#8884d8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Area */}
      <div className="widget">
        <h4>Área</h4>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={areaData}>
            <defs>
              <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="mes" />
            <YAxis />
            <CartesianGrid strokeDasharray="3 3" />
            <Tooltip />
            <Area type="monotone" dataKey="ingresos" stroke="#8884d8" fill="url(#colorIngresos)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Composed */}
      <div className="widget">
        <h4>Barras + Línea</h4>
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart data={composedData}>
            <CartesianGrid stroke="#f5f5f5" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="ventas" barSize={20} fill="#413ea0" />
            <Line type="monotone" dataKey="ingresos" stroke="#ff7300" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
