import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import "./FormularioJuego.css";

function FormularioJuego() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    titulo: "",
    plataforma: "",
    genero: "",
    horasJugadas: 0,
    completado: false,
    portada: "",
  });
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setForm(prev => ({
      ...prev, 
      [name]: type === "checkbox" ? checked : value
    }));
    
    // Resetear error de imagen cuando se cambia la URL
    if (name === "portada") {
      setImageError(false);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Preparar datos para enviar
    const juegoData = {
      titulo: form.titulo.trim(),
      plataforma: form.plataforma.trim(),
      genero: form.genero.trim(),
      horasJugadas: parseInt(form.horasJugadas) || 0,
      completado: Boolean(form.completado),
      portada: form.portada.trim()
    };

    console.log("Enviando datos:", juegoData);
    
    try {
      const response = await api.post("/juegos", juegoData);
      console.log("Respuesta del servidor:", response);
      alert("Juego agregado correctamente 🎮");
      navigate("/biblioteca"); // Cambié a biblioteca para ver los resultados
    } catch (error) {
      console.error("Error completo:", error);
      
      // Mostrar mensaje de error más específico
      if (error.response) {
        // El servidor respondió con un código de error
        console.error("Datos del error:", error.response.data);
        alert(`Error ${error.response.status}: ${error.response.data.message || "No se pudo agregar el juego"}`);
      } else if (error.request) {
        // La petición fue hecha pero no se recibió respuesta
        console.error("No se recibió respuesta:", error.request);
        alert("Error de conexión: No se pudo contactar al servidor");
      } else {
        // Algo pasó al configurar la petición
        console.error("Error:", error.message);
        alert("Error: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>➕ Agregar Juego</h2>
      <form onSubmit={handleSubmit} className="game-form">
        <label>Título:</label>
        <input
          type="text"
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          required
        />

        <label>Plataforma:</label>
        <input
          type="text"
          name="plataforma"
          value={form.plataforma}
          onChange={handleChange}
          required
        />

        <label>Género:</label>
        <input
          type="text"
          name="genero"
          value={form.genero}
          onChange={handleChange}
          placeholder="Ej: Acción, Aventura, RPG..."
        />

        <label>Horas jugadas:</label>
        <input
          type="number"
          name="horasJugadas"
          value={form.horasJugadas}
          onChange={handleChange}
          min="0"
          step="1"
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="completado"
            checked={form.completado}
            onChange={handleChange}
          />
          ¿Completado?
        </label>

        <label>URL de portada (opcional):</label>
        <input
          type="url"
          name="portada"
          value={form.portada}
          onChange={handleChange}
          placeholder="https://ejemplo.com/imagen.jpg"
        />

        {/* Previsualización de la imagen */}
        {form.portada && (
          <div className="image-preview">
            <p>Vista previa de la portada:</p>
            {imageError ? (
              <div className="image-error">
                ❌ No se puede cargar la imagen. Verifica la URL.
              </div>
            ) : (
              <img 
                src={form.portada} 
                alt="Vista previa de la portada"
                onError={handleImageError}
                onLoad={() => setImageError(false)}
                style={{ maxWidth: "200px", maxHeight: "200px" }}
              />
            )}
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Guardar"}
        </button>
      </form>
    </div>
  );
}

export default FormularioJuego;