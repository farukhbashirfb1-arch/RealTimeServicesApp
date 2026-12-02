import Modal from './Modal';
export default function ConfirmModal({ open, title='Confirm', message, onConfirm, onClose }) {
  return <Modal open={open} title={title} onClose={onClose}>
    <p>{message}</p>
    <div className="row" style={{marginTop:12}}><button onClick={onConfirm}>Confirm</button><button className="secondary" onClick={onClose}>Cancel</button></div>
  </Modal>;
}
