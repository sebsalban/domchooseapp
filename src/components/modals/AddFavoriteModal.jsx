// src/components/modals/AddFavoriteModal.jsx
import React, { useRef } from "react";
import ButtonIcon from '../../components/commons/ButtonIcon';
import ButtonText from "../commons/ButtonText";
import { X } from "lucide-react";
import "../../styles/modals/AddFavoriteModal.css";
import useDialogAccessibility from "../../hooks/useDialogAccessibility";

const AddFavoriteModal = ({
    onClose,
    onSave,
    title,
    setTitle,
    options,
    setOptions,
    isLoading = false,
  }) => {
    const dialogRef = useRef(null);
    useDialogAccessibility(dialogRef, onClose);

    const handleSave = (event) => {
      event.preventDefault();
      onSave();
    };

  return (
    <div className="modal-overlay" onClick={onClose}>
     <div ref={dialogRef} className="modal-content-add" role="dialog" aria-modal="true" aria-label="Crear lista de favoritos" tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-add">
          <h2 className="modal-title-add">Nueva lista favorita</h2>
          <ButtonIcon title="Cerrar" icon={X} onClick={onClose} size={16} className="close-button" />
        </div>
        <form className="modal-body" onSubmit={handleSave}>
          <input
              className="modal-input"
              type="text"
              placeholder="Nombre de la lista"
              aria-label="Nombre de la lista"
              maxLength={60}
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
              className="modal-textarea"
              placeholder="Escribe al menos dos opciones, separadas por comas o saltos de línea"
              aria-label="Opciones de la lista"
              maxLength={4100}
              required
              value={options}
              onChange={(e) => setOptions(e.target.value)}
          />
          <div className="button-group centered">
            <ButtonText className="btnText" title={isLoading ? "GUARDANDO…" : "GUARDAR LISTA"} type="submit" disabled={isLoading}/>
          </div>
        </form>
     </div>
    </div>
  );
};

export default AddFavoriteModal;
