export default function Topbar() {
  return (
    <header className="topbar">
      <div>
        <h3>Panel Administrativo</h3>
        <p>Gestión de chatbot de citas médicas</p>
      </div>

      <div className="topbar-user">
        <div className="avatar">A</div>
        <div>
          <strong>Administrador</strong>
          <p>Prototipo</p>
        </div>
      </div>
    </header>
  );
}