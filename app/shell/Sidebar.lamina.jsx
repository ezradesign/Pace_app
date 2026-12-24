/* PACE · EL DIBUJO DE LA BARRA LATERAL
   ====================================
   Un trozo de lámina a tinta detrás del logo, con la fecha apoyada en su suelo (Ez, 24 dic. 2026: la
   «D arriba»). Son las láminas de la home, recortadas por su motivo: ni un archivo más. Cada día sale
   uno, el mismo de la mañana a la noche, según la estación, y nunca de una lámina que la home enseñe
   ese día (`paceLaminasDelDia`).

   PARA QUITAR UNO, basta con borrar su nombre de SIDEBAR_TURNO; para añadirlo, ponerlo ahí y en la tabla.

   Este archivo decide y coloca; pintar es cosa de `Sidebar.cuaderno.css.jsx`.
   ORDEN DE CARGA: antes que `Sidebar.jsx`. `paisaje.js` carga después, y se le pregunta al pintar. */

/* [lámina, lado, ancho, cima, pie, fundido, alto]. El ancho, la cima y el pie son fracciones del dibujo
   entero: el motivo está pegado a su lado (derecha o izquierda), ocupa ese ancho y va de la cima al suelo
   donde se apoya. El fundido son los dos puntos, en % del ancho de la barra, donde lo que asoma por el
   otro lado (la parra de al lado, un trozo de casa) se deshace en el papel. El alto, en px, solo si 126
   le queda grande o pequeño. */
const SIDEBAR_MOTIVOS = {
  molino:    ['trigal', 'derecha', .38, .23, .57],
  vaca:      ['prado-vaca', 'derecha', .41, .58, .77],
  puente:    ['puente', 'derecha', .44, .42, .77],
  barca:     ['lago', 'derecha', .40, .53, .80, null, 100],
  cabana:    ['invierno', 'derecha', .36, .33, .73],
  faro:      ['costa', 'derecha', .36, .33, .68, [5, 16], 80],
  sauce:     ['sauce', 'derecha', .42, .11, .74, [11, 34]],
  fuente:    ['fuente', 'derecha', .36, .31, .84, [11, 34], 112],
  masia:     ['vinedo', 'derecha', .38, .20, .79, [11, 34], 112],
  olivo:     ['pueblo-noche', 'derecha', .40, .18, .80, [11, 34], 132],
  colmenas:  ['primavera', 'derecha', .42, .50, .82],
  tronco:    ['otono', 'derecha', .45, .48, .85],
  banco:     ['afternoon', 'derecha', .48, .60, .89],
  roble:     ['prado-vaca', 'izquierda', .40, .17, .70, [11, 34]],
  almendro:  ['primavera', 'izquierda', .42, .05, .70, [11, 34]],
  castano:   ['otono', 'izquierda', .44, 0, .72, [11, 34]],
  pino:      ['costa', 'izquierda', .42, .15, .73, [11, 34]],
  higuera:   ['fuente', 'izquierda', .40, .12, .84, [11, 34]],
  vinas:     ['vinedo', 'izquierda', .42, .20, .84, [16, 40]],
  pueblo:    ['pueblo-noche', 'izquierda', .44, .18, .76, [11, 34]],
  cipreses:  ['dusk', 'izquierda', .42, .13, .58, [11, 34]],
  abetos:    ['invierno', 'izquierda', .42, .15, .74, [11, 34]],
  sierra:    ['weekend', 'izquierda', .46, .13, .62],
  escalera:  ['puente', 'izquierda', .38, 0, .80, [14, 38]],
  amapolas:  ['trigal', 'izquierda', .38, .25, .86, [14, 38]],
  lago:      ['lago', 'izquierda', .46, .22, .78, [11, 34]],
};

/* Los que valen todo el año y los que tienen su tiempo: la flor, la uva y la nieve solo salen en el suyo. */
const SIDEBAR_TURNO = {
  siempre: 'molino roble puente pueblo barca cipreses sauce sierra faro escalera masia pino fuente lago vaca olivo banco',
  invierno: 'cabana abetos',
  primavera: 'almendro colmenas amapolas higuera',
  verano: 'vinas colmenas amapolas higuera',
  otono: 'castano tronco vinas higuera',
};

