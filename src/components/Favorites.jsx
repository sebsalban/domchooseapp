// src/components/Favorites.jsx
import React, { useCallback, useEffect, useState } from "react";
import "../styles/Favorites.css";
import 'react-toastify/dist/ReactToastify.css';
import Menu from './commons/Menu';
import ButtonIcon from '../components/commons/ButtonIcon';
import ButtonText from '../components/commons/ButtonText';
import AddFavoriteModal from "../components/modals/AddFavoriteModal";
import RandomOptionModal from "../components/modals/RandomOptionModal";
import EditFavoriteModal from "../components/modals/EditFavoriteModal";
import LoaderOverlay from "../components/loaders/LoaderOverlay";
import DeleteConfirmationModal from "../components/modals/DeleteConfirmationModal";
import ViewFavoriteModal from "../components/modals/ViewFavoriteModal";
import FavoriteCard from '../components/commons/FavoriteCard';
import { toast, ToastContainer, Slide } from 'react-toastify';
import { getFavoriteLists, saveFavoriteList, deleteFavoriteList } from "../firebase/favoriteService";
import { Plus, Search } from "lucide-react";

const Favorites = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [listToDelete, setListToDelete] = useState(null);
  const [title, setTitle] = useState("");
  const [options, setOptions] = useState("");
  const [favoriteLists, setFavoriteLists] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [search, setSearch] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [listToEdit, setListToEdit] = useState(null);
  const [listToView, setListToView] = useState(null);

  const [showShuffleModal, setShowShuffleModal] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [shuffledOption, setShuffledOption] = useState("");

  const fetchFavorites = useCallback(async () => {
    setIsFetching(true);
    try {
      const lists = await getFavoriteLists();
      setFavoriteLists(lists);
      setFetchError(false);
    } catch (error) {
      setFetchError(true);
    } finally {
      setIsFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const handleSaveFavorite = async () => {
    setIsLoading(true);
    const parsedOptions = options.split(/[\n,]+/).map((opt) => opt.trim()).filter(Boolean);
    try {
      await saveFavoriteList(title, parsedOptions);
      setShowModal(false);
      setTitle("");
      setOptions("");
      await fetchFavorites();
      toast.success("Lista guardada.");
    } catch (err) {
      toast.error(err.message || "No se pudo guardar la lista.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseAdd = () => {
    if (isLoading) return;
    setShowModal(false);
    setTitle("");
    setOptions("");
  };

  const handleDeleteClick = (listId) => {
    setListToDelete(listId);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!listToDelete) return;
    setIsLoading(true);
    try {
      await deleteFavoriteList(listToDelete);
      setFavoriteLists(prev => prev.filter(list => list.id !== listToDelete));
      toast.success("Lista eliminada.");
      setShowDeleteModal(false);
      setListToDelete(null);
    } catch (error) {
      toast.error(error.message || "No se pudo eliminar la lista.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = (list) => {
    setListToEdit(list);
    setShowEditModal(true);
  };

  const handleViewClick = (list) => {
    setListToView(list);
  };

  const handleSaveEditedList = async (updatedTitle, updatedOptions) => {
    if (!listToEdit?.id) return;
    setIsLoading(true);
    try {
      await saveFavoriteList(updatedTitle, updatedOptions, listToEdit.id);
      toast.success("Lista actualizada.");
      await fetchFavorites();
      setShowEditModal(false);
    } catch (err) {
      toast.error(err.message || "No se pudo actualizar la lista.");
    } finally {
      setIsLoading(false);
    }
  };

  const visibleLists = favoriteLists.filter((list) =>
    list.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())
  );

  const handleShuffle = (optionsArray) => {
    if (!optionsArray || optionsArray.length < 2) return;
    const randomIndex = Math.floor(Math.random() * optionsArray.length);
    setShuffledOption(optionsArray[randomIndex]);
    setShuffledOptions(optionsArray);
    setShowShuffleModal(true);
  };

  return (
    <div className="favorites">
      <Menu />
      <div className="favorite-grid">
        <div className="favorites-header">
          <h2 className="favorites-title">Favoritos</h2>
          <ButtonIcon title="Crear una lista" className="iconButton" onClick={() => setShowModal(true)} icon={Plus} size={18} />
        </div>

        {!isFetching && !fetchError && favoriteLists.length > 0 && (
          <label className="favorites-search">
            <Search size={18} aria-hidden="true" />
            <span className="visually-hidden">Buscar listas</span>
            <input
              type="search"
              placeholder="Buscar listas…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        )}

        {isFetching
          ? <div className="favorites-loading" role="status" aria-live="polite">Cargando listas…</div>
          : fetchError
            ? <div className="favorites-empty" role="alert">
                <p>No se pudieron cargar las listas. Comprueba tu conexión.</p>
                <ButtonText className="btnText" title="REINTENTAR" onClick={fetchFavorites} />
              </div>
            : visibleLists.length === 0
              ? <div className="favorites-empty" role="status">
                  <p>{search ? "No hay listas que coincidan con tu búsqueda." : "Aún no tienes listas guardadas."}</p>
                  {!search && <ButtonText className="btnText" title="CREAR MI PRIMERA LISTA" onClick={() => setShowModal(true)} />}
                </div>
              : visibleLists.map((list) => (
              <FavoriteCard
                key={list.id}
                title={list.title}
                onEdit={() => handleEditClick(list)}
                onShuffle={() => handleShuffle(list.options)}
                canShuffle={list.options.length >= 2}
                onDelete={() => handleDeleteClick(list.id)}
                onView={() => handleViewClick(list)}
              />
              ))}

      </div>

      {showModal && (
        <AddFavoriteModal
          onClose={handleCloseAdd}
          onSave={handleSaveFavorite}
          isLoading={isLoading}
          title={title}
          setTitle={setTitle}
          options={options}
          setOptions={setOptions}
        />
      )}

      {showDeleteModal && (
        <DeleteConfirmationModal
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleConfirmDelete}
          isLoading={isLoading}
        />
      )}

      {showShuffleModal && (
        <RandomOptionModal
          option={shuffledOption}
          onClose={() => setShowShuffleModal(false)}
          options={shuffledOptions}
        />
      )}

      {showEditModal && listToEdit && (
        <EditFavoriteModal
          initialTitle={listToEdit.title}
          initialOptions={listToEdit.options}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveEditedList}
          isLoading={isLoading}
        />
      )}

      {listToView && (
        <ViewFavoriteModal list={listToView} onClose={() => setListToView(null)} />
      )}

      {isLoading && <LoaderOverlay />}
      <ToastContainer
        position="bottom-center"
        autoClose={1500}
        hideProgressBar={true}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Slide}
      />
    </div>
  );
};

export default Favorites;
