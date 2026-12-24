/* PACE · Estilos en línea de la barra lateral
   ============================================================
   Solo la caja: el fondo, la banda del logo y el botón de plegar. Lo de dentro se ve en
   `Sidebar.cuaderno.css.jsx`, y el cajón, el recorte del logo y la escala, en `Sidebar.hoja.jsx`.

   POR QUÉ `sidebarStyles` SE EXPONE A window. Es un `const`, y en el artefacto compilado cada archivo va
   envuelto en su propia IIFE: un `const` de este archivo NO lo ve `Sidebar.logo.jsx`. El build solo
   re-expone automáticamente `function` y `var` de primer nivel. Los consumidores lo leen PELADO
   (`sidebarStyles.root`): se resuelve al RENDERIZAR, no al evaluar el archivo, así que no depende de quién
   evalúe antes, que en PACE.html no está garantizado.

   ORDEN DE CARGA: después de `Sidebar.hoja.jsx` y ANTES de `Sidebar.logo.jsx` y de `Sidebar.jsx`.
   ============================================================ */

const sidebarStyles = {
  root: {
    position: 'relative',  // contexto del botón de plegar
    width: 280,
    height: 'calc(100 * var(--pace-vh, 1vh))',
    maxHeight: 'calc(100 * var(--pace-vh, 1vh))',
    background: 'var(--paper-2)',
    borderRight: '1px solid var(--line)',
    /* Sin margen a los lados: el dibujo va de borde a borde y cada sección pone el suyo (--margen). */
    padding: '18px 0',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    overflowY: 'auto',
    transition: 'width 260ms var(--ease), padding 260ms var(--ease)',
  },
  /* 160 px de logo en el centro. Del pie del logo a la fecha hay 106 px, que son del dibujo
     (.pace-sb-hoy): su suelo cae a 160 px y la fecha se apoya en él. Los tres números van juntos. */
  logoBar: { display: 'flex', justifyContent: 'center' },
  /* Sin `display`: el recorte del logo lo pone la hoja y un estilo en línea le ganaría. */
  logo: { width: 160 },
  /* 24 px, el mínimo de WCAG 2.2 AA (2.5.8), y no 44: a 44 pisaría el dibujo del logo. Sin caja, para no
     cortar el paisaje. En el cajón mide 44 (la hoja). */
  toggleFloating: {
    position: 'absolute',
    top: 14,
    right: 12,
    width: 24, height: 24,
    display: 'grid', placeItems: 'center',
    color: 'var(--ink-3)',
    border: 0,
    borderRadius: 'var(--r-sm)',
    background: 'none',
    cursor: 'pointer',
    zIndex: 2,
  },
};

Object.assign(window, { sidebarStyles });
