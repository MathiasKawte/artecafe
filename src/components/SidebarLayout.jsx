// src/layout/SidebarLayout.jsx
import { Home, BarChart2, Users, Settings, HelpCircle } from "lucide-react";
import "../pages/Dashboard.css"; 
import { Link } from "react-router-dom";

export default function SidebarLayout({ children }) {
  return (
    <div className="dashboard">
      <aside>
        <div>
          <h2>Bienvenido</h2>
          <nav>
            <Link to="/dashboard"><Home size={20}/> Inicio</Link>         
            <Link to="/estadisticas"><BarChart2 size={20}/> Estadísticas</Link> 
            <Link to="/obras"><Users size={20}/> Obras</Link>   
            <a href="#"><Settings size={20}/> Configuración</a>
          </nav>
        </div>
        <div>
          <a href="#"><HelpCircle size={20}/> Ayuda</a>
        </div>
      </aside>

      {}
      <main>
        {}
        <header>
          <div className="user-actions">
          </div>
        </header>

        {}
        {children}
      </main>
    </div>
  );
}
