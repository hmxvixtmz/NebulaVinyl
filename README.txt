# Nebula Vinyl — Laboratorio 7 (INF 122)

## Requisitos
- Node.js instalado.
- Conexión a internet para cargar jQuery desde el CDN.

## Cómo ejecutar
1. Descomprime esta carpeta.
2. Abre una terminal dentro de `NebulaVinyl_Laboratorio7`.
3. Ejecuta `npm install` (solo la primera vez).
4. Ejecuta `npm start` o `node server.js`.
5. Abre <http://localhost:3000/index.html>.

No abras los HTML con doble clic. Debes mantener la terminal con el servidor encendido.
Para detenerlo usa `Ctrl + C`. Si modificas `server.js`, reinicia el servidor.

## Comprobaciones del laboratorio
- Catálogo JSON: <http://localhost:3000/api/menu>
- Mensajes recibidos: <http://localhost:3000/api/mensajes>
- Página de productos: <http://localhost:3000/menu.html>
- Consola del navegador: debe mostrar `jQuery 3.7.1 funcionando`.

Los mensajes de contacto se guardan en memoria y se borran al apagar/reiniciar el servidor.
