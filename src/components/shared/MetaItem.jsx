function MetaItem({ label, value }) {
  return (
    <div className="meta-card">
      <span>{label}</span>
      <strong>{value || "-"}</strong>
    </div>
  );
}

export default MetaItem;
