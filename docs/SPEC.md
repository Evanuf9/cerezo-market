# Cerezo Market — Especificación SDD v0.1
Estado: borrador para revisión. No autoriza implementación.

## 1. Propósito y alcance
Boutique argentina multimarca de indumentaria femenina, con alcance local y experiencia de e-commerce completa. La primera entrega será una demostración funcional con datos ficticios y compra simulada, sin cobros reales. El objetivo posterior es operar ventas reales.

## 2. Identidad
Referencia principal: Las Pepas; referencias secundarias: Sézane y Bellerose, pendientes de auditoría detallada. Conservar la identidad de Cerezo: femenina, cálida, naïf contemporánea, cercana y moderadamente conservadora. Fotografías protagonistas, sin videos, sin animaciones complejas, sin Tiendanube. No copiar activos de terceros.
Paleta provisional: rosa #D957B7, coral #E98978, naranja suave #F3B58D, crema #FFF5EB, texto #252321. Valores propuestos, no extraídos del logo. Tipografías candidatas del logo: Amatic SC y Sacramento; no verificadas. Para interfaz, sans legible y serif editorial opcional; selección pendiente. Conservar logo original cuando se obtenga.
Grilla propuesta: dos columnas móvil, tres o cuatro escritorio; fotografías 4:5; contraste WCAG AA, foco visible, navegación por teclado y movimiento reducido.

## 3. Requisitos funcionales
- RF01 Inicio: navegación, campaña fotográfica, novedades, categorías, marcas y pie de página.
- RF02 Catálogo: búsqueda, filtros por marca, categoría, talle, color y precio; ordenamiento y estados vacíos.
- RF03 Producto: galería, descripción, precio ARS, variantes, disponibilidad, guía de talles y agregar al carrito.
- RF04 Carrito: modificar cantidades, eliminar, calcular subtotales y persistir localmente; revalidar precio y disponibilidad antes de confirmar.
- RF05 Checkout: compra como invitado (propuesta), contacto, entrega o retiro, resumen y confirmación simulada. No solicitar tarjetas reales ni enviar datos a terceros.
- RF06 Administración futura: altas, bajas y modificaciones de productos, imágenes, precios, variantes, inventario y pedidos; permisos de administrador.
- RF07 Producción futura: integración de pagos, confirmación verificada en servidor, gestión de pedidos, envíos y notificaciones. Mercado Pago candidato, no contratado.
- RF08 Páginas informativas: contacto, cambios, envíos, privacidad y términos; textos de muestra claramente identificados.

## 4. Modelo de datos
Product: id, slug, name, brandId, categoryId, description, priceARS (entero en pesos para demo), images[], variants[], featured, active, isDemo.
Variant: id, sku, size, color, stock (entero no negativo).
Brand: id, name. Category: id, name.
CartItem: productId, variantId, quantity.
Order: id, items con instantánea de precio, subtotal, shipping, total, status, paymentStatus, fulfillmentMethod, customer, createdAt, isDemo.
Para producción definir moneda y unidades menores de forma consistente; importes, stock y estado de pago validados en servidor. No guardar datos de tarjeta.
Catálogo inicial: 25 prendas ficticias de ejemplo, con marcas mencionadas por el usuario como referencias (Las Pepas y Desiderata); no afirmar que modelos, precios o existencias son reales. Imágenes propias/autorizadas o marcadores locales explícitos. No inventar URLs ni extraer fotos sin autorización. Validar identificadores únicos, referencias, variantes y stock.

## 5. Arquitectura propuesta
Astro, React islands, TypeScript estricto, npm y CSS personalizado. HTML estático para contenido editorial y fichas iniciales; interactividad selectiva. JSON local como fuente inicial. Firebase Hosting, Realtime Database y Authentication candidatos para etapas posteriores. Antes de producción evaluar renderizado de catálogo dinámico para SEO y backend confiable para pedidos, inventario y pagos. No incluir secretos en frontend ni repositorio.
Rutas propuestas: /, /catalogo, /producto/[slug], /carrito, /checkout, /confirmacion, /contacto, /admin (posterior).

## 6. Agentes y habilidades
AGENTS.md en raíz: orquestación, fuentes de verdad, fases, bloqueos y criterios de aprobación.
- Juan: UX/UI, accesibilidad, Astro/React, HTML semántico, SEO, responsive y design tokens.
- Marcela: datos, validación JSON, seguridad, infraestructura, Firebase y despliegue.
- Pepe: pruebas de esquema, flujos, accesibilidad, regresión y control de alcance.
Son roles de trabajo propuestos, no agentes ya ejecutados. Cada rol debe documentar resultados y bloqueos.

## 7. Fases y puertas de aprobación
0. Scaffolding documental: AGENTS.md, docs/SPEC.md, docs/DESIGN_SYSTEM.md, docs/DATA_MODEL.md, docs/ROADMAP.md, skills por rol, data/catalog.json. Validar JSON y estructura. Sin instalar, Git, inicializar Astro, desplegar ni implementar interfaz.
1. Con autorización: Git, Astro, React, TypeScript estricto, npm; compilación y revisión local.
2. Con autorización: diseño, catálogo, filtros y fichas; revisión móvil y escritorio.
3. Con autorización: carrito y checkout simulado; pruebas de stock, cantidades, precios y estados.
4. Con autorización: Firebase, administración y autenticación; reglas de acceso y pruebas negativas.
5. Con autorización: backend de pedidos, pagos reales, logística, correos, privacidad y despliegue. Requiere credenciales y reglas comerciales confirmadas. No activar cobros sin aprobación.

## 8. Criterios de aceptación
- Sin desbordamiento horizontal en móvil; navegación y formularios accesibles.
- Cada producto y variante posee identificador único; stock cero impide añadir esa variante.
- Filtros combinables; estados vacíos comprensibles.
- Carrito persiste al recargar y no permite cantidades superiores al stock conocido.
- Checkout simulado muestra total coherente y confirmación inequívoca de que no hay cobro.
- Ninguna cuenta común puede modificar inventario ni autoasignarse privilegios en producción.
- Compilación y pruebas aprobadas antes de avanzar; no declarar funciones pendientes como implementadas.

## 9. Decisiones pendientes
Logo y fuentes exactas, colores finales, imágenes autorizadas, ciudad, público detallado, marcas adicionales, política de cambios, envíos, medios de pago, facturación, hosting y administración. Compra como invitado, grilla y paleta son propuestas revisables. No hay catálogo real ni auditoría técnica confirmada de referencias.

## 10. Primera orden para Codex (solo después de aprobar este borrador)
Lee esta especificación y ejecuta exclusivamente la fase 0. Genera la estructura documental, AGENTS.md, skills y catálogo ficticio de 25 productos. Valida el JSON y reporta archivos, supuestos y bloqueos. No instales dependencias, no inicialices Git ni Astro, no implementes la interfaz, no conectes servicios externos y no avances a fase 1. Espera autorización explícita.

## Fuente metodológica
Know_How_Ecommerce_ChatGPT_Codex(1).md, secciones 1–9. Adaptación: catálogo ficticio en lugar de datos verificados; checkout simulado primero; requisitos de ropa y seguridad de producción añadidos como propuestas.

## Complemento de entrega
Consultar DESIGN_SYSTEM, DATA_MODEL, ROADMAP y QA. El catálogo y scaffolding documental ya se entregan; Codex debe auditarlos sin sobrescribirlos. Los marcadores de imagen locales son una excepción deliberada a las URLs absolutas del curso.
