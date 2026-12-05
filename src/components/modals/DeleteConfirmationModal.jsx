// src/components/modals/DeleteConfirmationModal.jsx
import React, { useRef } from "react";
import ButtonText from "../commons/ButtonText";
import "../../styles/modals/DeleteConfirmationModal.css";
import useDialogAccessibility from "../../hooks/useDialogAccessibility";

const DeleteConfirmationModal = ({ onClose, onConfirm, isLoading = false}) => {
  const dialogRef = useRef(null);
  useDialogAccessibility(dialogRef, onClose);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div ref={dialogRef} className="modal-content-delete" role="dialog" aria-modal="true" aria-label="Confirmar eliminación" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h2>¿Quieres eliminar esta lista?</h2>
        </div>
        <div className="modal-body-confirm-buttons">
          <ButtonText className="btnText" title={'CANCELAR'} onClick={onClose} disabled={isLoading}/>
          <ButtonText className="btnText" title={isLoading ? "ELIMINANDO…" : 'ELIMINAR'} onClick={onConfirm} disabled={isLoading}/>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
