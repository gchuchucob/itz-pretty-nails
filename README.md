# Itz Pretty Nails · Sitio estático

Sitio en HTML, CSS y JavaScript puros, sin frameworks ni dependencias. Es responsivo y funciona en celular, tableta y computadora.

## Estructura

```
nailmuse/
├── index.html        Portada: hero, estilos, tendencias, creadoras, tutoriales
├── galeria.html      Fotos de trabajos con filtro por estilo
├── catalogo.html     Productos y kits con filtro, pedido por WhatsApp
├── citas.html        Formulario de citas que se envía por WhatsApp
├── privacidad.html   Aviso de privacidad
├── css/styles.css
├── js/main.js        Configuración, filtros y formulario
└── assets/img/       Aquí van tus fotos
```

## 1. Configura tu número

Abre `js/main.js` y cambia solo esto al inicio:

```js
var CONFIG = {
  marca: 'Itz Pretty Nails',
  whatsapp: '525517597979',   // código de país + número, solo dígitos
  mensajeBase: '...'
};
```

Ejemplo para México: `5215512345678`. Ese número se usa en todos los botones de WhatsApp.

## 2. Cambia textos y datos de ejemplo

- **Precios, productos y nombres** están en `catalogo.html` y en la sección "Compra este look" de `index.html`. Son ejemplos.
- **Horario** ("Lun a sáb · 10:00 a 19:00") aparece en el pie de cada página.
- **Creadora destacada** y **tutorial** en `index.html`: cambia el nombre, la foto y el enlace de YouTube o TikTok.
- **Aviso de privacidad** (`privacidad.html`): completa los datos entre corchetes `[ ]`.
- **Servicios** del formulario están en `citas.html`, dentro del `<select id="servicio">`.

## 3. Fotos

Guarda tus fotos en `assets/img/` con estos nombres (o cambia la ruta en el HTML):

| Archivo | Dónde aparece |
|---|---|
| `hero-1.jpg` … `hero-4.jpg` | Portada, collage principal |
| `estilo-1.jpg` … `estilo-5.jpg` | Portada, tarjetas de estilo |
| `tendencia-1.jpg` … `tendencia-3.jpg` | Portada, tendencias |
| `look-1.jpg`, `kit-1.jpg`, `tutorial-1.jpg`, `creadora-1.jpg` | Portada, paneles |
| `trabajo-1.jpg` … `trabajo-6.jpg` | Galería |
| `prod-1.jpg` … `prod-6.jpg` | Catálogo |

Consejos:
- Usa fotos cuadradas o 4:5 para las uñas, de unos 1200 px.
- Comprime cada foto a menos de 300 KB (por ejemplo con squoosh.app). Así carga rápido en celular.
- Usa siempre texto `alt` descriptivo. Si la imagen es solo decorativa, deja `alt=""`.
- Si quieres agregar trabajos nuevos, copia un bloque `<figure data-cat="...">` en `galeria.html`. Las categorías válidas son `minimal`, `bold`, `artistica`, `glam` y `french`.

## 4. Subir a Freebox

1. Entra al panel de hosting de Freebox o usa el acceso FTP/SFTP que te den.
2. Sube **el contenido** de la carpeta `nailmuse` (no la carpeta en sí) a la raíz pública, para que `index.html` quede en la dirección principal.
3. Activa **HTTPS**. Es necesario para que las fotos y el sitio se vean seguros.
4. Prueba la página en celular y en computadora. Revisa el formulario y que el botón abra WhatsApp.

> No conozco en detalle el panel de hosting de Freebox. Revisa su documentación para saber cómo subir archivos y si puedes configurar encabezados HTTP.

## 5. Seguridad aplicada

- **Sin JavaScript de terceros** ni fuentes externas: menos superficie de ataque y más privacidad.
- **Content Security Policy** (en `<meta>`) que solo permite recursos de tu propio dominio. No hay scripts en línea.
- **Validación en el cliente y limpieza de texto** en el formulario: se quitan caracteres de control y se recortan longitudes.
- **Campo trampa (honeypot)** que frena a los bots sin molestar a las personas.
- **Enlaces externos** con `rel="noopener noreferrer"`.
- **Sin base de datos ni almacenamiento** de datos del cliente. La solicitud va directo a WhatsApp.
- **Protección contra envíos repetidos** con un botón que se desactiva durante unos segundos.
- **Menores de 18 años** deben tener autorización de tutor.

Pendiente en el servidor (si tu hosting lo permite):
- HTTPS obligatorio con redirección desde HTTP.
- Encabezados `Strict-Transport-Security`, `X-Content-Type-Options: nosniff` y `Referrer-Policy`.
- `frame-ancestors 'none'` (solo funciona como encabezado HTTP, no en `<meta>`).

## 6. Pruebas antes de publicar

- [ ] Número de WhatsApp correcto en todos los botones.
- [ ] Formulario: prueba con nombre, número, edad menor de 18 (debe pedir tutor) y fecha pasada (debe rechazarla).
- [ ] Menú móvil abre y cierra.
- [ ] Filtros de catálogo y galería funcionan.
- [ ] Revisa en un celular real y en modo de tamaño de pantalla pequeño.
- [ ] El aviso de privacidad tiene tus datos reales.
