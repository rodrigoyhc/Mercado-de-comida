import { useEffect, useRef } from 'react';

export default function ConfirmDeleteModal({
  isOpen,
  itemName,
  deleting,
  onCancel,
  onConfirm,
}) {
  const cancelBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    cancelBtnRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !deleting) {
        onCancel();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, deleting, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget && !deleting) onCancel();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        aria-describedby="confirm-delete-desc"
      >
        <h2 id="confirm-delete-title" className="modal-title">
          ¿Eliminar este puesto?
        </h2>
        <p id="confirm-delete-desc" className="modal-body">
          Esta acción eliminará permanentemente a <strong>{itemName}</strong> del
          catálogo y no se puede deshacer.
        </p>

        <div className="modal-actions">
          <button
            ref={cancelBtnRef}
            type="button"
            className="metro-btn metro-btn--cancel"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="metro-btn metro-btn--danger"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Eliminando...' : 'Sí, eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}