/* El motivo de un día: de los que ese día no están en la home ni son de la lámina de ayer, el que lleva
   más sin salir. Los de su tiempo cuentan el doble, para que se note la estación. Con un turno fijo no
   bastaba: cada vez que la home ocupaba una lámina, el de al lado salía dos días seguidos. Se cuenta
   desde un día fijo y así todo el mundo ve el mismo sin guardar nada; se calcula una vez al día. */
const SIDEBAR_DIA_UNO = Date.UTC(2026, 0, 1) / 86400000;
const sidebarMotivos = {};
function sidebarMotivoDe(fecha) {
  /* Número de día por fecha local: Date.UTC evita que el cambio de hora repita o salte uno. */
  const hoy = Math.round(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / 86400000);
  if (sidebarMotivos[hoy]) return sidebarMotivos[hoy];
  if (!window.paceLaminasDelDia || !window.paceEstacionDe) return 'molino';
  const salio = {};
  let elegido = 'molino';
  for (let dia = Math.min(SIDEBAR_DIA_UNO, hoy); dia <= hoy; dia++) {
    const u = new Date(dia * 86400000);
    const f = new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate());
    const ocupadas = window.paceLaminasDelDia(f).concat(SIDEBAR_MOTIVOS[elegido][0]);
    const deTiempo = SIDEBAR_TURNO[window.paceEstacionDe(f)].split(' ');
    let mejor = -1;
    deTiempo.concat(SIDEBAR_TURNO.siempre.split(' ')).forEach((m, i) => {
      if (ocupadas.indexOf(SIDEBAR_MOTIVOS[m][0]) >= 0) return;
      const espera = (salio[m] === undefined ? 400 - i : dia - salio[m]) * (i < deTiempo.length ? 2 : 1);
      if (espera > mejor) { mejor = espera; elegido = m; }
    });
    salio[elegido] = dia;
  }
  sidebarMotivos[hoy] = elegido;
  return elegido;
}

/* Las medidas salen del dibujo y no del ancho de la barra: con CSS y sin observar nada, vale igual en la
   columna, en el cajón y con la barra encogida. El suelo del motivo cae en SUELO; el motivo mide su alto
   sin pasarse de un cuarto más de su ancho; y el dibujo nunca es más estrecho que la barra. */
const SIDEBAR_LAMINA = { alto: 200, suelo: 160, motivo: 126, proporcion: .5628 };

function SidebarLamina() {
  const nombre = sidebarMotivoDe(new Date());
  const [lamina, lado, ancho, cima, pie, fundido, alto] = SIDEBAR_MOTIVOS[nombre];
  const L = SIDEBAR_LAMINA;
  const natural = 'min(100%, 312px) / ' + ancho;
  const pedido = ((alto || L.motivo) / ((pie - cima) * L.proporcion)).toFixed(1) + 'px';
  const estilo = {
    '--sb-lamina': 'var(--lam-' + lamina + ')',
    '--sb-ancho': 'max(100%, clamp(' + natural + ' * .45, ' + pedido + ', ' + natural + ' * 1.25))',
    /* El % de una máscara es del hueco que sobra, así que un pie al 57 % se ancla con su 57 %. */
    '--sb-sitio': (lado === 'derecha' ? 'right 0' : 'left 0') + ' top calc(' + (pie * 100).toFixed(1) + '% + ' + (L.suelo - pie * L.alto).toFixed(1) + 'px)',
  };
  if (fundido) {
    estilo['--sb-desde'] = fundido[0] + '%';
    estilo['--sb-hasta'] = fundido[1] + '%';
  }
  return (
    <div className="pace-sb-lamina" data-pace-sidebar-lamina={nombre} data-lado={lado} data-fundido={fundido ? '1' : '0'}
      aria-hidden="true" style={estilo}><i /></div>
  );
}

Object.assign(window, { SIDEBAR_MOTIVOS, SIDEBAR_TURNO, sidebarMotivoDe, SidebarLamina });
