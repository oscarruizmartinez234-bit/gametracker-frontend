import { useEffect, useState } from "react";
import { api } from "../api";
import TarjetaJuego from "./TarjetaJuego";
import "./BibliotecaJuegos.css";

function BibliotecaJuegos() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerJuegos = async () => {
      try {
        const res = await api.get("/juegos");
        setJuegos(res.data);
      } catch (error) {
        console.error("Error al obtener los juegos:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerJuegos();
  }, []);

  if (cargando) return <p className="cargando">Cargando juegos...</p>;

  return (
    <div className="biblioteca-container">
      <h2 className="biblioteca-titulo">🎮 Biblioteca de Juegos</h2>

      {juegos.length === 0 ? (
        <p className="biblioteca-vacia">No hay juegos registrados aún.</p>
      ) : (
        <div className="biblioteca-grid">
          {juegos.map((juego) => (
            <TarjetaJuego key={juego._id} juego={juego} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BibliotecaJuegos;
