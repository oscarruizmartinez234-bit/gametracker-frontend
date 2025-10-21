import { useEffect, useState } from "react";
import { api } from "../api";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  CartesianGrid,
} from "recharts";
import "./EstadisticasPersonales.css";

function EstadisticasPersonales() {
  const [stats, setStats] = useState({
    totalJuegos: 0,
    completados: 0,
    horasTotales: 0,
  });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerEstadisticas = async () => {
      try {
        const res = await api.get("/juegos");
        const juegos = res.data;

        const completados = juegos.filter((j) => j.completado).length;
        const horasTotales = juegos.reduce(
          (acc, j) => acc + (j.horasJugadas || 0),
          0
        );

        setStats({
          totalJuegos: juegos.length,
          completados,
          horasTotales,
        });
      } catch (error) {
        console.error("Error al obtener estadísticas:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerEstadisticas();
  }, []);

  if (cargando)
    return <p className="cargando">Cargando estadísticas...</p>;

  const dataPie = [
    { name: "Completados", value: stats.completados },
    { name: "Pendientes", value: stats.totalJuegos - stats.completados },
  ];

  const dataBar = [
    { name: "Juegos", total: stats.totalJuegos },
    { name: "Completados", total: stats.completados },
    { name: "Horas", total: stats.horasTotales },
  ];

  const COLORS = ["#00bcd4", "#7b61ff"];

  return (
    <div className="stats-container">
      <h2 className="stats-title">📊 Estadísticas Personales</h2>

      <div className="stats-cards">
        <div className="stat-card">
          <h3>{stats.totalJuegos}</h3>
          <p>Total de Juegos</p>
        </div>
        <div className="stat-card">
          <h3>{stats.completados}</h3>
          <p>Juegos Completados</p>
        </div>
        <div className="stat-card">
          <h3>{stats.horasTotales}</h3>
          <p>Horas Jugadas</p>
        </div>
      </div>

      <div className="stats-charts">
        <div className="chart">
          <h4>Completados vs Pendientes</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={dataPie}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {dataPie.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart">
          <h4>Resumen General</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataBar}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="total" fill="#00bcd4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default EstadisticasPersonales;
