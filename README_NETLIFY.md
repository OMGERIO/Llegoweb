# Web pública de Llegó (lista para Netlify)

Sitio web de presentación y descarga directa de **Llegó**, construido en HTML,
CSS y JavaScript puro (sin imágenes pesadas externas) para cargar rápido incluso
con datos móviles.

## Incluye
- Portada limpia con vista real del teléfono, chispas ambientales y descarga directa del APK.
- Comparativa visual de ambos estados reales del cronómetro (Con corriente y Sin corriente) con marcas por hora, corriente animada y punta luminosa.
- Galería de las cuatro pantallas reales (Hoy, Semana, Holguín y Widget y avisos).
- Guía de instalación en 3 pasos, planes Gratis vs Pro (prueba de 7 días) y contacto directo por WhatsApp y Telegram.
- Descarga directa de APK configurada en `downloads/llego.apk`.

## Cómo desplegar en Netlify
1. Compila el APK release de Android y colócalo en `downloads/llego.apk`.
2. Entra en https://app.netlify.com/drop
3. Arrastra la carpeta **LlegoWeb** completa.
4. Listo: todos los botones **Descargar APK** servirán el archivo directamente.
