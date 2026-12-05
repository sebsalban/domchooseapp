// src/components/modals/Modal.jsx
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles, X, Share } from "lucide-react";
import ButtonIcon from '../../components/commons/ButtonIcon';
import "../../styles/modals/RandomOptionModal.css";
import { generateAndShareCanvas } from "../../utils/CanvasGenerator";
import useDialogAccessibility from "../../hooks/useDialogAccessibility";

const RandomOptionModal = ({ option, onClose, options = [] }) => {
  const [isRevealing, setIsRevealing] = useState(true);
  const [rollingIndex, setRollingIndex] = useState(0);
  const [shareError, setShareError] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  useDialogAccessibility(dialogRef, onClose);

  const handleShare = async () => {
    setShareError("");
    try {
      await generateAndShareCanvas(displayText);
    } catch (error) {
      setShareError("No se pudo compartir la imagen. Inténtalo de nuevo.");
    }
  };

  useEffect(() => {
    if (!options.length) {
      setIsRevealing(false);
      return undefined;
    }

    setIsRevealing(true);
    setRollingIndex(0);
    let step = 0;
    let timeout;
    const totalSteps = prefersReducedMotion ? 1 : 26;

    const roll = () => {
      setRollingIndex((index) => (index + 1) % options.length);
      step += 1;
      if (step >= totalSteps) {
        setIsRevealing(false);
        return;
      }

      const progress = step / totalSteps;
      const delay = prefersReducedMotion ? 0 : 38 + Math.pow(progress, 2.4) * 300;
      timeout = setTimeout(roll, delay);
    };

    timeout = setTimeout(roll, prefersReducedMotion ? 0 : 70);
    return () => clearTimeout(timeout);
  }, [option, options, prefersReducedMotion]);

  const displayText = isRevealing
    ? (options[rollingIndex] || "").toUpperCase()
    : (option || "").toUpperCase();

  return (
    <div className="modal-overlay random-option-overlay" onClick={onClose}>
      <motion.div
        ref={dialogRef}
        className={`modal-content-random ${isRevealing ? "is-rolling" : "is-result"}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="random-option-title"
        initial={{ opacity: 0, scale: 0.86, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
      >
        <div className="random-modal-header">
          <div className="random-title-group">
            <Sparkles size={18} aria-hidden="true" />
            <h2 id="random-option-title">{isRevealing ? "La ruleta está girando" : "Esta es tu elección"}</h2>
          </div>
          <ButtonIcon title="Cerrar" icon={X} onClick={onClose} size={18} className="close-button" />
        </div>

        <p className="random-subtitle">
          {isRevealing ? "Deja que el azar decida…" : "Redoble de tambores."}
        </p>

        <div className="random-result-stage" aria-live="polite" aria-atomic="true">
          <div className="random-orbit random-orbit-one" />
          <div className="random-orbit random-orbit-two" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${isRevealing ? "rolling" : "result"}-${displayText}`}
              className={`random-result-card ${isRevealing ? "rolling-card" : "winner-card"}`}
              initial={{ opacity: 0, y: -22, rotateX: -24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, rotateX: 18, scale: 0.94 }}
              transition={{ duration: prefersReducedMotion ? 0 : isRevealing ? 0.12 : 0.55, ease: "easeOut" }}
            >
              {!isRevealing && <span className="winner-check"><Check size={17} /></span>}
              <span className="random-result-text">{displayText}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {isRevealing ? (
          <div className="random-progress-track" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 3.6, ease: "easeOut" }}
            />
          </div>
        ) : (
          <motion.div
            className="random-result-actions"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span>Elegido para ti</span>
            <ButtonIcon title="Compartir resultado" icon={Share} onClick={handleShare} size={18} className="iconButton" />
          </motion.div>
        )}
        {shareError && <p className="share-error" role="alert">{shareError}</p>}
      </motion.div>
    </div>
  );
};

export default RandomOptionModal;
