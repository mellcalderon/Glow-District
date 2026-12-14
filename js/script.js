
//======== Nombre: Melisa Calderón=======================//
//======== Asignatura: Programacion =================//

// Este archivo contiene el codigo de Javascript del
// proyecto Cherry Play, que es un desarrollo web
// para una venta de accesorios y consolas de 
// videojuegos.

// primero vamos a darle movimiento al carousel 

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');

let currentSlide = 0;
let autoPlay;

// Verificar que existan los elementos del carrusel
if (carouselTrack && slides.length > 0 && prevButton && nextButton) {

    // Actualizar la posicion de las imagenes
    function updateCarousel() {
        const slideWidth = slides[0].getBoundingClientRect().width;

        carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    }

    // Pasar a la siguiente imagen
    function nextSlide() {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        updateCarousel();
    }

    // Regresar a la imagen anterior
    function previousSlide() {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        updateCarousel();
    }

    // Boton siguiente
    nextButton.addEventListener("click", () => {
        nextSlide();
        restartAutoPlay();
    });

    // Boton anterior
    prevButton.addEventListener("click", () => {
        previousSlide();
        restartAutoPlay();
    });

    // Movimiento automatico
    function startAutoPlay() {
        autoPlay = setInterval(nextSlide, 4000);
    }

    // Reiniciar movimiento automatico
    function restartAutoPlay() {
        clearInterval(autoPlay);
        startAutoPlay();
    }

    // Ajustar el carrusel cuando cambia el tamaño de pantalla
    window.addEventListener("resize", updateCarousel);

    // Iniciar carrusel
    updateCarousel();
    startAutoPlay();
}


const productosGlowDistrict = [

    // ================= MAQUILLAJE =================

    {
        id: 1,
        nombre: "Perfect Cover Concealer",
        categoria: "maquillaje",
        image: "img/1.png",
        etiqueta: "Maquillaje",
        descripcion: "Corrector de cobertura uniforme que ayuda a disimular imperfecciones y ojeras.",
        precio: 180
    },
    {
        id: 2,
        nombre: "Natural Glow Foundation",
        categoria: "maquillaje",
        image: "img/2.png",
        etiqueta: "Maquillaje",
        descripcion: "Base de maquillaje que unifica el tono de la piel y proporciona un acabado natural.",
        precio: 320
    },
    {
        id: 3,
        nombre: "Pink Dream Blush",
        categoria: "maquillaje",
        image: "img/3.png",
        etiqueta: "Maquillaje",
        descripcion: "Rubor en tonos rosados que aporta un toque de color y frescura a las mejillas.",
        precio: 190
    },
    {
        id: 4,
        nombre: "Soft Matte Powder",
        categoria: "maquillaje",
        image: "img/4.png",
        etiqueta: "Maquillaje",
        descripcion: "Polvo compacto que ayuda a controlar el brillo y mantener el maquillaje en su lugar.",
        precio: 210
    },
    {
        id: 5,
        nombre: "Lash Volume Mascara",
        categoria: "maquillaje",
        image: "img/5.png",
        etiqueta: "Maquillaje",
        descripcion: "Rímel que aporta volumen y definición a las pestañas para resaltar la mirada.",
        precio: 175
    },
    {
        id: 6,
        nombre: "Glossy Lips",
        categoria: "maquillaje",
        image: "img/6.png",
        etiqueta: "Maquillaje",
        descripcion: "Gloss labial que proporciona brillo y un acabado luminoso para los labios.",
        precio: 150
    },

    // ================= SKINCARE =================

    {
        id: 7,
        nombre: "Gentle Facial Cleanser",
        categoria: "skincare",
        image: "img/7.png",
        etiqueta: "Skincare",
        descripcion: "Limpiador facial suave que elimina impurezas, exceso de grasa y residuos, dejando la piel limpia, fresca y suave.",
        precio: 195
    },
    {
        id: 8,
        nombre: "Gentle facial cream",
        categoria: "skincare",
        image: "img/8.png",
        etiqueta: "Skincare",
        descripcion: "Crema facial humectante que ayuda a hidratar y nutrir la piel, dejándola suave, fresca y con una apariencia saludable.",
        precio: 220
    },
    {
        id: 9,
        nombre: "sunscreen",
        categoria: "skincare",
        image: "img/9.png",
        etiqueta: "Skincare",
        descripcion: "Protector solar facial que ayuda a proteger la piel de los rayos UVA y UVB, manteniéndola hidratada y protegida durante el día.",
        precio: 350
    },
    {
        id: 10,
        nombre: "Daily serum",
        categoria: "skincare",
        image: "img/10.png",
        etiqueta: "Skincare",
        descripcion: "Serum hidratante.",
        precio: 310
    },
    {
        id: 11,
        nombre: "Hydrating makeup remover",
        categoria: "skincare",
        image: "img/11.png",
        etiqueta: "Skincare",
        descripcion: "desmaquillante hidratante.",
        precio: 280
    },
    {
        id: 12,
        nombre: "hydrating mask",
        categoria: "skincare",
        image: "img/12.png",
        etiqueta: "Skincare",
        descripcion: "Mascarilla facial que ayuda a hidratar la piel y dejar una sensación fresca y suave.",
        precio: 120
    },

    // ================= ACCESORIOS =================

    {
        id: 13,
        nombre: "Luxury Makeup Brushes",
        categoria: "accesorios",
        image: "img/13.png",
        etiqueta: "Accesorios",
        descripcion: "Set de brochas con cerdas suaves para aplicar y difuminar diferentes productos de maquillaje.",
        precio: 380
    },
    {
        id: 14,
        nombre: "Eyebrow Brush",
        categoria: "accesorios",
        image: "img/14.png",
        etiqueta: "Accesorios",
        descripcion: "Cepillo para cejas ideal para peinar, acomodar y definir su forma.",
        precio: 85
    },
    {
        id: 15,
        nombre: "Precision Eyebrow Tweezers",
        categoria: "accesorios",
        image: "img/15.png",
        etiqueta: "Accesorios",
        descripcion: "Pinza de precisión ideal para retirar vellos pequeños y dar forma a las cejas.",
        precio: 95
    },
    {
        id: 16,
        nombre: "Chic Makeup Bag",
        categoria: "accesorios",
        image: "img/16.png",
        etiqueta: "Accesorios",
        descripcion: "Cosmetiquera práctica y elegante para organizar y transportar tus productos de belleza.",
        precio: 240
    },
    {
        id: 17,
        nombre: "Under Eye Patches",
        categoria: "accesorios",
        image: "img/17.png",
        etiqueta: "Accesorios",
        descripcion: "Parches para el contorno de ojos que ayudan a refrescar e hidratar la zona.",
        precio: 130
    },
    {
        id: 18,
        nombre: "Rose Mirror",
        categoria: "accesorios",
        image: "img/18.png",
        etiqueta: "Accesorios",
        descripcion: "Espejo compacto de diseño elegante, ideal para llevar en tu bolsa y retocar tu maquillaje.",
        precio: 160
    }

];



