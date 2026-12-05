# Modelo de datos
Fuente inicial: data/catalog.json. Moneda ARS, precios enteros en pesos para demo. En producción definir unidades menores y validar importes en servidor.
Catálogo: schemaVersion, currency, isDemo, brands[], categories[], products[].
Brand/Category: id, name. Product: id, slug, name, brandId, categoryId, description, priceARS, images[], variants[], featured, active, isDemo. Image: src, alt, isPlaceholder. Variant: id, sku, size, color, stock.
CartItem: productId, variantId, quantity. Order: id, items con precio congelado, subtotal, shipping, total, status, paymentStatus, fulfillmentMethod, customer, createdAt, isDemo.
Reglas: IDs, slugs y SKU únicos; referencias existentes; stock entero no negativo por variante; precio positivo; cantidad no supera stock; no comprar variante agotada. No almacenar tarjetas. Producción: servidor autoritativo, reserva de inventario atómica, idempotencia de pedidos y webhooks de pago verificados.
Los nombres, precios y stock de muestra no representan productos reales de las marcas. Marcadores locales sustituyen imágenes hasta contar con material autorizado. El checkout demo no envía datos personales ni cobra.
