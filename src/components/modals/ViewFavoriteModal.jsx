import React, { useRef } from "react";
import { X } from "lucide-react";
import ButtonIcon from "../commons/ButtonIcon";
import "../../styles/modals/ViewFavoriteModal.css";
import useDialogAccessibility from "../../hooks/useDialogAccessibility";

const ViewFavoriteModal = ({ list, onClose }) => {
  const dialogRef = useRef(null);
  useDialogAccessibility(dialogRef, onClose);
  return (
  <div className="modal-overlay" onClick={onClose}>
    <div ref={dialogRef} className="modal-content-view" role="dialog" aria-modal="true" aria-label={`Opciones de ${list.title}`} tabIndex={-1} onClick={(event) => event.stopPropagation()}>
      <div className="view-modal-header">
        <h2>{list.title}</h2>
        <ButtonIcon title="Cerrar" icon={X} onClick={onClose} size={16} className="close-button" />
      </div>
      <ul className="favorite-options-list">
        {(list.options || []).map((option, index) => (
          <li key={`${option}-${index}`}>{option}</li>
        ))}
      </ul>
    </div>
  </div>
  );
};

export default ViewFavoriteModal;
