import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";
import "./FormularioJuego.css"; // reutiliza estilos

function EditarJuego() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    titulo: "",
    plataforma: "",
    genero: "",
    horasJugadas: 0,
    completado: false,
    portada: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await api.get(`/juegos/${id}`);
        const j = res.data;
        // mapear campos del backend al form
        setForm({
          titulo: j.titulo || "",
          plataforma: j.plataforma || "",
          genero: j.genero || "",
          horasJugadas: j.horasJugadas || 0,
          completado: !!j.completado,
          portada: j.portada || "",
        });
      } catch (err) {
        console.error("No se pudo cargar el juego:", err);
        alert("Error al cargar el juego.");
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/juegos/${id}`, form); // actualización parcial/total según backend
      alert("Juego actualizado ✅");
      navigate("/biblioteca");
    } catch (err) {
      console.error("Error al actualizar:", err);
      alert("No se pudo actualizar el juego.");
    }
  };

  if (loading) return <p>Cargando juego...</p>;

  return (
    <div className="form-container">
      <h2>✏️ Editar Juego</h2>
      <form className="game-form" onSubmit={handleSubmit}>
        <label>Título</label>
        <input name="titulo" value={form.titulo} onChange={handleChange} required />

        <label>Plataforma</label>
        <input name="plataforma" value={form.plataforma} onChange={handleChange} required />

        <label>Género</label>
        <input name="genero" value={form.genero} onChange={handleChange} />

        <label>Horas jugadas</label>
        <input type="number" name="horasJugadas" value={form.horasJugadas} onChange={handleChange} />

        <label className="checkbox-label">
          <input type="checkbox" name="completado" checked={form.completado} onChange={handleChange} />
          ¿Completado?
        </label>

        <label>URL de portada</label>
        <input name="portada" value={form.portada} onChange={handleChange} />

        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
          <button type="submit">Guardar cambios</button>
          <button type="button" onClick={() => navigate("/biblioteca")} style={{ background: "#777" }}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}

export default EditarJuego;
