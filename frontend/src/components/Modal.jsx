export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return <div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}>
    <div className="modal-head"><h3>{title}</h3><button className="secondary" onClick={onClose}>X</button></div>
    <div>{children}</div>
  </div></div>;
}
