import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import BibliotecaJuegos from "./components/BibliotecaJuegos";
import FormularioJuego from "./components/FormularioJuego";
import ListaResenas from "./components/ListaResenas";
import FormularioResena from "./components/FormularioResena";
import EstadisticasPersonales from "./components/EstadisticasPersonales";
import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./components/Home";



function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    return stored ? stored === "true" : true;
  });

  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <Router>
      <div className="App">
        <Navbar toggleTheme={toggleTheme} darkMode={darkMode} />
        <div className="container" style={{ paddingTop: "80px" }}>
        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/biblioteca" element={<BibliotecaJuegos />} />
  <Route path="/juego/nuevo" element={<FormularioJuego />} />
  <Route path="/resenas" element={<ListaResenas />} />
  <Route path="/resena/nueva" element={<FormularioResena />} />
  <Route path="/estadisticas" element={<EstadisticasPersonales />} />
</Routes>


        </div>
      </div>
    </Router>
  );
}

export default App;
