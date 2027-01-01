/* PACE · strings i18n — EL MENU DE PAUSA (s187)
   Extraido de `strings/ui.js`, que llego a 503 lineas al entrar la PROPUESTA
   del menu (regla §1 de CLAUDE.md). Es el mismo movimiento que hizo s81 con el
   split por dominio y que repitio s148 con el cuerpo: cuando un dominio crece,
   sale entero en vez de repartirse.

   Se lleva TODO `break.*` -- las cuatro tarjetas y la propuesta-, no solo lo
   nuevo: partir un prefijo entre dos archivos habria sido peor que el problema
   que resuelve.

   Carga DESPUES de _bootstrap.js y ANTES de useT.jsx, como sus hermanos. */

Object.assign(window.PACE_STRINGS.es, {
    'break.tag':                     'Bloque terminado',   /* «Ciclo completado» tras el bloque 1, con el aro en «Ciclo 1 / 4» (Ez, 3A de la caza del móvil, 22 nov.) */
    /* Antes de hacer la pausa, no «Pausa bien hecha»: el mismo título que con jornada (auditoría de Fable, F3). */
    'break.title':                   'Tu pausa',
    'break.subtitle':                'Elige tu pausa.',   /* el rótulo de arriba ya dice «Bloque terminado» (Ez, 4A del 23 nov.) */
    'break.breathe.label':           'Respira',
    'break.breathe.desc':            '2 min para volver al centro',
    'break.stretch.label':           'Estira',
    'break.stretch.desc':            'Afloja la tensión',
    'break.move.label':              'Mueve',   /* como en la home, las bibliotecas y el cajón (Ez, F3A del 24 nov. 2026; antes «Muévete») */
    'break.move.desc':               'Antídoto rápido a la silla',
    'break.water.label':             'Hidrátate',
    'break.water.desc':              'Un vaso ahora',
    'break.done':                    'Ya hecho hoy · otra ronda si quieres',
    'break.prop.sitting':            'Has terminado un Foco de {n} minutos',
    'break.prop.water':              'Hoy no has apuntado ningún vaso',
    'break.prop.third':              'Tercer bloque de hoy',
    'break.prop.pending.extra':      'Hoy aún no hay sesión de Estira',
    'break.prop.pending.move':       'Hoy aún no hay sesión de Mueve',
    'break.prop.pending.breathe':    'Hoy aún no hay sesión de Respira',
    'break.prop.meta':               '{n} min · {m}',
    'break.prop.start':              'Empezar',
    'break.recommended':             'Para ti',
    'break.skip':                    'Ahora no',
    'break.ritmo.tag':               'Bloque {n} de {m} · hecho',
    'break.ritmo.title':             'Tu pausa',
    'break.ritmo.sub':               '{h} · Lo que toca ahora.',
    'break.ritmo.hacer':             'Hacer la pausa',
    'break.ritmo.seguir':            'Seguir con el bloque {n}',
    /* La pausa hecha a tu manera, sin la rutina (Ez, 4A del 8 nov. 2026): junto a «Ahora no». */
    'break.ritmo.cuenta':            'Ya la hice por mi cuenta',
    'break.ritmo.agua':              'y un vaso de agua',
    'break.ritmo.vaso':              'un vaso ahora',
    /* «La de antes» (Ez, 5A del 15 nov. 2026): la última rutina que acabaste, en su fila. */
    'break.antes':                   'la de antes, {n} min',
    'break.ritmo.comida':            'Hora de comer',
    'break.ritmo.conAgua':           'con un vaso de agua',
    'break.ritmo.comer':             'Ir a comer',
    'break.ritmo.pasos':             'Ver los pasos',
    'break.ritmo.aplazar':           '5 minutos más',
    'break.ritmo.vasos':             '{n} de {m} hoy',
});

Object.assign(window.PACE_STRINGS.en, {
    'break.tag':                     'Block done',
    'break.title':                   'Your break',
    'break.subtitle':                'Choose your break.',
    'break.breathe.label':           'Breathe',
    'break.breathe.desc':            '2 min to pause and breathe',
    'break.stretch.label':           'Stretch',
    'break.stretch.desc':            'Ease the tension',
    'break.move.label':              'Move',
    'break.move.desc':               'A quick antidote to sitting',
    'break.water.label':             'Hydrate',
    'break.water.desc':              'A glass right now',
    'break.done':                    'Done today · another round if you like',
    'break.prop.sitting':            'You finished a {n}-minute Focus block',
    'break.prop.water':              'No glasses logged today',
    'break.prop.third':              'Third block today',
    'break.prop.pending.extra':      'No Stretch session yet today',
    'break.prop.pending.move':       'No Move session yet today',
    'break.prop.pending.breathe':    'No Breathe session yet today',
    'break.prop.meta':               '{n} min · {m}',
    'break.prop.start':              'Start',
    'break.recommended':             'For you',
    'break.skip':                    'Not now',
    'break.ritmo.tag':               'Block {n} of {m} · done',
    'break.ritmo.title':             'Your break',
    'break.ritmo.sub':               '{h} · What comes next.',
    'break.ritmo.hacer':             'Take the break',
    'break.ritmo.seguir':            'Continue to block {n}',
    'break.ritmo.cuenta':            'I already did one',   /* sonaba a canción (Ez, 9A del 18 nov.) */
    'break.ritmo.agua':              'and a glass of water',
    'break.ritmo.vaso':              'a glass now',
    'break.antes':                   'your last one, {n} min',
    'break.ritmo.comida':            'Lunchtime',
    'break.ritmo.conAgua':           'with a glass of water',
    'break.ritmo.comer':             'Take a lunch break',
    'break.ritmo.pasos':             'See the steps',
    'break.ritmo.aplazar':           '5 more minutes',
    'break.ritmo.vasos':             '{n} of {m} today',
});
