import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/Login"; 
import Dashboard from "./pages/Dashboard";
import ObrasManager from "./pages/Obras"; 
import Estadisticas from "./pages/Estadisticas"; // ✅ Importar estadísticas
import SidebarLayout from "./components/SidebarLayout";

function App() {
  return (
    <Router>
      <Routes>
        {/* Rutas sin sidebar */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Rutas con sidebar */}
          <Route
          path="/dashboard"
          element={
            <SidebarLayout>
              <Dashboard />
            </SidebarLayout>
          }
        />
        <Route
          path="/obras"
          element={
            <SidebarLayout>
              <ObrasManager />
            </SidebarLayout>
          }
        />
        <Route
          path="/estadisticas"   // ✅ Nueva ruta
          element={
            <SidebarLayout>
              <Estadisticas />
            </SidebarLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
