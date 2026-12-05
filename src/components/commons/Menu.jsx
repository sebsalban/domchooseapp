import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Heart, Shuffle, Download } from 'lucide-react';
import '../../styles/commons/Menu.css';

const Menu = ({ installAvailable = false, onInstall }) => (
  <header className="app-header">
    <Link className="brand-lockup" to="/home" aria-label="DomChoose, elegir opciones">
      <span className="brand-mark"><Shuffle size={18} strokeWidth={2.5} /></span><span>domchoose</span>
    </Link>
    <nav className="primary-navigation" aria-label="Navegación principal">
      <NavLink to="/home" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Elegir</NavLink>
      <NavLink to="/favorites" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}><Heart size={16} /> Favoritos</NavLink>
      {installAvailable && <button className="nav-install" type="button" onClick={onInstall}><Download size={16} /> Instalar</button>}
    </nav>
  </header>
);

export default Menu;
