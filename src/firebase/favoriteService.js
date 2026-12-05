// src/firebase/favoriteService.js
import { collection, addDoc, getDocs, doc, deleteDoc, setDoc } from "firebase/firestore";
import { db, serverTimestamp } from "../firebaseConfig";
import { validateFavoriteList } from "../utils/options";

const favoriteRef = collection(db, "favoriteLists");

export const saveFavoriteList = async (title, options, id = null) => {
  const data = validateFavoriteList(title, options);
  if (id) {
    const listRef = doc(db, "favoriteLists", id);
    await setDoc(listRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
  } else {
    const collectionRef = collection(db, "favoriteLists");
    await addDoc(collectionRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
};

export const getFavoriteLists = async () => {
  try {
    const snapshot = await getDocs(favoriteRef);
    return snapshot.docs
      .map((document) => {
        const data = document.data();
        return {
          id: document.id,
          title: typeof data.title === "string" ? data.title : "Lista sin nombre",
          options: Array.isArray(data.options) ? data.options.filter((option) => typeof option === "string") : [],
          createdAt: data.createdAt || null,
          updatedAt: data.updatedAt || null,
        };
      })
      .sort((a, b) => a.title.localeCompare(b.title, "es", { sensitivity: "base" }));
  } catch (error) {
    console.error("Error fetching favorite lists:", error);
    throw error;
  }
};

export const deleteFavoriteList = async (id) => {
  if (typeof id !== "string" || !id.trim()) throw new Error("Falta el identificador de la lista.");
  try {
    await deleteDoc(doc(db, "favoriteLists", id));
  } catch (error) {
    console.error("Error deleting favorite list: ", error);
    throw error;
  }
};
