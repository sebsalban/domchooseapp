// src/components/modals/EditFavoriteModal.jsx
import React, { useRef, useState } from "react";
import "../../styles/modals/EditFavoriteModal.css";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import ButtonIcon from '../../components/commons/ButtonIcon';
import ButtonText from "../commons/ButtonText";
import { addUniqueOptions, parseOptions } from "../../utils/options";
import useDialogAccessibility from "../../hooks/useDialogAccessibility";

const EditFavoriteModal = ({ onClose, onSave, initialTitle, initialOptions, isLoading = false }) => {
  const [title, setTitle] = useState(initialTitle || "");
  const [options, setOptions] = useState(initialOptions || []);
  const [newOption, setNewOption] = useState("");
  const dialogRef = useRef(null);
  useDialogAccessibility(dialogRef, onClose);

  const handleAddOption = () => {
    const incoming = parseOptions(newOption);
    if (!incoming.length) return;
    const result = addUniqueOptions(options, incoming);
    if (result.duplicates.length) toast.error("Se omitieron opciones repetidas.");
    if (result.options.length > 50) {
      toast.error("Cada lista admite hasta 50 opciones.");
      return;
    }
    setOptions(result.options);
    setNewOption("");
  };

  const handleRemoveOption = (optToRemove) => {
    setOptions(prev => prev.filter(opt => opt !== optToRemove));
  };

  const handleEditList = () => {
    if (!title.trim() || options.length < 2) {
      toast.error("Escribe un nombre y conserva al menos dos opciones.");
      return;
    }
    onSave(title, options);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div ref={dialogRef} className="modal-content-edit" role="dialog" aria-modal="true" aria-label={`Editar lista ${initialTitle}`} tabIndex={-1} onClick={(event) => event.stopPropagation()}>
        <div className="modal-header-edit">
          <h3 className="modal-title-edit">Editar lista favorita</h3>
          <ButtonIcon title="Cerrar" icon={X} onClick={onClose} size={16} className="close-button" />
        </div>
        <input
          className="optionInput"
          type="text"
          aria-label="Nombre de la lista"
          maxLength={60}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <input
          className="optionInput"
          placeholder="Añadir opción u opciones (coma para separar)"
          aria-label="Añadir opciones"
          maxLength={4000}
          value={newOption}
          name="Edit alias"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleAddOption();
            }
          }}
          onChange={(e) => setNewOption(e.target.value)}
        />
        <ButtonText className="btnText" title={'AÑADIR OPCIONES'} onClick={handleAddOption} disabled={isLoading}/>
        <div className="registered-options">
          {options.map((opt, i) => (
            <ButtonText className="btnText" key={`${opt}-${i}`} title={opt} ariaLabel={`Quitar ${opt}`} onClick={() => handleRemoveOption(opt)} disabled={isLoading}/>
          ))}
        </div>
        <div className="button-group centered">
          <ButtonText className="btnText" title={isLoading ? "GUARDANDO…" : 'GUARDAR CAMBIOS'} onClick={handleEditList} disabled={isLoading}/>
        </div>
      </div>
    </div>
  );
};

export default EditFavoriteModal;
