import React from 'react';
import { ArrowRight, Heart, Shuffle } from 'lucide-react';
import '../styles/LandingPage.css';

const LandingPage = ({ onContinue, installAvailable, onInstall }) => (
  <main className="welcome-page">
    <div className="welcome-shell">
      <header className="welcome-topbar">
        <a className="brand-lockup" href="#inicio" aria-label="DomChoose, inicio">
          <span className="brand-mark"><Shuffle size={19} strokeWidth={2.5} /></span>
          <span>domchoose</span>
        </a>
        <span className="welcome-note"><Heart size={15} fill="currentColor" /> Para decidir juntos</span>
      </header>
      <section className="welcome-hero" id="inicio">
        <div className="welcome-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> MENOS DUDAS, MÁS PLANES</span>
          <h1>Cuando no saben qué elegir, <em>que el azar decida.</em></h1>
          <p>Escriban sus opciones, denle una vuelta y descubran qué plan les toca hoy.</p>
          <div className="welcome-actions">
            <button type="button" className="welcome-primary" onClick={onContinue}>Empezar a elegir <ArrowRight size={18} /></button>
            {installAvailable && <button type="button" className="welcome-install" onClick={onInstall}>Instalar app</button>}
          </div>
          <div className="welcome-footnote"><span className="avatar-pair">S <b>+</b> D</span> Hecho para elegir en pareja</div>
        </div>
        <div className="welcome-art" aria-label="Ilustración de una ruleta con planes posibles">
          <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
          <div className="art-note note-left">¿Qué comemos?</div><div className="art-note note-right">¡Que gire!</div>
          <div className="wheel-shadow" />
          <div className="choice-wheel"><div className="wheel-center"><span className="brand-mark"><Shuffle size={23} strokeWidth={2.5} /></span></div><span className="wheel-label label-one">🍜</span><span className="wheel-label label-two">🎬</span><span className="wheel-label label-three">🌮</span><span className="wheel-label label-four">🌳</span></div>
          <div className="wheel-pointer" />
          <div className="wheel-caption">una decisión, cero estrés</div>
        </div>
      </section>
      <footer className="welcome-footer"><span>DOMCHOOSE</span><span>Pequeñas decisiones, buenos momentos.</span></footer>
    </div>
  </main>
);

export default LandingPage;
