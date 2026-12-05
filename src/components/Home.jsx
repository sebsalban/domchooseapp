// src/components/Home.jsx
import React, { useState } from "react";
import "../styles/Home.css";
import RandomOptionModal from "../components/modals/RandomOptionModal";
import ButtonText from "./commons/ButtonText";
import Menu from './commons/Menu';
import useOptionsManager from "../hooks/useOptionsManager";
import { ArrowRight, RotateCcw, Sparkles, X } from "lucide-react";

const Home = ({ installAvailable, onInstall }) => {
  const [input, setInput] = useState("");

  const {
    options,
    selected,
    showModal,
    registerOptions,
    showRandom,
    setShowModal,
    setOptions,
    errorMessages
  } = useOptionsManager();

  const handleRegister = () => {
    if (registerOptions(input)) setInput("");
  };

  const handleRemoveOption = (optionToRemove) => {
    setOptions(prevOptions => prevOptions.filter(opt => opt !== optionToRemove));
  };

  return (
    <div className="home">
      <Menu installAvailable={installAvailable} onInstall={onInstall} />

      <main className="home-content">
        <section className="choice-card" aria-labelledby="options-title">
          <div className="choice-card-heading"><div><span className="step-label">01 <span>·</span> TUS OPCIONES</span><h2 id="options-title">¿Entre qué quieren elegir?</h2></div><span className="options-count">{options.length} {options.length === 1 ? 'opción' : 'opciones'}</span></div>
          <label className="visually-hidden" htmlFor="options-input">Escribe tus opciones</label>
          <textarea id="options-input" className="option-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder={'Una idea por línea\nSushi\nNoche de películas\nProbar un lugar nuevo'} />
          <p className="input-hint">También puedes separar las opciones con comas.</p>
          {errorMessages.length > 0 && <div className="error-messages" role="alert">{errorMessages.map((msg, i) => <p key={i} className="error-text">{msg}</p>)}</div>}
          <div className="choice-actions"><ButtonText className="add-options-button" title={<><span>Añadir opciones</span><ArrowRight size={17} /></>} onClick={handleRegister}/><span className="keyboard-hint">Mínimo 2 para sortear</span></div>
        </section>
        {options.length > 0 && <section className="options-tray" aria-label="Opciones añadidas"><div className="tray-heading"><span>EN LA MESA <span className="tray-number">{options.length.toString().padStart(2, '0')}</span></span><button type="button" className="clear-options" onClick={() => setOptions([])}><RotateCcw size={14} /> Limpiar</button></div><div className="registered-options">{options.map((opt, index) => <span className="option-chip" key={`${opt}-${index}`}>{opt}<button type="button" aria-label={`Quitar ${opt}`} onClick={() => handleRemoveOption(opt)}><X size={14} /></button></span>)}</div></section>}
        <section className={`draw-panel${options.length < 2 ? ' is-muted' : ''}`} aria-label="Sorteo"><div className="draw-copy"><span className="draw-icon"><Sparkles size={19} /></span><div><span className="step-label">02 <span>·</span> EL MOMENTO DE LA VERDAD</span><h2>¿Dejamos que decida el azar?</h2></div></div><ButtonText className="draw-button" title="Elegir al azar" onClick={showRandom} disabled={options.length < 2}/></section>

      {showModal && (
        <RandomOptionModal
          option={selected}
          onClose={() => setShowModal(false)}
          options={options}
        />
      )}
      </main>
    </div>
  );
};

export default Home;
