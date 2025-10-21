import { useState, useEffect } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import "./FormularioResena.css";

function FormularioResena() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    juego: "",
    autor: "",
    puntuacion: 3,
    comentario: "",
  });
  const [juegos, setJuegos] = useState([]);

  useEffect(() => {
    const cargarJuegos = async () => {
      try {
        const res = await api.get("/juegos");
        setJuegos(res.data);
      } catch (error) {
        console.error("Error al cargar juegos:", error);
      }
    };
    cargarJuegos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/resenas", form);
      alert("Reseña agregada correctamente ✅");
      navigate("/resenas");
    } catch (error) {
      console.error("Error al agregar la reseña:", error);
      alert("Error al guardar la reseña ❌");
    }
  };

  return (
    <div className="review-container">
      <h2>📝 Escribir Reseña</h2>
      <form onSubmit={handleSubmit} className="review-form">
        <label>Juego:</label>
        <select
          name="juego"
          value={form.juego}
          onChange={handleChange}
          required
        >
          <option value="">Selecciona un juego</option>
          {juegos.map((j) => (
            <option key={j._id} value={j._id}>
              {j.titulo}
            </option>
          ))}
        </select>

        <label>Autor:</label>
        <input
          type="text"
          name="autor"
          value={form.autor}
          onChange={handleChange}
          required
        />

        <label>Puntuación (1 a 5):</label>
        <input
          type="number"
          name="puntuacion"
          value={form.puntuacion}
          min="1"
          max="5"
          onChange={handleChange}
          required
        />

        <label>Comentario:</label>
        <textarea
          name="comentario"
          value={form.comentario}
          onChange={handleChange}
          placeholder="Escribe tu opinión sobre el juego..."
          rows="4"
        ></textarea>

        <button type="submit">Guardar Reseña</button>
      </form>
    </div>
  );
}

export default FormularioResena;
