export default function StatCard({ title, value, subtitle }) {
  return (
    <div className="stat-card">
      <div>
        <p className="stat-title">{title}</p>
        <h2>{value}</h2>
        <span className="stat-subtitle">{subtitle}</span>
      </div>
    </div>
  );
}