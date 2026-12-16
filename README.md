# Llantilandia Honduras · Sitio web

Prototipo del nuevo sitio de Llantilandia Honduras (llantilandia.com), en HTML, CSS y JavaScript sin dependencias.

- `index.html` Inicio: buscador por medida, llantas destacadas estilo tienda en línea, categorías, marcas por categoría, servicios, promociones, tiendas y mayoreo.
- `llantas.html` Catálogo con filtros por medida, tipo de vehículo, marca y ofertas. Acepta la medida del buscador del inicio (`llantas.html#205-55-16`).
- `producto.html` Detalle de llanta (`producto.html#giti-gitixcursion-xt71`): galería, medida y cantidad, total, Cotizar por WhatsApp, pestañas de descripción, características y reseñas, y relacionados.
- `servicios.html` Servicios en tienda, cómo funciona y preguntas frecuentes.
- `sucursales.html` Tiendas con filtro por ciudad, horario, WhatsApp y Cómo llegar.
- `promociones.html` Ofertas vigentes en tarjetas de producto y condiciones.
- `flotas.html` Mayoreo para flotas y talleres, con formulario que envía la solicitud por WhatsApp.
- `nosotros.html` Historia, valores, marcas, medio ambiente y eventos (textos por completar con el cliente).
- `contacto.html` Canales de contacto y formulario por WhatsApp.
- `assets/` Estilos y datos compartidos. Las tarjetas usan `assets/img/llanta-default.webp` como foto por defecto (cada producto puede tener su propia foto en el campo `img`); las llantas decorativas están dibujadas en SVG y los logos de marca son tipográficos hasta tener las fotos PNG y los logos oficiales.
- `propuesta/` Propuesta comercial con el sitio incrustado en vista escritorio y celular.

Estilo: moderno y minimalista. Blanco como base, amarillo de marca (#FFE500) como acento, negro para textos y botones, rojo solo en el logotipo. Tipografía Inter Tight e Inter.

Precios, descuentos y existencias son de ejemplo.

Para verlo publicado: Settings → Pages → Deploy from branch → `main` / root.
