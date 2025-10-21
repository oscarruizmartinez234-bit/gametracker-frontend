import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ toggleTheme, darkMode }) {
  return (
    <nav className="nav-bar">
      <div className="nav-logo">
        <Link to="/" className="nav-logo-link">
          🎮 GameTracker
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/biblioteca">Biblioteca</Link>
        <Link to="/juego/nuevo">Agregar Juego</Link>
        <Link to="/resenas">Reseñas</Link>
        <Link to="/resena/nueva">Escribir Reseña</Link>
        <Link to="/estadisticas">Estadísticas</Link>

        <button onClick={toggleTheme} className="theme-toggle">
          {darkMode ? "🌞" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
