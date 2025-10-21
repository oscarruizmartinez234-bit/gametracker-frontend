import { useState } from "react";
import "./TarjetaJuego.css";

function TarjetaJuego({ juego }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="game-card">
      {juego.portada && !imageError ? (
        <img
          src={juego.portada}
          alt={`Portada de ${juego.titulo}`}
          className="game-cover"
          onError={handleImageError}
          loading="lazy"
        />
      ) : (
        <div className="game-placeholder">
          🎮
          {juego.portada && imageError && (
            <div className="image-error-small">⚠️</div>
          )}
        </div>
      )}

      <div className="game-info">
        <h3>{juego.titulo}</h3>
        <p><strong>Plataforma:</strong> {juego.plataforma}</p>
        <p><strong>Género:</strong> {juego.genero || "N/A"}</p>
        <p><strong>Horas jugadas:</strong> {juego.horasJugadas || 0}</p>
        <p><strong>Completado:</strong> {juego.completado ? "✅" : "❌"}</p>
      </div>
    </div>
  );
}

export default TarjetaJuego;