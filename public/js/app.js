document.addEventListener('DOMContentLoaded', () => {

    // LABORATORIO 6 - PARTE A: menú hamburguesa (está en las cuatro páginas).
    const botonMenu = document.querySelector('.menu-toggle');
    const navLista = document.querySelector('.nav-list');

    if (botonMenu && navLista) {
        botonMenu.addEventListener('click', () => {
            const menuAbierto = navLista.classList.toggle('activo');
            botonMenu.setAttribute('aria-expanded', String(menuAbierto));
            botonMenu.setAttribute('aria-label', menuAbierto ? 'Cerrar menú' : 'Abrir menú');
            botonMenu.textContent = menuAbierto ? '✕ Cerrar' : '☰ Menú';
        });

        // Cerrar el menú después de elegir una página.
        navLista.querySelectorAll('a').forEach(enlace => {
            enlace.addEventListener('click', () => {
                navLista.classList.remove('activo');
                botonMenu.setAttribute('aria-expanded', 'false');
                botonMenu.setAttribute('aria-label', 'Abrir menú');
                botonMenu.textContent = '☰ Menú';
            });
        });
    }

    // LABORATORIO 7: cargar los productos desde la API GET /api/menu.
    const contenedor = document.getElementById('productos');

    if (contenedor) {
        async function cargarProductos() {
            try {
                const respuesta = await fetch('/api/menu');
                if (!respuesta.ok) {
                    throw new Error('No se pudieron obtener los productos.');
                }

                const productosServidor = await respuesta.json();
                contenedor.textContent = '';

                productosServidor.forEach(producto => {
                    const tarjeta = document.createElement('article');
                    tarjeta.className = 'producto';

                    const titulo = document.createElement('h3');
                    titulo.textContent = producto.nombre;
                    tarjeta.appendChild(titulo);

                    if (producto.imagen) {
                        const imagen = document.createElement('img');
                        imagen.src = producto.imagen;
                        imagen.alt = producto.nombre;
                        imagen.className = 'imagen-producto';
                        tarjeta.appendChild(imagen);
                    }

                    const descripcion = document.createElement('p');
                    descripcion.textContent = producto.descripcion;

                    const categoria = document.createElement('p');
                    categoria.textContent = 'Categoría: ' + producto.categoria;

                    const precio = document.createElement('p');
                    precio.className = 'precio';
                    precio.textContent = '$' + Number(producto.precio).toFixed(2);

                    tarjeta.append(descripcion, categoria, precio);
                    contenedor.appendChild(tarjeta);
                });

                contenedor.querySelectorAll('.producto').forEach(producto => {
                    producto.addEventListener('mouseover', () => producto.classList.add('resaltado'));
                    producto.addEventListener('mouseout', () => producto.classList.remove('resaltado'));
                });
            } catch (error) {
                contenedor.textContent = 'Error al cargar los productos. Comprueba que el servidor esté encendido.';
                console.error(error);
            }
        }

        cargarProductos();
    }

    // LABORATORIO 7: enviar el formulario al servidor con fetch y POST.
    const sonidoExito = new Audio('audio/confirmacion.mp3');
    const form = document.querySelector('#formContacto');
    const respuestaTexto = document.querySelector('#respuesta');

    if (form && respuestaTexto) {
        const campoNombre = form.querySelector('#nombre');
        const campoCorreo = form.querySelector('#correo');
        const campoMensaje = form.querySelector('#mensaje');
        const campoAsunto = form.querySelector('#asunto');
        const campoTelefono = form.querySelector('#telefono');
        const contenedorTelefono = form.querySelector('#campoTelefono');
        const boton = form.querySelector('#btnEnviar');
        const textoOriginalBoton = boton ? boton.textContent : 'Enviar';

        function actualizarCampoTelefono() {
            const preferenciaSeleccionada = form.querySelector('input[name="preferencia"]:checked');
            if (preferenciaSeleccionada && preferenciaSeleccionada.value === 'Teléfono') {
                contenedorTelefono.style.display = 'block';
            } else {
                contenedorTelefono.style.display = 'none';
                campoTelefono.value = '';
            }
        }

        if (contenedorTelefono && campoTelefono) {
            actualizarCampoTelefono();
            form.querySelectorAll('input[name="preferencia"]').forEach(opcion => {
                opcion.addEventListener('change', actualizarCampoTelefono);
            });
        }

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!boton) return;

            const nombre = campoNombre.value.trim();
            const correo = campoCorreo.value.trim();
            const mensaje = campoMensaje.value.trim();
            const telefono = campoTelefono ? campoTelefono.value.trim() : '';
            const preferenciaSeleccionada = form.querySelector('input[name="preferencia"]:checked');
            const preferencia = preferenciaSeleccionada ? preferenciaSeleccionada.value : 'No especificada';
            const asunto = campoAsunto ? campoAsunto.value : '';

            // Validación rápida en el navegador; el servidor también valida los datos.
            const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
            if (!nombre || !correoValido || !mensaje || (preferencia === 'Teléfono' && !telefono)) {
                respuestaTexto.textContent = 'Revisa los campos: nombre, correo válido, mensaje y, si elegiste teléfono, tu número.';
                respuestaTexto.classList.remove('exito');
                respuestaTexto.classList.add('error');
                return;
            }

            const mensajeCompleto =
                'Asunto: ' + asunto +
                '\nPreferencia de contacto: ' + preferencia +
                (preferencia === 'Teléfono' ? '\nTeléfono: ' + telefono : '') +
                '\nMensaje: ' + mensaje;

            boton.disabled = true;
            boton.textContent = 'Enviando...';
            respuestaTexto.textContent = 'Estamos procesando tu mensaje...';
            respuestaTexto.classList.remove('error', 'exito');

            try {
                const respuesta = await fetch('/api/contacto', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nombre, correo, mensaje: mensajeCompleto })
                });

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    respuestaTexto.textContent = resultado.error || 'No se pudo enviar el mensaje.';
                    respuestaTexto.classList.add('error');
                    return;
                }

                // Mostrar exactamente el texto de éxito devuelto por el servidor.
                respuestaTexto.textContent = resultado.texto || 'Mensaje recibido correctamente.';
                respuestaTexto.classList.add('exito');
                form.reset();
                if (contenedorTelefono && campoTelefono) actualizarCampoTelefono();

                // El sonido de confirmación solo se reproduce si el servidor respondió con éxito.
                sonidoExito.currentTime = 0;
                sonidoExito.play().catch(error => {
                    console.log('El navegador no permitió reproducir el sonido:', error);
                });
            } catch (error) {
                respuestaTexto.textContent = 'Error al enviar el mensaje. Inténtalo nuevamente.';
                respuestaTexto.classList.add('error');
                console.error(error);
            } finally {
                boton.disabled = false;
                boton.textContent = textoOriginalBoton;
            }
        });
    }

    // LABORATORIO 6 - PARTE C: control del video en nosotros.html.
    const video = document.querySelector('#videoNebula');
    const botonVideo = document.querySelector('#btnVideo');

    if (video && botonVideo) {
        botonVideo.addEventListener('click', () => {
            if (video.paused) {
                const reproduccion = video.play();
                if (reproduccion && reproduccion.catch) {
                    reproduccion.catch(error => console.error('No se pudo reproducir el video:', error));
                }
                botonVideo.textContent = 'Pausar';
            } else {
                video.pause();
                botonVideo.textContent = 'Reproducir';
            }
        });

        video.addEventListener('ended', () => {
            botonVideo.textContent = 'Reproducir';
        });
    }

    // LABORATORIO 6 - PARTE D: música de fondo en index.html.
    const musica = document.querySelector('#musicaFondo');
    const botonMusica = document.querySelector('#btnMusica');

    if (musica && botonMusica) {
        botonMusica.addEventListener('click', () => {
            if (musica.paused) {
                musica.play().then(() => {
                    botonMusica.textContent = 'Pausar música';
                }).catch(error => {
                    console.error('No se pudo reproducir la música:', error);
                });
            } else {
                musica.pause();
                botonMusica.textContent = 'Reproducir música';
            }
        });
    }

    // LABORATORIO 6 - PARTE E: gráfico dibujado con Canvas en index.html.
    const canvas = document.querySelector('#canvasNebula');

    if (canvas) {
        const ctx = canvas.getContext('2d');

        if (ctx) {
            // Fondo del sello.
            ctx.fillStyle = '#161b22';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Círculo principal y anillo decorativo.
            ctx.beginPath();
            ctx.arc(160, 90, 66, 0, Math.PI * 2);
            ctx.fillStyle = '#4c1d95';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(160, 90, 56, 0, Math.PI * 2);
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3;
            ctx.stroke();

            // Centro del vinilo.
            ctx.beginPath();
            ctx.arc(160, 90, 12, 0, Math.PI * 2);
            ctx.fillStyle = '#38bdf8';
            ctx.fill();

            // Texto del sello.
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.font = 'bold 15px Arial';
            ctx.fillText('NEBULA VINYL', 160, 170);
            ctx.font = '11px Arial';
            ctx.fillText('EDICIÓN CÓSMICA', 160, 25);
        }
    }

});
