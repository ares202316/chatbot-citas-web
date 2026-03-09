import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  CalendarDays,
  Clock3,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Doctores", path: "/doctors", icon: <Stethoscope size={18} /> },
    { name: "Pacientes", path: "/patients", icon: <Users size={18} /> },
    { name: "Citas", path: "/appointments", icon: <CalendarDays size={18} /> },
    { name: "Horarios", path: "/schedules", icon: <Clock3 size={18} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>MedAdmin</h2>
        <p>Chatbot Citas</p>
      </div>

      <nav className="sidebar-nav">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${
              location.pathname === item.path ? "active" : ""
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}