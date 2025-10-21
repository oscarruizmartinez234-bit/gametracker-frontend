import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>🎮 GameTracker</h1>
        <p>
          Organiza tus juegos, lleva registro de tus horas jugadas
          y comparte reseñas con otros gamers.
        </p>
        <Link to="/biblioteca" className="home-btn">
          Entrar a la Biblioteca
        </Link>
      </div>
    </div>
  );
}

export default Home;
