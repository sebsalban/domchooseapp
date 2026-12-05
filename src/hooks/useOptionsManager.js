// src/hooks/useOptionsManager.js
import { useState } from "react";
import { addUniqueOptions, parseOptions } from "../utils/options";
import { getRandomOption } from "../utils/randomOption";

const useOptionsManager = () => {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);

  const registerOptions = (input) => {
    const parsedOptions = parseOptions(input);
    if (!parsedOptions.length) {
      setErrorMessages(["Escribe al menos una opción para empezar."]);
      return false;
    }
    if (parsedOptions.some((option) => option.length > 80)) {
      setErrorMessages(["Cada opción puede tener hasta 80 caracteres."]);
      return false;
    }
    const { options: nextOptions, duplicates } = addUniqueOptions(options, parsedOptions);
    if (nextOptions.length > 50) {
      setErrorMessages(["Puedes registrar hasta 50 opciones."]);
      return false;
    }
    setOptions(nextOptions);
    if (duplicates.length > 0) {
      const messages = duplicates.map(opt => `Esta opción ya está registrada: ${opt.toUpperCase()}`);
      setErrorMessages(messages);
    } else {
      setErrorMessages([]);
    }
    return nextOptions.length > options.length;
  };

  const showRandom = () => {
    if (options.length < 2) return;
    setSelected(getRandomOption(options));
    setShowModal(true);
  };

  return {
    options,
    selected,
    showModal,
    registerOptions,
    showRandom,
    setShowModal,
    setOptions,
    errorMessages,
  };
};

export default useOptionsManager;