// ================= FILTRO PARA LOS PRODUCTOS =================

const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";
const STORAGE_KEY_COMPRAS = "glowDistrictCompras";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
    if (!gridProductos) return;


    const productosFiltrados =
        categoria === "todos"
            ? productosGlowDistrict
            : productosGlowDistrict.filter((item) => item.categoria === categoria);


    if (productosFiltrados.length === 0) {
        gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
        return;
    }


    gridProductos.innerHTML = productosFiltrados
        .map((producto) => {
            const rutaImagen = producto.image;
            return `
        <article class="product-card" data-category="${producto.categoria}">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
        })
        .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
    boton.addEventListener("click", () => {
        botonesCategoria.forEach((btn) => {
            btn.classList.remove("is-active");
            btn.setAttribute("aria-selected", "false");
        });


        boton.classList.add("is-active");
        boton.setAttribute("aria-selected", "true");


        categoriaActual = boton.dataset.category;
        renderizarProductos(categoriaActual);
    });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.hidden = false;
    cartTrigger.setAttribute("aria-expanded", "true");
}


function cerrarCarrito() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.hidden = true;
    cartTrigger.setAttribute("aria-expanded", "false");
}


function agregarAlCarrito(idProducto) {
    const producto = productosGlowDistrict.find((item) => item.id === idProducto);
    if (!producto) return;


    const existente = carrito.find((item) => item.id === idProducto);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }


    actualizarCarritoUI();
    abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
    const item = carrito.find((prod) => prod.id === idProducto);
    if (!item) return;


    item.cantidad += delta;
    if (item.cantidad <= 0) {
        eliminarDelCarrito(idProducto);
        return;
    }


    actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter((item) => item.id !== idProducto);
    actualizarCarritoUI();
}


function actualizarCarritoUI() {
    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const totalPrecio = carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
    );


    cartCount.textContent = totalUnidades;
    cartTotal.textContent = `$${totalPrecio} MXN`;
    cartClear.disabled = carrito.length === 0;
    cartCheckout.disabled = carrito.length === 0;


    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
        return;
    }


    cartItemsContainer.innerHTML = carrito
        .map(
            (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
        )
        .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
    cartClear.addEventListener("click", () => {
        carrito = [];
        actualizarCarritoUI();
    });
}


if (cartCheckout) {
    cartCheckout.addEventListener("click", () => {
        if (carrito.length === 0) {
            alert("Tu carrito está vacío. Agrega al menos un producto.");
            return;
        }

        const compra = {
            numero: Date.now(),
            fecha: new Date().toISOString(),
            productos: carrito.map(({ id, nombre, precio, cantidad }) => ({
                id,
                nombre,
                precio,
                cantidad
            })),
            total: carrito.reduce((total, item) => total + item.precio * item.cantidad, 0)
        };

        try {
            const comprasGuardadas = localStorage.getItem(STORAGE_KEY_COMPRAS);
            const compras = comprasGuardadas ? JSON.parse(comprasGuardadas) : [];
            if (!Array.isArray(compras)) {
                throw new Error("El registro de compras guardado no es válido.");
            }
            compras.push(compra);
            localStorage.setItem(STORAGE_KEY_COMPRAS, JSON.stringify(compras));
        } catch (error) {
            console.error("No se pudo registrar la compra.", error);
            alert("No se pudo registrar la compra. Tu carrito se conservó; inténtalo de nuevo.");
            return;
        }

        alert(`Compra registrada con el número ${compra.numero}. Total: $${compra.total} MXN.`);
        carrito = [];
        actualizarCarritoUI();
        cerrarCarrito();
    });
}

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && cartDrawer?.classList.contains("is-open")) {
        cerrarCarrito();
    }
});


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);