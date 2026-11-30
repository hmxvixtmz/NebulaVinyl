// Nebula Vinyl: componente funcional creado con Vue 3.
// Vue administra el estado y actualiza el catálogo automáticamente.
const { createApp } = Vue;

createApp({
    data() {
        return {
            productos: [],
            busqueda: '',
            categoriaSeleccionada: 'Todas',
            totalPedido: 0,
            cargando: true,
            error: ''
        };
    },

    // Propiedad calculada: categorías disponibles sin repetir.
    computed: {
        categorias() {
            return [...new Set(this.productos.map(producto => producto.categoria))];
        },

        // Vue vuelve a calcular la lista cuando cambia la búsqueda o categoría.
        productosFiltrados() {
            const texto = this.busqueda.trim().toLowerCase();

            return this.productos.filter(producto => {
                const coincideTexto =
                    producto.nombre.toLowerCase().includes(texto) ||
                    producto.descripcion.toLowerCase().includes(texto);
                const coincideCategoria =
                    this.categoriaSeleccionada === 'Todas' ||
                    producto.categoria === this.categoriaSeleccionada;

                return coincideTexto && coincideCategoria;
            });
        }
    },

    methods: {
        // Cada clic agrega una unidad al contador del pedido.
        agregarAlPedido(producto) {
            this.totalPedido += 1;
            console.log(`Añadido al pedido: ${producto.nombre}`);
        },

        // Los productos siguen viniendo de la API creada en el Laboratorio 7.
        async cargarProductos() {
            try {
                const respuesta = await fetch('/api/menu');
                if (!respuesta.ok) {
                    throw new Error('No se pudo conectar con el catálogo.');
                }
                this.productos = await respuesta.json();
            } catch (error) {
                this.error = 'No se pudieron cargar los productos. Comprueba que Express esté encendido.';
                console.error('Error al cargar el catálogo:', error);
            } finally {
                this.cargando = false;
            }
        }
    },

    // Se ejecuta cuando Vue ya creó el componente.
    mounted() {
        this.cargarProductos();
    }
}).mount('#app-vue');
