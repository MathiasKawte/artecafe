// Dashboard.jsx
import {
  ResponsiveContainer,
  ScatterChart, Scatter, CartesianGrid, XAxis, YAxis, Tooltip
} from "recharts";
import "./Dashboard.css";

function Dashboard() {
  const scatterData = [
    { x: 10, y: 30 },
    { x: 20, y: 50 },
    { x: 30, y: 70 },
  ];

  return (
    <>
      {/* KPI Cards */}
      <section className="kpi-grid">
        <div className="kpi-card">
          <h4>TOTAL DE OBRAS</h4>
          <p className="kpi-value">250</p>
        </div>
        <div className="kpi-card">
          <h4>OBRAS VENDIDAS</h4>
          <p className="kpi-value">180</p>
        </div>
        <div className="kpi-card">
          <h4>DEVOLUCIONES</h4>
          <p className="kpi-value">12</p>
        </div>
        <div className="kpi-card">
          <h4>PEDIDOS</h4>
          <p className="kpi-value">95</p>
        </div>
      </section>

      {/* Contenido principal del dashboard */}
      <div className="dashboard-content">
        <div className="chart-card">
          <h3>Crecimiento</h3>
          <div className="mini-chart">
            <h5>Dispersión</h5>
            <ResponsiveContainer width="100%" height={200}>
              <ScatterChart>
                <CartesianGrid />
                <XAxis dataKey="x" type="number" />
                <YAxis dataKey="y" type="number" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={scatterData} fill="#5a3e36" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside className="recent-card">
          <h3>Recientes</h3>
          <ul>
            <li>Compra #1234</li>
            <li>Usuario nuevo: Ana</li>
            <li>Notificación del sistema</li>
          </ul>
        </aside>
      </div>
    </>
  );
}

export default Dashboard;