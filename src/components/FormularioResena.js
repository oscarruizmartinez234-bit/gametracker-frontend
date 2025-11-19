import { useEffect, useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import "./FormularioResena.css";

function FormularioResena() {
  const navigate = useNavigate();
  const [resenas, setResenas] = useState([]);
  const [juegos, setJuegos] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  
  const [form, setForm] = useState({
    juegoId: "",
    autor: "",
    calificacion: 0,
    comentario: "",
  });

  useEffect(() => {
    api.get("/resenas")
      .then(res => setResenas(res.data))
      .catch(err => console.error("Error cargando reseñas:", err));

    api.get("/juegos")
      .then(res => setJuegos(res.data))
      .catch(err => console.error("Error cargando juegos:", err));
  }, []);

  useEffect(() => {
    if (!selectedId) return;

    const r = resenas.find(x => x._id === selectedId);
    if (r) {
      setForm({
        juegoId: r.juego?._id || "",
        autor: r.autor || "",
        calificacion: r.puntuacion,
        comentario: r.comentario,
      });
    }
  }, [selectedId, resenas]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm(prev => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      juego: form.juegoId,
      autor: form.autor.trim(),
      puntuacion: Number(form.calificacion),
      comentario: form.comentario.trim(),
    };

    try {
      if (selectedId) {
        await api.put(`/resenas/${selectedId}`, data);
        alert("Reseña actualizada ✔️");
      } else {
        await api.post("/resenas", data);
        alert("Reseña creada ✔️");
      }

      navigate("/resenas");
    } catch (err) {
      console.error(err);
      alert("Error al guardar la reseña");
    }
  };

  const handleDelete = async () => {
    if (!selectedId) return alert("Selecciona una reseña primero.");
    if (!window.confirm("¿Seguro que quieres eliminar esta reseña?")) return;

    try {
      await api.delete(`/resenas/${selectedId}`);
      alert("Reseña eliminada ❌");
      navigate("/resenas");
    } catch (err) {
      console.error(err);
      alert("Error al eliminar");
    }
  };

  return (
    <div className="resena-container">
      <h2>📝 Administrar Reseñas</h2>

      <label>Seleccionar reseña:</label>
      <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
        <option value="">-- Nueva reseña --</option>
        {resenas.map(r => (
          <option key={r._id} value={r._id}>
            {r.comentario?.slice(0, 30)}...
          </option>
        ))}
      </select>

      <form onSubmit={handleSubmit} className="resena-form">
        <label>Juego:</label>
        <select id="juegoId" value={form.juegoId} onChange={handleChange} required>
          <option value="">-- Selecciona un juego --</option>
          {juegos.map(j => (
            <option key={j._id} value={j._id}>
              {j.titulo}
            </option>
          ))}
        </select>

        <label>Autor:</label>
        <input
          type="text"
          id="autor"
          value={form.autor}
          onChange={handleChange}
          required
        />

        <label>Calificación (1-10):</label>
        <input
          type="number"
          id="calificacion"
          value={form.calificacion}
          min="1"
          max="10"
          onChange={handleChange}
          required
        />

        <label>Comentario:</label>
        <textarea
          id="comentario"
          value={form.comentario}
          onChange={handleChange}
          rows="4"
          required
        />

        <button type="submit">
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

export default FormularioResena;
