# DomChoose

Progressive Web App para elegir una opción al azar o guardar listas reutilizables en Firebase Firestore.

## Funciones

- Registra opciones temporales separadas por comas o saltos de línea; se eliminan duplicados sin distinguir mayúsculas.
- Anima la selección con una ruleta que desacelera y revela el resultado. Respeta la preferencia de movimiento reducido del dispositivo.
- Comparte el resultado como imagen o lo descarga cuando el navegador no admite compartir archivos.
- Crea, busca, consulta, edita y elimina listas favoritas.
- Conserva una caché local de Firestore para consultar datos recientes cuando no hay conexión.
- Ofrece instalación como PWA y aviso para aplicar actualizaciones disponibles.

## Desarrollo local

```sh
npm install
npm start
```

La app usa un proyecto de Firebase configurado en `src/firebaseConfig.js`. Las operaciones de favoritos requieren acceso a Firestore. Los datos se almacenan en la colección `favoriteLists`.

## Comprobaciones y despliegue

```sh
npm test -- --watchAll=false
npm run build
```

El despliegue configurado usa GitHub Pages bajo `/domchooseapp/`:

```sh
npm run deploy
```

Los iconos PWA se encuentran en `public/icons/`; el manifiesto declara tamaños reales de 192 × 192 y 512 × 512 píxeles.
