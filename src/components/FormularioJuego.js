import { useEffect, useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import "./FormularioJuego.css";

function FormularioJuego() {
  const navigate = useNavigate();
  const [juegos, setJuegos] = useState([]);
  const [selectedId, setSelectedId] = useState(""); // ID del juego seleccionado
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  const [form, setForm] = useState({
    titulo: "",
    plataforma: "",
    genero: "",
    horasJugadas: 0,
    completado: false,
    portada: "",
  });

  // ------------------------
  // Cargar juegos al iniciar
  // ------------------------
  useEffect(() => {
    api.get("/juegos")
      .then(res => setJuegos(res.data))
      .catch(err => console.error("Error cargando juegos:", err));
  }, []);

  // ------------------------
  // Cuando seleccionan un juego → autollenar
  // ------------------------
  useEffect(() => {
    if (!selectedId) return;

    const juego = juegos.find(j => j._id === selectedId);
    if (juego) {
      setForm({
        titulo: juego.titulo,
        plataforma: juego.plataforma,
        genero: juego.genero,
        horasJugadas: juego.horasJugadas,
        completado: juego.completado,
        portada: juego.portada,
      });
    }
  }, [selectedId, juegos]);

  // ------------------------
  // Input handler
  // ------------------------
  const handleChange = (e) => {
    const { name: fieldName, value, type, checked } = e.target;

    setForm(prev => ({
      ...prev,
      [fieldName]: type === "checkbox" ? checked : value,
    }));

    if (fieldName === "portada") setImageError(false);
  };

  const handleImageError = () => setImageError(true);

  // ------------------------
  // Crear o Editar
  // ------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      ...form,
      titulo: form.titulo.trim(),
      plataforma: form.plataforma.trim(),
      genero: form.genero.trim(),
      horasJugadas: Number(form.horasJugadas),
      completado: Boolean(form.completado),
      portada: form.portada.trim(),
    };

    try {
      if (selectedId) {
        // EDITAR
        await api.put(`/juegos/${selectedId}`, data);
        alert("Juego actualizado ✔️");
      } else {
        // CREAR
        await api.post(`/juegos`, data);
        alert("Juego creado ✔️");
      }

      navigate("/biblioteca");
    } catch (error) {
      alert("Error al guardar el juego");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------------
  // Eliminar juego
  // ------------------------
  const handleDelete = async () => {
    if (!selectedId) return alert("Selecciona un juego primero.");

    if (!window.confirm("¿Seguro que quieres eliminar este juego?")) return;

    try {
      await api.delete(`/juegos/${selectedId}`);
      alert("Juego eliminado ❌");
      navigate("/biblioteca");
    } catch (err) {
      alert("Error al eliminar");
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>🎮 Administrar Juegos</h2>

      {/* Selector */}
      <label>Seleccionar juego:</label>
      <select
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
      >
        <option value="">-- Nuevo juego --</option>
        {juegos.map(j => (
          <option key={j._id} value={j._id}>
            {j.titulo}
          </option>
        ))}
      </select>

      <form onSubmit={handleSubmit} className="game-form">
        <label>Título:</label>
        <input name="titulo" value={form.titulo} onChange={handleChange} required />

        <label>Plataforma:</label>
        <input name="plataforma" value={form.plataforma} onChange={handleChange} required />

        <label>Género:</label>
        <input name="genero" value={form.genero} onChange={handleChange} />

        <label>Horas jugadas:</label>
        <input type="number" name="horasJugadas" value={form.horasJugadas} onChange={handleChange} />

        <label className="checkbox-label">
          <input type="checkbox" name="completado" checked={form.completado} onChange={handleChange} />
          Completado
        </label>

        <label>Portada (URL):</label>
        <input name="portada" value={form.portada} onChange={handleChange} />

        {form.portada && (
          <div className="image-preview">
            {imageError ? (
              <div className="image-error">Error cargando imagen</div>
            ) : (
              <img
                src={form.portada}
                alt="preview"
                onError={handleImageError}
                style={{ maxWidth: "200px" }}
              />
            )}
          </div>
        )}

        <button type="submit" disabled={loading}>
          {selectedId ? "Actualizar" : "Crear"}
        </button>

        {selectedId && (
          <button type="button" className="btn-delete" onClick={handleDelete}>
            Eliminar
          </button>
        )}
      </form>
    </div>
  );
}

export default FormularioJuego;
