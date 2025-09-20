// src/components/ObrasManager.jsx
import { useState } from "react";
import "./Obras.css";

const initialObras = [
  {
    id: 1,
    nombre: "Obra: Casa Moderna",
    descripcion: "Construcción residencial de 3 pisos.",
    precio: "S/ 120,000",
    imagen: null,
  },
  {
    id: 2,
    nombre: "Obra: Remodelación Oficina",
    descripcion: "Remodelación integral de oficinas administrativas.",
    precio: "S/ 45,000",
    imagen: null,
  },
  {
    id: 3,
    nombre: "Obra: Parque Infantil",
    descripcion: "Instalación de áreas lúdicas y seguridad.",
    precio: "S/ 30,500",
    imagen: null,
  },
];

export default function ObrasManager() {
  const [obras, setObras] = useState(initialObras);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    const nueva = {
      id: Date.now(),
      nombre: nombre.trim(),
      descripcion: descripcion.trim() || "Sin descripción",
      precio: precio.trim() || "Consultar",
      imagen: imagen,
    };

    setObras((prev) => [nueva, ...prev]);
    setNombre("");
    setDescripcion("");
    setPrecio("");
    setImagen(null);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setObras((prev) => prev.filter((o) => o.id !== id));
  };

  const obrasFiltradas = obras.filter((o) =>
    o.nombre.toLowerCase().includes(search.toLowerCase())
  );

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagen(URL.createObjectURL(file));
    }
  };

  return (
    <div className="om-container">
      <header className="om-header">
        <h1>Obras</h1>
        <p className="om-sub">
          Administra tus obras — buscar, añadir y eliminar fácilmente
        </p>

        <div className="om-toolbar">
          <input
            className="om-input search"
            placeholder="Buscar obra..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="om-btn search-btn">Buscar</button>
          <button className="om-btn add" onClick={() => setShowModal(true)}>
            + Agregar obra
          </button>
        </div>
      </header>

      <section className="om-grid">
        {obrasFiltradas.length === 0 && (
          <p className="om-empty">No hay obras. Agrega la primera.</p>
        )}

        {obrasFiltradas.map((obra) => (
          <article key={obra.id} className="om-card">
            <div className="om-img-placeholder">
              {obra.imagen ? (
                <img src={obra.imagen} alt={obra.nombre} />
              ) : (
                "IMG"
              )}
            </div>
            <div className="om-card-body">
              <h3 className="om-title">{obra.nombre}</h3>
              <p className="om-desc">{obra.descripcion}</p>
              <div className="om-footer">
                <span className="om-price">{obra.precio}</span>
                <button
                  className="om-btn delete"
                  onClick={() => handleDelete(obra.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Modal */}
      {showModal && (
        <div className="om-modal-backdrop">
          <div className="om-modal">
            <h2>Nueva obra</h2>
            <form className="om-form" onSubmit={handleAdd}>
              <input
                className="om-input"
                placeholder="Nombre de la obra"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
              <input
                className="om-input"
                placeholder="Breve descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
              <input
                className="om-input"
                placeholder="Precio (ej: S/ 10,000)"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
              />

              <div className="om-upload">
                <label htmlFor="imagen">📷 Subir imagen</label>
                <input
                  type="file"
                  id="imagen"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>

              {imagen && (
                <div className="om-preview">
                  <img src={imagen} alt="Previsualización" />
                </div>
              )}

              <div className="om-modal-actions">
                <button className="om-btn add" type="submit">
                  Guardar
                </button>
                <button
                  className="om-btn cancel"
                  type="button"
                  onClick={() => setShowModal(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
