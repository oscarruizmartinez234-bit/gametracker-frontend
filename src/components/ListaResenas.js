import { useEffect, useState } from "react";
import { api } from "../api";
import "./ListaResenas.css";

function ListaResenas() {
  const [resenas, setResenas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerResenas = async () => {
      try {
        const res = await api.get("/resenas");
        setResenas(res.data);
      } catch (error) {
        console.error("Error al obtener las reseñas:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerResenas();
  }, []);

  if (cargando) return <p className="loading">Cargando reseñas...</p>;

  return (
    <div className="reviews-container">
      <h2>💬 Reseñas de Juegos</h2>

      {resenas.length === 0 ? (
        <p className="no-reviews">No hay reseñas registradas aún.</p>
      ) : (
        <div className="reviews-grid">
          {resenas.map((resena) => (
            <div key={resena._id} className="review-card">
              <h3>{resena.juego?.titulo || "Juego desconocido"}</h3>
              <div className="review-meta">
                <span className="author">✍ {resena.autor}</span>
                <span className="rating">
                  {"⭐".repeat(resena.puntuacion)}{" "}
                  <span className="out-of">({resena.puntuacion}/5)</span>
                </span>
              </div>
              <p className="review-comment">"{resena.comentario}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaResenas;
