const express = require('express');
const path = require('path');

const app = express();
const PUERTO = 3000;

// Permite recibir JSON desde fetch y servir las páginas del sitio.
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Catálogo de productos de Nebula Vinyl.
const productos = [
    {
        id: 1,
        nombre: 'Vinilo Jazz Nocturno',
        descripcion: 'Una selección de jazz suave para disfrutar de noches tranquilas.',
        precio: 28.50,
        categoria: 'Jazz',
        imagen: 'imagenes/jazz-nocturno.svg'
    },
    {
        id: 2,
        nombre: 'Vinilo Synthwave Galáctico',
        descripcion: 'Sonidos electrónicos retro inspirados en los viajes espaciales.',
        precio: 32.00,
        categoria: 'Electrónica',
        imagen: 'imagenes/synthwave-galactico.svg'
    },
    {
        id: 3,
        nombre: 'Vinilo Rock Clásico',
        descripcion: 'Una colección de clásicos del rock para amantes del sonido auténtico.',
        precio: 25.00,
        categoria: 'Rock'
    },
    {
        id: 4,
        nombre: 'Vinilo Pop Collection',
        descripcion: 'Grandes éxitos del pop en formato de vinilo.',
        precio: 30.00,
        categoria: 'Pop'
    }
];

// Los mensajes se mantienen en memoria mientras el servidor está encendido.
const mensajes = [];

// GET: entregar el catálogo en formato JSON.
app.get('/api/menu', (req, res) => {
    res.json(productos);
});

// POST: validar y registrar el formulario de contacto.
app.post('/api/contacto', (req, res) => {
    const { nombre, correo, mensaje } = req.body || {};

    if (
        typeof nombre !== 'string' || !nombre.trim() ||
        typeof correo !== 'string' || !correo.trim() || !correo.includes('@') ||
        typeof mensaje !== 'string' || !mensaje.trim()
    ) {
        return res.status(400).json({
            error: 'Por favor, completa todos los campos y escribe un correo que incluya @.'
        });
    }

    const nuevoMensaje = {
        nombre: nombre.trim(),
        correo: correo.trim(),
        mensaje: mensaje.trim(),
        fecha: new Date().toISOString()
    };

    mensajes.push(nuevoMensaje);
    console.log('Nuevo mensaje recibido:', nuevoMensaje);

    return res.status(201).json({
        texto: `¡Gracias, ${nuevoMensaje.nombre}! Tu mensaje fue recibido correctamente.`
    });
});

// GET: consultar los mensajes recibidos durante esta ejecución.
app.get('/api/mensajes', (req, res) => {
    res.json(mensajes);
});

app.listen(PUERTO, () => {
    console.log(`Servidor listo en http://localhost:${PUERTO}`);
});
