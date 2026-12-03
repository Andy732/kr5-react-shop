export default function FormField({ label, name, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <small id={`error-${name}`} className="field-error">{error}</small>}
    </div>
  );
}
