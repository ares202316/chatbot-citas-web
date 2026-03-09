import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

const handleLogin = async (e)=>{

e.preventDefault()

setError("")

try{

const res = await api.post("/login",form)

localStorage.setItem("user",JSON.stringify(res.data.user))

navigate("/dashboard")

}catch{

setError("Usuario o contraseña incorrectos")

}

}

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <h1>MedAdmin</h1>
          <p>Sistema administrativo de citas médicas</p>
        </div>

        <div className="login-card">
          <h2>Bienvenido</h2>
          <p>Ingresa con tu usuario para acceder al panel.</p>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Usuario</label>
              <input
                type="text"
                placeholder="Ingresa tu usuario"
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                placeholder="Ingresa tu contraseña"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="primary-btn full-btn">
              Iniciar sesión
            </button>
          </form>
        </div>
      </div>

      <div className="login-right">
        <div className="login-info-card">
          <h2>Frontend Profesional</h2>
          <p>
            Dashboard moderno, navegación lateral, tablas limpias y formularios
            visuales para administrar doctores, pacientes, citas y horarios.
          </p>
        </div>
      </div>
    </div>
  );
}