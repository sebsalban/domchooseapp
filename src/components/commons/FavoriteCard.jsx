// src/components/commons/FavoriteCard.jsx
import React from 'react';
import ButtonIcon from './ButtonIcon';
import { Eye, Pencil, Shuffle, Trash2 } from 'lucide-react';

const FavoriteCard = ({
  title = '',
  onView,
  onEdit,
  onShuffle,
  onDelete,
  canShuffle = true,
}) => {
  return (
    <div className="favorite-card">
      <h3 className="card-title">
        {title.toUpperCase()}
      </h3>
      <div className="card-buttons">
        <ButtonIcon
          title="VER OPCIONES"
          aria-label={`Ver opciones de ${title}`}
          onClick={onView}
          icon={Eye}
          size={16}
          className="iconButton"
        />
        <div className="button-column">
          <ButtonIcon
          title="EDITAR"
          aria-label={`Editar ${title}`}
            onClick={onEdit}
            icon={Pencil}
            size={16}
            className="iconButton"
          />
          <ButtonIcon
            title="ELEGIR AL AZAR"
            aria-label={`Elegir al azar de ${title}`}
            onClick={onShuffle}
            icon={Shuffle}
            size={16}
            className="iconButton"
            disabled={!canShuffle}
          />
        </div>
        <ButtonIcon
          title="ELIMINAR"
          aria-label={`Eliminar ${title}`}
          onClick={onDelete}
          icon={Trash2}
          size={16}
          className="iconButton"
        />
      </div>
    </div>
  );
};

export default FavoriteCard;
