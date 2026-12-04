# Airbnb UI Clone – Contexto del proyecto

## Mini-brief

### Objetivo

Un estudio de diseño de producto está construyendo una nueva plataforma de alquiler vacacional. Antes de crear su propio sistema de diseño, quiere validar la arquitectura de componentes clonando una interfaz de producción consolidada: Airbnb. Este repositorio contiene ese clon: tres vistas clave de la experiencia de Airbnb (inicio, resultados de búsqueda y detalle de alojamiento) implementadas en Next.js con React, con datos locales y navegación entre páginas sin recarga.

El entregable es un prototipo interactivo que el equipo de diseño y desarrollo usará para:

- Verificar que los componentes identificados cubren la funcionalidad esencial.
- Evaluar la reutilización de componentes entre vistas.
- Ajustar el futuro sistema de diseño antes de escribirlo desde cero.

---

### Las tres vistas

#### 1. Página de inicio (Home) — `app/page.tsx`

Punto de entrada de la plataforma. El viajero define su destino o explora secciones destacadas.

**Qué muestra:**
- Cabecera con logotipo Airbnb, barra de búsqueda expandida, enlaces a perfil.
- Hero visual con eslógan y llamada a la acción de búsqueda.
- Carrusel de experiencias (8 categorías temáticas).
- Tres colecciones de alojamientos en carrusel horizontal: destacados, favoritos de huéspedes y nuevos en la plataforma.
- Pie de página institucional (Acerca de, Comunidad, Anfitrión, Ayuda).

**Componentes que usa:** SiteHeader (variante expanded), SearchBar (variante expanded), ListingCollection, ListingCard, CategoryRow (implementada inline).

#### 2. Página de catálogo / resultados de búsqueda — `app/catalog/page.tsx`

Resultados filtrables de alojamientos tras una búsqueda o aplicación de filtros.

**Qué muestra:**
- Cabecera con la búsqueda en estado compacto (dentro del header).
- Barra de filtros por amenidades (WiFi, Cocina, Aire acondicionado, Piscina, Estacionamiento, Espacio de trabajo, Lavadora, Gimnasio, TV) más botón "Más filtros".
- En móvil: toggle entre vista Lista y Mapa.
- En escritorio: división 50/50 con lista de resultados a la izquierda y mapa estático a la derecha.
- Cada resultado es una ListingCard con imagen, badges, valoración, precio y badge de cancelación gratuita.
- Estado vacío con opción "Restablecer filtros" cuando no hay resultados.
- Indicación de paginación ("1 – X de Y+ alojamientos").

**Componentes que usa:** SiteHeader (variante compact), SearchBar (variante compact), FilterBar, ListingCard, MapView.

#### 3. Vista de detalle de alojamiento — `app/rooms/[id]/page.tsx`

Información completa de una propiedad y panel de reserva.

**Qué muestra:**
- Galería de fotos: en móvil carrusel horizontal con dots; en escritorio cuadrícula asimétrica (1 imagen grande + 4 pequeñas) con overlay "Mostrar todas las fotos".
- Lightbox a pantalla completa con navegación entre fotos y tira de thumbnails.
- Título, valoración (★ con decimal), número de reseñas y ubicación.
- Botones de acción: Compartir (copia al portapapeles) y Guardar (favorito).
- Información del anfitrión: avatar, nombre, badge Superhost, años siendo anfitrión y total de reseñas.
- Descripción del espacio con botón "Leer más / Leer menos".
- Distribución de dormitorios en carrusel horizontal con imágenes y tipos de cama.
- Lista de amenidades con toggle "Mostrar todas las X amenidades".
- Sección de reseñas con avatar, nombre, fecha y texto de cada reseña.
- Sección "Cosas que debes saber": Reglas de la casa, Seguridad y Cancelación en grid de 3 columnas en escritorio.
- Panel de reserva sticky en escritorio (lado derecho): precio por noche, selector de fechas (date input), selector de huéspedes (+/-), botón "Reservar", desglose de precios, simulación de confirmación.
- Diseño responsive: en móvil todo en una columna; en escritorio 2/3 contenido + 1/3 panel sticky.

**Componentes que usa:** SiteHeader (variante compact), PhotoGallery, AmenitiesList, BookingPanel, DateRangePicker, GuestSelector.

---

