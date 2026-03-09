export default function PageHeader({ title, subtitle, buttonText, onClick }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {buttonText && (
        <button className="primary-btn" onClick={onClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
}