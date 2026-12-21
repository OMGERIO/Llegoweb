# Web pública de Llegó (lista para GitHub Pages)

Sitio web de presentación y descarga directa de **Llegó**, construido en HTML,
CSS y JavaScript puro (sin imágenes pesadas externas) para cargar rápido incluso
con datos móviles.

## Incluye
- Portada limpia con vista real del teléfono, chispas ambientales y descarga directa del APK.
- Tarjeta desplegable de **Novedades de la versión** junto al botón de descarga (Hero y Planes), alimentada por `downloads/version.json`.
- Soporte para actualización obligatoria futura desde Android/backend usando `versionCode`, `minRequiredVersionCode` y `mandatory`.
- Comparativa visual de ambos estados reales del cronómetro (Con corriente y Sin corriente).
- Galería de las cuatro pantallas reales (Hoy, Semana, Holguín y Widget y avisos) con navegación por teclado y deslizamiento táctil.
- Guía de instalación en 3 pasos, planes Gratis vs Pro (prueba de 7 días) y contacto directo por WhatsApp y Telegram.
- Rutas relativas y archivo `.nojekyll` incluidos para funcionar en cualquier ruta de GitHub Pages.

## Cómo publicar y actualizar en GitHub Pages
1. Sube el contenido de la carpeta **LlegoWeb** a la raíz de tu repositorio en GitHub.
2. En **Settings → Pages**, elige la rama principal (`main`) y la carpeta `/ (root)`.
3. Coloca tu APK compilado en `downloads/llego.apk` (o usa el enlace directo de un Release de GitHub en `apkUrl`).
4. Cada vez que publiques una nueva versión, actualiza `downloads/version.json`:
   - Sube `version` y `versionCode`.
   - Si quieres exigir actualización en la app (próxima versión Android), sube `minRequiredVersion` / `minRequiredVersionCode` o pon `"mandatory": true`.
   - Edita la lista `whatsNew` con los cambios principales.

## Cómo llenar `downloads/version.json`

Cada vez que saques una versión nueva, edita `downloads/version.json` siguiendo estos campos:

| Campo | Qué poner |
| --- | --- |
| `version` | Número visible en la web (ej. `"1.2.0"`). |
| `versionCode` | Entero incremental igual al de `build.gradle` en Android (ej. `102`). |
| `minRequiredVersion` | Versión más vieja que aún puede seguir funcionando (ej. `"1.1.0"`). |
| `minRequiredVersionCode` | Código entero mínimo permitido antes de pedir actualización obligatoria (ej. `101`). |
| `releaseDate` | Fecha de publicación en formato `AAAA-MM-DD` (ej. `"2026-12-28"`). |
| `apkSize` | Peso aproximado que verá el usuario junto a la versión (ej. `"~14 MB"`). |
| `apkUrl` | `"downloads/llego.apk"` si lo subes al mismo repo, o enlace directo `https://...` de GitHub Releases. |
| `mandatory` | `false` para actualización opcional; `true` para marcarla como obligatoria. |
| `whatsNew` | Lista de novedades cortas (entre comillas y separadas por coma) que aparecen al desplegar **Novedades de la versión**. |

### Ejemplo 1: Actualización normal (opcional, APK en el repo)
```json
{
  "version": "1.2.0",
  "versionCode": 102,
  "minRequiredVersion": "1.0.0",
  "minRequiredVersionCode": 100,
  "releaseDate": "2026-12-28",
  "apkSize": "~14.5 MB",
  "apkUrl": "downloads/llego.apk",
  "mandatory": false,
  "whatsNew": [
    "Nuevo aviso de actualización automática dentro de la app.",
    "Correcciones menores en el widget de pantalla de inicio.",
    "Mejoras de velocidad al abrir el pronóstico semanal."
  ]
}
```

### Ejemplo 2: Actualización obligatoria (APK en GitHub Releases)
```json
{
  "version": "2.0.0",
  "versionCode": 200,
  "minRequiredVersion": "2.0.0",
  "minRequiredVersionCode": 200,
  "releaseDate": "2027-01-15",
  "apkSize": "~15 MB",
  "apkUrl": "https://github.com/TU_USUARIO/TU_REPO/releases/download/v2.0.0/llego.apk",
  "mandatory": true,
  "whatsNew": [
    "Cambio importante en la sincronización de horarios con el servidor.",
    "Actualiza a esta versión para seguir recibiendo cambios en tiempo real."
  ]
}
```

> **Importante:** En JSON siempre usa comillas dobles (`"`), escribe `true` o `false` sin comillas y no dejes coma al final del último elemento de `whatsNew` ni del último campo.

## Versión actual exportada (`downloads/version.json`)
```json
{
  "version": "1.1.0",
  "versionCode": 101,
  "minRequiredVersion": "1.0.0",
  "minRequiredVersionCode": 100,
  "releaseDate": "2026-12-21",
  "apkSize": "~14 MB",
  "apkUrl": "downloads/llego.apk",
  "mandatory": false,
  "whatsNew": [
    "Ajuste automático al horario de Cuba (UTC-4) sin desfase de 1 hora.",
    "Mayor tolerancia ante pausas largas en los boletines de @elecholguin.",
    "Sincronización exacta entre el cronómetro en vivo y el pronóstico semanal.",
    "Mejoras de estabilidad y menor consumo de batería en segundo plano."
  ]
}
```
