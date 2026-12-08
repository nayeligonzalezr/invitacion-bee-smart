# Bee Smart English Academy — Invitación digital

Invitación interactiva desarrollada con React, JavaScript y Vite. Incluye portada con sobre, abejas SVG animadas, tarjeta vertical, información bilingüe, nueve horarios para cada fecha y confirmación mediante WhatsApp. No utiliza audio ni backend.

## Instalación

Conserva tu carpeta `.git` si ya tienes un repositorio. Copia los archivos del proyecto, instala las dependencias con `npm ci` y ejecuta `npm run dev`. Usa `npm run build` para compilar y `npm run preview` para probar la compilación. Utiliza una versión de Node compatible con Vite 8 (Node 22.12+ o 20.19+; preferiblemente una versión LTS vigente).

## Fuentes locales

Copia tus archivos originales en `public/fonts/`, con los nombres exactos (incluyendo mayúsculas):

- `Beezle.otf`: títulos de la portada y de la invitación.
- `KineticBravely.ttf`: encabezado de la clase y frases editoriales.
- `BelgianoSerif.ttf`: palabras destacadas, títulos secundarios, ubicación y traducción del encabezado principal.

Las declaraciones `@font-face` ya están en `src/index.css`. Mientras no estén presentes, se utilizará Playfair Display o Georgia como alternativa. DM Sans se utiliza para textos informativos y controles. Verifica que las licencias permitan publicar las fuentes en web.

## Configuración

- `src/config/info.jsx`: fechas, horarios, ubicación, logo y número de WhatsApp.
- `src/Invite.jsx`: composición e información de la invitación.
- `src/components/IntroScreen.jsx`: portada y sobre.
- `src/components/Bee.jsx`: abeja SVG y alas animadas.
- `src/components/AttendanceForm.jsx`: fecha, horario, resumen y mensaje de WhatsApp.
- `src/styles/Invite.css`: estilos responsive, decoración y animaciones.
- `src/index.css`: fuentes y variables de color.

La selección de fecha y horario es obligatoria. El botón abre WhatsApp con el mensaje precargado. El usuario debe enviarlo; la academia debe confirmar disponibilidad. El enlace de mapas realiza una búsqueda, no señala coordenadas verificadas. El teléfono está en formato internacional mexicano sin el antiguo prefijo 1: `527911754436`. Verifica la cuenta antes de publicar.

## Vercel

Importa el repositorio en Vercel, selecciona Vite, comando de build `npm run build`, directorio de salida `dist`. Opcionalmente configura `VITE_PUBLIC_SITE_URL` con la URL de producción para metadatos Open Graph. No subas `node_modules`.

## Ajustes visuales (versión 4)

Fondos sólidos, panal decorativo SVG, tarjetas sin bordes, botón de ubicación y selector de fecha con distribución vertical y estado seleccionado. Se mantienen las animaciones y la lógica de WhatsApp.
