import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div>
      <div className="dashboard-grid">
        <StatCard title="Doctores" value="24" subtitle="Especialistas registrados" />
        <StatCard title="Pacientes" value="180" subtitle="Pacientes activos" />
        <StatCard title="Citas" value="56" subtitle="Programadas hoy" />
        <StatCard title="Horarios" value="32" subtitle="Bloques disponibles" />
      </div>

      <div className="welcome-panel">
        <h2>Bienvenido al sistema</h2>
        <p>
          Desde este panel podrás administrar la información principal del
          chatbot de citas médicas.
        </p>
      </div>
    </div>
  );
}