### Componentes principales

| Componente | Vista(s) | Datos que necesita | Se usa desde… |
|---|---|---|---|
| **SiteHeader** | Home, Catálogo, Detalle | Logotipo, enlaces, variante (expandida/compacta) y SearchCriteria | vistas |
| **SearchBar** | Home, Catálogo | Destino (texto), checkIn/checkOut (fecha), huéspedes (número) | SiteHeader, Home hero |
| **ListingCard** | Home, Catálogo | Imagen, título, precio, valoración, favorito, enlace a detalle | ListingCollection |
| **ListingCollection** | Home | Título, listado de Listing[] , variante carrusel/grid | Home |
| **FilterBar** | Catálogo | Filtros activos (amenidades, precio) + total de resultados | Catálogo |
| **MapView** | Catálogo | Lista de resultados con coordenadas y precio | Catálogo |
| **PhotoGallery** | Detalle | Lista de fotos con id, url, alt y orden | Detalle |
| **AmenitiesList** | Detalle | Array de Amenity[] | Detalle |
| **BookingPanel** | Detalle | Listing, checkIn/checkOut/guests iniciales | Detalle |
| **DateRangePicker** | Detalle (dentro de BookingPanel) | checkIn, checkOut, onChange callback | BookingPanel |
| **GuestSelector** | Detalle (dentro de BookingPanel) | guests actuales, maxGuests, onChange callback | BookingPanel |
| **FavoriteButton** | Home, Catálogo, Detalle | listingId, isFavorite, onToggle callback | ListingCard |
| **FavoritesProvider** | Home, Catálogo, Detalle | Hook `useFavorites()` → `{ favorites, isFavorite, toggleFavorite, loaded }` | páginas |

**Componentes reutilizados entre vistas:**

- **SiteHeader** se mantiene en las tres vistas, cambia entre variante `expanded` (Home) y `compact` (Catálogo, Detalle).
- **SearchBar** se usa en Home (variante `expanded` dentro del hero) y también dentro de SiteHeader (variante `compact`).
- **ListingCard** aparece en Home (dentro de carruseles) y en Catálogo (en lista vertical).
- **FavoriteButton** y **FavoritesProvider** operan en las tres vistas mediante localStorage compartido.

---

### Usuario del proyecto

**Usuario principal:** el equipo de diseño de producto del estudio. Necesita validar que los componentes identificados (tarjeta, buscador, filtros, galería, panel de reserva…) funcionan juntos y cubren el flujo completo de búsqueda y reserva antes de definir su propio sistema de diseño. Este prototipo les permite evaluar la reutilización de componentes entre vistas y ajustar la arquitectura sin partir de cero.

**Usuario final representado en la interfaz:** un viajero que planea unas vacaciones. Entra a la plataforma, explora la página de inicio, busca por destino y fechas, compara resultados con ayuda de filtros y mapa, selecciona un alojamiento y revisa su detalle para decidir si reserva. El estudio se pone en la piel de este viajero para probar la solidez de la arquitectura de componentes.

---

### Conexión entre vistas y datos

Las tres vistas comparten un mismo conjunto de datos locales (alojamientos, amenidades, reseñas) definido en TypeScript. La navegación funciona con el App Router de Next.js sin recargar el navegador:

1. **Home → Catálogo:** la búsqueda por destino, fechas y huéspedes pasa como query params en la URL (`/search?destination=…&checkIn=…`).
2. **Catálogo → Detalle:** cada tarjeta enlaza a `/rooms/[id]` con el identificador único del alojamiento.
3. **Detalle → Catálogo (vuelta):** el navegador conserva el historial; al volver atrás se recuperan los filtros desde la URL.
4. **Favoritos:** se persisten en localStorage y se reflejan en cualquier vista.

El alcance es 100 % local: no hay backend, ni API real, ni pagos. La reserva en detalle es una simulación con validación de fechas y huéspedes.

---

### Referencias visuales

Las capturas de pantalla utilizadas como referencia están en `capturas/`:

- `pagina de inicio Home.png`
- `pagina de catalogo resultados de busqueda.png`
- `vista de detalle de una habitacion.png`

La implementación reproduce la disposición y componentes visibles en esas capturas, adaptada a un diseño mobile-first (375px) con punto de quiebro a escritorio desde 768px.