/* Itz Pretty Studio · js/main.js
 * Sin dependencias y sin guardar datos en el navegador.
 * Lo que la persona escribe en el formulario se envía directo a WhatsApp.
 */
(function () {
  'use strict';

  // ===== CONFIGURACIÓN: cambia solo estos datos =====
  var CONFIG = {
    marca: 'Itz Pretty Studio',
    whatsapp: '525517597979', // 52 (México) + 5517597979
    mensajeBase: 'Hola, quiero información sobre sus servicios.'
  };

  function waUrl(texto) {
    var numero = String(CONFIG.whatsapp).replace(/\D/g, '');
    return 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto || CONFIG.mensajeBase);
  }

  // Quita caracteres de control, espacios repetidos y recorta la longitud
  function limpiar(valor, max) {
    return String(valor == null ? '' : valor)
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, max || 200);
  }

  // Menú móvil
  function iniciarMenu() {
    var nav = document.querySelector('.nav');
    var boton = document.querySelector('.nav-toggle');
    if (!nav || !boton) return;
    boton.addEventListener('click', function () {
      var abierto = nav.classList.toggle('open');
      boton.setAttribute('aria-expanded', String(abierto));
    });
  }

  // Enlaces de WhatsApp (se generan aquí para que el número esté en un solo lugar)
  function iniciarEnlacesWhatsApp() {
    document.querySelectorAll('a[data-wa]').forEach(function (a) {
      a.href = waUrl(a.getAttribute('data-wa'));
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    document.querySelectorAll('a[data-wa-item]').forEach(function (a) {
      a.href = waUrl('Hola ' + CONFIG.marca + ', me interesa: ' + a.getAttribute('data-wa-item'));
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }

  // Filtros de catálogo y galería
  function iniciarFiltros() {
    document.querySelectorAll('[data-filter-for]').forEach(function (barra) {
      var contenedor = document.querySelector(barra.getAttribute('data-filter-for'));
      if (!contenedor) return;

      var items = contenedor.querySelectorAll('[data-cat]');
      var botones = barra.querySelectorAll('[data-filter]');

      function aplicar(filtro) {
        botones.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === filtro));
        });
        items.forEach(function (item) {
          item.hidden = !(filtro === 'todos' || item.getAttribute('data-cat') === filtro);
        });
      }

      botones.forEach(function (b) {
        b.addEventListener('click', function () {
          aplicar(b.getAttribute('data-filter'));
        });
      });

      // Enlaces desde la portada: galeria.html?estilo=minimal
      var pedido = new URLSearchParams(window.location.search).get('estilo');
      var existe = Array.prototype.some.call(botones, function (b) {
        return b.getAttribute('data-filter') === pedido;
      });
      aplicar(existe ? pedido : 'todos');
    });
  }

  // Álbumes de estilos (catálogo)
  function iniciarAlbumes() {
    var botones = document.querySelectorAll('[data-open-album]');
    if (!botones.length) return;

    function cerrarTodos() {
      botones.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      document.querySelectorAll('.album').forEach(function (a) { a.hidden = true; });
    }

    botones.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = 'album-' + btn.getAttribute('data-open-album');
        var album = document.getElementById(id);
        if (!album) return;

        var yaAbierto = btn.getAttribute('aria-expanded') === 'true';
        cerrarTodos();

        if (!yaAbierto) {
          btn.setAttribute('aria-expanded', 'true');
          album.hidden = false;
          // Reactivar enlaces de WhatsApp dentro del álbum recién mostrado
          album.querySelectorAll('a[data-wa-item]').forEach(function (a) {
            a.href = waUrl('Hola ' + CONFIG.marca + ', me interesa: ' + a.getAttribute('data-wa-item'));
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          });
          // Scroll suave al álbum
          setTimeout(function () {
            album.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 50);
        }
      });
    });

    // Botones de cerrar dentro de cada álbum
    document.querySelectorAll('[data-close-album]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var album = btn.closest('.album');
        cerrarTodos();
        // Scroll de vuelta a la cuadrícula de estilos
        var grid = document.getElementById('estilos');
        if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Cerrar con Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var abierto = document.querySelector('.album:not([hidden])');
        if (abierto) {
          cerrarTodos();
          var grid = document.getElementById('estilos');
          if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // Formulario de citas
  function iniciarCita(form) {
    var f = form.elements;
    var aviso = document.getElementById('aviso-envio');
    var respaldo = document.getElementById('wa-respaldo');
    var bloqueTutor = document.getElementById('bloque-tutor');
    var boton = form.querySelector('button[type="submit"]');

    // Fecha mínima: hoy, en hora local
    var hoy = new Date();
    hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
    f.fecha.min = hoy.toISOString().slice(0, 10);

    // Prellenado desde otras páginas: citas.html?servicio=Gel&diseno=Minimal
    var params = new URLSearchParams(window.location.search);
    var servicio = limpiar(params.get('servicio'), 80);
    Array.prototype.forEach.call(f.servicio.options, function (op) {
      if (op.value === servicio) f.servicio.value = servicio;
    });
    if (params.get('diseno')) f.diseno.value = limpiar(params.get('diseno'), 300);

    // Menores de 18 años necesitan autorización de madre, padre o tutor
    function revisarEdad() {
      var edad = parseInt(f.edad.value, 10);
      var menor = !isNaN(edad) && edad < 18;
      bloqueTutor.hidden = !menor;
      f.tutor.required = menor;
      if (!menor) f.tutor.checked = false;
    }
    f.edad.addEventListener('input', revisarEdad);
    revisarEdad();

    // Marca un campo como válido o inválido y muestra el mensaje
    function marcar(nombre, mensaje) {
      var campo = f[nombre];
      var error = document.getElementById('err-' + nombre);
      campo.setAttribute('aria-invalid', String(Boolean(mensaje)));
      if (error) error.textContent = mensaje || '';
      return !mensaje;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Campo trampa: solo lo llenan los bots, así que se descarta en silencio
      if (f.website.value) return;

      var d = {
        nombre: limpiar(f.nombre.value, 60),
        whatsapp: limpiar(f.whatsapp.value, 20),
        edad: limpiar(f.edad.value, 2),
        servicio: limpiar(f.servicio.value, 80),
        fecha: limpiar(f.fecha.value, 10),
        hora: limpiar(f.hora.value, 5),
        diseno: limpiar(f.diseno.value, 300),
        comentarios: limpiar(f.comentarios.value, 500)
      };
      var edad = Number(d.edad);
      var digitos = d.whatsapp.replace(/\D/g, '');

      var validos = [
        marcar('nombre', /^[\p{L}][\p{L}\s.'-]{1,59}$/u.test(d.nombre) ? '' : 'Escribe tu nombre, de 2 a 60 letras.'),
        marcar('whatsapp', /^[0-9+()\s-]+$/.test(d.whatsapp) && digitos.length >= 10 && digitos.length <= 15
          ? '' : 'Escribe un número válido con lada (10 dígitos).'),
        marcar('edad', Number.isInteger(edad) && edad >= 15 && edad <= 99
          ? '' : 'Este servicio es para mayores de 15 años.'),
        marcar('servicio', d.servicio ? '' : 'Elige un servicio.'),
        marcar('fecha', /^\d{4}-\d{2}-\d{2}$/.test(d.fecha) && d.fecha >= f.fecha.min
          ? '' : 'Elige una fecha de hoy en adelante.'),
        marcar('hora', d.hora ? '' : 'Elige un horario.'),
        marcar('tutor', !bloqueTutor.hidden && !f.tutor.checked
          ? 'Si tienes menos de 18 años, tu padre, madre o tutor debe autorizar la cita.' : ''),
        marcar('privacidad', f.privacidad.checked ? '' : 'Acepta el aviso de privacidad para continuar.')
      ];

      if (!validos.every(Boolean)) {
        var primero = form.querySelector('[aria-invalid="true"]');
        if (primero) primero.focus();
        return;
      }

      var texto = [
        'Hola ' + CONFIG.marca + ', quiero agendar una cita:',
        '',
        'Nombre: ' + d.nombre,
        'WhatsApp: ' + d.whatsapp,
        'Edad: ' + d.edad,
        'Servicio: ' + d.servicio,
        'Fecha: ' + d.fecha,
        'Hora: ' + d.hora,
        'Referencia: ' + (d.diseno || 'No envió'),
        'Comentarios: ' + (d.comentarios || 'Ninguno'),
        'Autoriza tutor: ' + (f.tutor.checked ? 'Sí' : 'No aplica')
      ].join('\n');

      var url = waUrl(texto);
      respaldo.href = url;
      window.open(url, '_blank', 'noopener,noreferrer');
      aviso.hidden = false;

      // Evita envíos dobles por toques repetidos
      boton.disabled = true;
      setTimeout(function () { boton.disabled = false; }, 5000);
    });
  }

  function iniciarReveal() {
    var items = document.querySelectorAll('.section, .panel, .banner, .style-card, .gallery figure, .album-gallery figure, .trend, .hero-actions, .step, .cita-info-card, .form');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    items.forEach(function (el) {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-scale')) {
        el.classList.add('reveal');
      }
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
    iniciarMenu();
    iniciarEnlacesWhatsApp();
    iniciarFiltros();
    iniciarAlbumes();
    iniciarReveal();
    var form = document.getElementById('form-cita');
    if (form) iniciarCita(form);
  });
})();
