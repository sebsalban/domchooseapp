export const parseOptions = (input) => {
  if (typeof input !== "string") return [];
  return input
    .split(/[\n,]+/)
    .map((option) => option.trim())
    .filter(Boolean);
};

export const addUniqueOptions = (currentOptions, incomingOptions) => {
  const current = Array.isArray(currentOptions) ? currentOptions : [];
  const known = new Set(current.map((option) => String(option).trim().toLocaleLowerCase()));
  const added = [];
  const duplicates = [];

  for (const rawOption of incomingOptions) {
    const option = String(rawOption).trim();
    if (!option) continue;
    const normalized = option.toLocaleLowerCase();
    if (known.has(normalized)) {
      duplicates.push(option);
      continue;
    }
    known.add(normalized);
    added.push(option);
  }

  return { options: [...current, ...added], added, duplicates };
};

export const validateFavoriteList = (title, options) => {
  const cleanTitle = typeof title === "string" ? title.trim() : "";
  if (!cleanTitle) throw new Error("Escribe un nombre para la lista.");
  if (cleanTitle.length > 60) throw new Error("El nombre no puede superar 60 caracteres.");
  if (!Array.isArray(options)) throw new Error("La lista de opciones no es válida.");

  const cleanOptions = options.map((option) => String(option).trim()).filter(Boolean);
  if (cleanOptions.length < 2) throw new Error("Añade al menos dos opciones.");
  if (cleanOptions.length > 50) throw new Error("Cada lista admite hasta 50 opciones.");
  if (cleanOptions.some((option) => option.length > 80)) {
    throw new Error("Cada opción puede tener hasta 80 caracteres.");
  }

  const normalized = cleanOptions.map((option) => option.toLocaleLowerCase());
  if (new Set(normalized).size !== normalized.length) {
    throw new Error("La lista contiene opciones repetidas.");
  }

  return { title: cleanTitle, options: cleanOptions };
};
