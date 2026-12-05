import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { register as registerServiceWorker } from './serviceWorkerRegistration';

const routerBaseName = window.location.hostname === 'sebsalban.github.io'
  ? '/domchooseapp'
  : '/';

ReactDOM.createRoot(document.getElementById('body')).render(
  <React.StrictMode>
    <BrowserRouter basename={routerBaseName}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

registerServiceWorker({
  onUpdate: (registration) => {
    window.dispatchEvent(new CustomEvent('domchoose:sw-update', { detail: registration }));
  },
});
