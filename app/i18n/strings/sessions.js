/* PACE - strings i18n - sessions (sesion 81 / v0.33.1)
   Extraido de strings.js en split por dominio.
   Patches window.PACE_STRINGS.{es,en} con keys de las actividades vivas:
     - session.*               (shell + prep + done compartidos)
     - common.*                (close/time/rounds/breaths/of compartidos)
     - lib.*                   (etiquetas comunes de biblioteca)
     - focus.*                 (FocusTimer)
     - breathe.phase.*         (etiquetas de fase de respiracion)
     - breathe.prepCopy/doneCopy (sesion guiada)
     - breathe.safety.*        (modal de seguridad de Rondas/Wim Hof)
     - lib.breathe.*           (BreatheLibrary)
     - move.*                  (Estira sesion + Move pasos)
     - lib.move.*              (MoveLibrary - Mueve)
     - lib.extra.*             (ExtraLibrary - Estira)
     - hydrate.*               (HydrateModule)
   Carga DESPUES de _bootstrap.js y ANTES de useT.jsx.
*/

Object.assign(window.PACE_STRINGS.es, {
    // Session (compartido: shell + prep + done)
    'session.exit':                    'Salir',
    'session.prep':                    'Prepárate',
    'session.startNow':                'Empezar ahora',
    'session.backToHome':              'Volver al inicio',
    'session.sigue.ciclo':             'Empezar el bloque {n}',  
    'session.sigue.pausa':             'Volver · te quedan {min} min de pausa',
    'session.sigue.pausa.uno':         'Volver · te queda 1 min de pausa',
    'session.sigue.solo':              'Vuelves solo en {n} s',
    'session.next':                    'Siguiente',
    'session.focusDoneMeta':           'Foco completado',
    'session.focusDoneCopy':           'Un tramo de atención sostenida.',
    'session.doneMeta':                'Sesión completada',
    'session.antidoteDone':            'Antídoto completado',
    'session.moveDone':                'Movimiento completado',
    'session.stretchDone':             'Estiramiento completado',
    'session.notCounted':              'Sesión sin contar',
    'session.notCountedCopy':          'Con menos de medio minuto no se cuenta. Vuelve cuando quieras.',
    'session.notCountedCopy.sinTrabajo': 'Sin ningún ejercicio hecho no se cuenta. Vuelve cuando quieras.',
    'session.hold':                    'Retén sin aire',
    'session.breatheAgain':            'Respirar de nuevo',
    'session.holdCue':                 'Pulsa cuando sientas la necesidad de respirar.',
    'session.seconds':                 'segundos',
    'session.hint':                    'Espacio pausar · Esc salir',
    'session.resume':                  '▶ Reanudar',
    'session.pause':                   '❚❚ Pausar',
    'session.finish':                  '▶| Terminar',
    'session.round':                   'Ronda',

    // Move / Extra (pasos)
    'move.stepCount':                  'Paso {current} de {total}',
    'move.nextStep':                   'Siguiente',
    'move.lastStep':                   'Último paso',
    'move.prev':                       '← Anterior',
    'move.next':                       'Siguiente →',
    'move.doneMeta':                   'Antídoto completado',
    'move.doneCopy':                   'Un rato para el cuerpo, entre tareas.',

    // Focus
    'focus.minutes.custom.title':      'Minutos personalizados (5–180)',
    'focus.minutes.grupo':             'Minutos del bloque de foco',
    'focus.minutes.n':                 '{n} minutos',
    'focus.cycleOf':                   'Bloque {n} de 4',   /* «bloque», como la jornada (Ez, U1A del 24 nov.) */
    'focus.cycleNext':                 'Luego · Bloque {n} de 4',   /* «Siguiente · Bloque 2 de 4» llegaba al ancho del aro y lo hacía crecer 25 px; «Luego», como la tarjeta del día */
    'focus.exacta':                    'Avisos a su hora ›',
    'focus.exacta.aria':               'Avisos a su hora: abre el ajuste de Android',
    'focus.min':                       'Min',
    'focus.other':                     'Otro',
    'focus.restart':                   'Reiniciar',
    'focus.restartBlock':              'Reiniciar bloque',
    'focus.cambioMin.title':           '¿Cambiar a un bloque de {n} min?',
    'focus.start':                     'Empezar foco',
    /* s166: el CTA del Pomodoro dependia SOLO del estado del motor, nunca del
       modo, asi que en Pausa y Larga invitaba a 'Empezar foco' encima de un
       reloj de 5 min que no es foco. La etiqueta se elige por modo mas abajo
       (FocusTimer.jsx); las dos pausas comparten palabra porque el tab de
       arriba ya dice cual de las dos es. */
    'focus.startPause':                'Empezar pausa',
    'focus.pause':                     'Pausar',
    'focus.tab.done':                  '● Foco terminado · PACE',
    'mini.fin':                        'Foco terminado',
    'mini.fin.sub':                    'Vuelve a PACE para tu pausa',
    'mini.volver':                     'Volver',
    'mini.ir':                         'Ir a PACE',
    'mini.espera.sub':                 'Vuelve a PACE para el bloque {n}',
    'mini.abrir':                      'Miniventana',
    'mini.abrir.aria':                 'Abrir la miniventana, encima de todas las ventanas',
    'focus.continue':                  'Continuar',
    'focus.startAnother':              'Otro bloque',   /* «Empezar otro bloque» se partía en dos líneas en el botón del aro (tope 169 px) y empujaba la home */
    'focus.cycleComplete':             'Bloque terminado',  
    'focus.manual.label':              'Foco manual',
    'focus.mode.focus':                'Foco',
    'focus.mode.pause':                'Pausa corta',
    'focus.mode.long':                 'Pausa larga',
    // Descriptor de Foco por DURACIÓN (s124). getFocusDescriptorKey (support)
    // devuelve la KEY; el consumidor traduce. Reemplaza al fijo subtitle.focus.
    'focus.subtitle.short':            'Foco breve',
    'focus.subtitle.deep':             'Concentración profunda',
    'focus.subtitle.sustained':        'Atención sostenida',
    'focus.subtitle.deepWork':         'Trabajo en profundidad',
    'focus.subtitle.extended':         'Sesión extendida',
    'focus.subtitle.pause':            'Desconecta 5 min',
    'focus.subtitle.long':             'Pausa larga · estira y respira',

    // Common (compartido entre sesiones)
    'common.close':                    'Cerrar',
    'common.time':                     'Tiempo',
    'common.rounds':                   'Rondas',
    'common.breaths':                  'Respiraciones',
    'common.breath':                   'Respiración',
    'common.of':                       'de',

    // Breathe (fases de sesión activa)
    'breathe.phase.inhala':            'Inhala',
    'breathe.phase.exhala':            'Exhala',
    'breathe.phase.sosten':            'Sostén',
    'breathe.phase.inhala.mas':        'Inhala más',
    'breathe.phase.inhala.oceanica':   'Inhala oceánica',
    'breathe.phase.exhala.oceanica':   'Exhala oceánica',
    'breathe.phase.inhala.izq':        'Inhala izq.',
    'breathe.phase.inhala.dcha':       'Inhala dcha.',
    'breathe.phase.exhala.dcha':       'Exhala dcha.',
    'breathe.phase.exhala.izq':        'Exhala izq.',
    'breathe.phase.respira':           'Respira',
    'breathe.phase.respira.suave':     'Respira suave',
    'breathe.phase.inhala.vientre':    'Inhala al vientre',
    'breathe.phase.exhala.zumbando':   'Exhala zumbando',
    'breathe.phase.sosten.vacio':      'Sostén en vacío',

    // Breathe (sesión)
    'breathe.prepCopy':                'Siéntate cómodo. Respira natural.',
    /* En la pausa larga de «Dos horas: sal de la silla» (recorrido de tester, 18 nov. 2026). */
    'breathe.prepCopy.dePie':          'De pie o sentado. Respira natural.',
    'breathe.doneCopy':                'Has dedicado un rato a respirar.',

    // Libraries (compartido)
    'lib.tag':                         'Biblioteca',

    // Breathe Library
    'lib.breathe.title':               'Respira',
    'lib.breathe.subtitle':            'Respiración guiada: pranayamas, coherencia, rondas.',

    // CUERPO (Mueve/Estira) -> strings/sessions.body.js  (s148)
    // lib.move.* · lib.extra.* · move.* de sesión · contrato v1 · runner
    // guiado · capa editorial · el descanso que guía. Salieron de aquí al
    // rebasar este archivo las 500 líneas; su archivo lleva ES y EN juntos,
    // como manda la decisión s81.


    // Feedback ligero del cierre (s116 · B2.2b-2). Una sola pregunta al
    // terminar, opcional y saltable; respuestas de igual peso semánticamente
    // alineadas + «Ahora no» secundario + acuse mínimo. Sin porcentajes.
    'session.feedback.question':       '¿Te ayudó esta pausa?',
    'session.feedback.yes':            'Sí',
    'session.feedback.some':           'Un poco',
    'session.feedback.no':             'No',
    'session.feedback.later':          'Ahora no',
    'session.feedback.thanks':         'Gracias',
    'session.feedback.aparta':         'Gracias. Durante una semana no te la propondré en las pausas.',
    'session.feedback.deshacer':       'Deshacer',
    /* El «No» con su porqué (Ez, 4A del 15 nov. 2026; SessionFeedback.jsx). */
    'session.feedback.porque':         '¿Por qué?',
    'session.feedback.aqui':           'Aquí no podía',
    'session.feedback.dificil':        'Difícil',
    'session.feedback.molesto':        'Me molestó',
    'session.feedback.aparta.si':      'Gracias. Si no me dices por qué, no te la propondré durante una semana.',
    'session.feedback.noAparta':       'Gracias. No la aparto: otro día puede encajar.',
    'session.feedback.molesto.aparta': 'Gracias. Durante una semana no te la propondré.',
    'session.feedback.dolor':          'Si notas dolor, para y lee',

    // Hydrate
    'hydrate.tag':                     'Hidratación',
    'hydrate.title':                   'Hidrátate',
    'hydrate.subtitle':                'Un sorbo ahora, un regalo a tu yo de las 5.',
    'hydrate.glasses.today':           'Vasos hoy',
    'hydrate.less':                    'Un vaso menos',
    'hydrate.more':                    'Un vaso más',
    'hydrate.vaso.lleno':              'Vaso {n} de {total}, lleno',
    'hydrate.vaso.vacio':              'Vaso {n} de {total}, vacío',
    'hydrate.tip.label':               'Consejo:',
    'hydrate.tip':                     'Llena una botella de 500 ml por la mañana y otra después de comer. Dos botellas = 4 vasos. Hecho.',

    // BreatheLibrary safety modal
    'breathe.safety.before':           'Antes de empezar',
    'breathe.safety.check':            'Lo he leído y asumo mi responsabilidad',
    'breathe.safety.cancel':           'Cancelar',
    'breathe.safety.start':            'Empezar sesión',
    'breathe.safety.required':         'Requiere lectura de seguridad',
    'breathe.safety.body.intro.pre':   'Esta técnica implica ',
    'breathe.safety.body.intro.bold.both':  'hiperventilación controlada y apnea',
    'breathe.safety.body.intro.bold.apnea': 'retenciones largas de la respiración',
    'breathe.safety.body.intro.bold.hiper': 'hiperventilación controlada',
    'breathe.safety.body.intro.post':  '. Puede causar mareo, cosquilleo o desmayo.',
    'breathe.safety.body.rule1.pre':   'Practícala ',
    'breathe.safety.body.rule1.bold':  'sentado o tumbado',
    'breathe.safety.body.rule1.post':  ', nunca de pie',
    'breathe.safety.body.rule2':       'Nunca en el agua, conduciendo ni en altura',
    'breathe.safety.body.rule3':       'No la hagas si tienes epilepsia, hipertensión, cardiopatía o una hernia, ni embarazada',
    'breathe.safety.body.rule4':       'Detente si te mareas o sientes molestias',

    // Constructor de rutinas (F7 · s93)
    'custom.section.title':            'Tus rutinas',
    'custom.section.aside':            'En Mueve y en Estira',
    'custom.locked.copy':              'Combina ejercicios del catálogo y guarda tus propias rutinas. Es parte de PACE completo.',
    'custom.empty.copy':               'Combina ejercicios del catálogo y guarda tu propia rutina.',
    'custom.create':                   'Crear rutina',
    'custom.limit':                    'Has llegado a las {n} rutinas.',
    'custom.tag':                      'PROPIA',
    'custom.code':                     'Rutina propia',
    'custom.steps.one':                '1 ejercicio',
    'custom.steps.many':               '{n} ejercicios',
    'custom.card.edit':                'Editar',
    'custom.builder.tag':              'Constructor',
    'custom.builder.title.new':        'Nueva rutina',
    'custom.builder.title.edit':       'Editar rutina',
    'custom.builder.subtitle':         'Elige ejercicios y ajusta su duración.',
    'custom.builder.name.label':       'Nombre',
    'custom.builder.name.placeholder': 'Mi rutina',
    'custom.builder.steps.label':      'Ejercicios',
    'custom.builder.empty':            'Aún no hay ejercicios. Añade el primero.',
    'custom.builder.add':              'Añadir ejercicio',
    'custom.builder.approx':           '≈ {min} min',
    'custom.builder.save':             'Guardar',
    'custom.builder.cancel':           'Cancelar',
    'custom.builder.delete':           'Eliminar rutina',
    'custom.builder.delete.confirm':   'Toca otra vez para borrar',
    'custom.picker.title':             'Elige un ejercicio',
    'custom.picker.back':              '← Volver',
    'custom.step.up':                  'Subir',
    'custom.step.down':                'Bajar',
    'custom.step.remove':              'Quitar',
    'custom.step.perSide':             '{s} s por lado',
    'custom.builder.needWork':         'Añade al menos un ejercicio: solo con descansos no hay rutina.',
    // El borrador que espera (Ez, «U1 B», 29 oct.)
    'custom.draft.seguir':             'Seguir con tu borrador',
    'custom.draft.sigues':             'Sigues con tu borrador {cuando}.',
    'custom.draft.sigues.edit':        'Sigues con tus cambios en «{name}».',
    'custom.draft.cero':               'Empezar de cero',
    'custom.draft.deshacer':           'Deshacer los cambios',
    'custom.draft.cuando.hoy':         'de hoy, {h}',
    'custom.draft.cuando.ayer':        'de ayer, {h}',
    'custom.draft.cuando.dia':         'del {d}',
    // Lo que no deja guardar, encima de Guardar (Ez, «C6 A», 29 oct.)
    'custom.save.tope':                'Ya tienes {n} rutinas, el máximo. Borra una para guardar esta; tu borrador sigue aquí.',
    'custom.save.borrada':             'Esta rutina se ha borrado en otra pestaña.',
    'custom.save.comoNueva':           'Guardarla como nueva',
});

Object.assign(window.PACE_STRINGS.en, {
    // Session (shared: shell + prep + done)
    'session.exit':                    'Exit',
    'session.prep':                    'Get ready',
    'session.startNow':                'Start now',
    'session.backToHome':              'Back to Home',
    'session.sigue.ciclo':             'Start block {n}',  
    'session.sigue.pausa':             'Back · {min} min of break left',
    'session.sigue.pausa.uno':         'Back · 1 min of break left',
    'session.sigue.solo':              'Going back in {n} s',
    'session.next':                    'Next',
    'session.focusDoneMeta':           'Focus complete',
    'session.focusDoneCopy':           'A stretch of sustained attention.',
    'session.doneMeta':                'Session completed',
    'session.antidoteDone':            'Antidote completed',
    'session.moveDone':                'Movement completed',
    'session.stretchDone':             'Stretch completed',
    'session.notCounted':              'Not counted',
    'session.notCountedCopy':          'Sessions under 30 seconds aren’t counted. Come back whenever you like.',
    'session.notCountedCopy.sinTrabajo': 'This session wasn’t counted because no exercises were completed. Come back whenever you like.',
    'session.hold':                    'Hold after exhaling',
    'session.breatheAgain':            'Breathe again',
    'session.holdCue':                 'Press when you feel the need to breathe.',
    'session.seconds':                 'seconds',
    'session.hint':                    'Space to pause · Esc to exit',
    'session.resume':                  '▶ Resume',
    'session.pause':                   '❚❚ Pause',
    'session.finish':                  '▶| Finish',
    'session.round':                   'Round',

    // Move / Extra (steps)
    'move.stepCount':                  'Step {current} of {total}',
    'move.nextStep':                   'Next',
    'move.lastStep':                   'Last step',
    'move.prev':                       '← Previous',
    'move.next':                       'Next →',
    'move.doneMeta':                   'Antidote completed',
    'move.doneCopy':                   'A moment for your body, between tasks.',

    // Focus
    'focus.minutes.custom.title':      'Custom duration (5–180 min)',
    'focus.minutes.grupo':             'Focus block minutes',
    'focus.minutes.n':                 '{n} minutes',
    'focus.cycleOf':                   'Block {n} of 4',
    'focus.cycleNext':                 'Next · Block {n} of 4',
    'focus.exacta':                    'Alerts on time ›',
    'focus.exacta.aria':               'Alerts on time: opens the Android setting',
    'focus.min':                       'Min',
    'focus.other':                     'Other',
    'focus.restart':                   'Restart',
    'focus.restartBlock':              'Restart block',
    'focus.cambioMin.title':           'Switch to a {n}-minute block?',
    'focus.start':                     'Start Focus',
    'focus.startPause':                'Start break',
    'focus.pause':                     'Pause',
    'focus.tab.done':                  '● Focus done · PACE',
    'mini.fin':                        'Focus done',
    'mini.fin.sub':                    'Back to PACE for your break',
    'mini.volver':                     'Back',
    'mini.ir':                         'Go to PACE',
    'mini.espera.sub':                 'Back to PACE for block {n}',
    'mini.abrir':                      'Mini window',
    'mini.abrir.aria':                 'Open the mini window, on top of every window',
    'focus.continue':                  'Continue',
    'focus.startAnother':              'Another block',
    'focus.cycleComplete':             'Block done',    
    'focus.manual.label':              'Manual Focus',
    'focus.mode.focus':                'Focus',
    'focus.mode.pause':                'Short break',
    'focus.mode.long':                 'Long break',
    // Focus descriptor by DURATION (s124). getFocusDescriptorKey (support)
    // returns the KEY; the consumer translates. Replaces the fixed subtitle.focus.
    'focus.subtitle.short':            'Quick focus',
    'focus.subtitle.deep':             'Deep focus',
    'focus.subtitle.sustained':        'Sustained attention',
    'focus.subtitle.deepWork':         'Deep work',
    'focus.subtitle.extended':         'Extended session',
    'focus.subtitle.pause':            'Step away for 5 min',
    'focus.subtitle.long':             'Long break · stretch and breathe',

    // Common (shared across sessions)
    'common.close':                    'Close',
    'common.time':                     'Time',
    'common.rounds':                   'Rounds',
    'common.breaths':                  'Breaths',
    'common.breath':                   'Breath',
    'common.of':                       'of',

    // Breathe (active session phases)
    'breathe.phase.inhala':            'Inhale',
    'breathe.phase.exhala':            'Exhale',
    'breathe.phase.sosten':            'Hold',
    'breathe.phase.inhala.mas':        'Inhale more',
    'breathe.phase.inhala.oceanica':   'Oceanic inhale',
    'breathe.phase.exhala.oceanica':   'Oceanic exhale',
    'breathe.phase.inhala.izq':        'Inhale left',
    'breathe.phase.inhala.dcha':       'Inhale right',
    'breathe.phase.exhala.dcha':       'Exhale right',
    'breathe.phase.exhala.izq':        'Exhale left',
    'breathe.phase.respira':           'Breathe',
    'breathe.phase.respira.suave':     'Breathe gently',
    'breathe.phase.inhala.vientre':    'Breathe into your belly',
    'breathe.phase.exhala.zumbando':   'Humming exhale',
    'breathe.phase.sosten.vacio':      'Hold after exhaling',

    // Breathe (session)
    'breathe.prepCopy':                'Sit comfortably. Breathe naturally.',
    'breathe.prepCopy.dePie':          'Standing or sitting. Breathe naturally.',
    'breathe.doneCopy':                'You took a moment to breathe.',

    // Libraries (shared)
    'lib.tag':                         'Library',

    // Breathe Library
    'lib.breathe.title':               'Breathe',
    'lib.breathe.subtitle':            'Guided breathwork: pranayamas, coherence, rounds.',

    // BODY (Move/Stretch) -> strings/sessions.body.js  (s148)
    // Mirror of the Spanish block above: both languages travel together.


    // Light closing feedback (s116 · B2.2b-2). One optional, skippable question
    // at the end; equal-weight responses semantically aligned + secondary
    // «Not now» + minimal acknowledgement. No percentages.
    'session.feedback.question':       'Did this break help?',
    'session.feedback.yes':            'Yes',
    'session.feedback.some':           'A little',
    'session.feedback.no':             'No',
    'session.feedback.later':          'Not now',
    'session.feedback.thanks':         'Thank you',
    'session.feedback.aparta':         'Thank you. I won’t suggest it in your breaks for a week.',
    'session.feedback.deshacer':       'Undo',
    'session.feedback.porque':         'Why?',
    'session.feedback.aqui':           'Couldn’t do it here',
    'session.feedback.dificil':        'Too hard',
    'session.feedback.molesto':        'Uncomfortable',
    'session.feedback.aparta.si':      'Thank you. Unless you tell me why, I won’t suggest it for a week.',
    'session.feedback.noAparta':       'Thank you. I’ll keep suggesting it: it may fit another day.',
    'session.feedback.molesto.aparta': 'Thank you. I won’t suggest it for a week.',
    'session.feedback.dolor':          'If you feel pain, stop and read',

    // Hydrate
    'hydrate.tag':                     'Hydration',
    'hydrate.title':                   'Hydrate',
    'hydrate.subtitle':                "A sip now, a gift to your 5 o'clock self.",
    'hydrate.glasses.today':           'Glasses today',
    'hydrate.less':                    'One less glass',
    'hydrate.more':                    'One more glass',
    'hydrate.vaso.lleno':              'Glass {n} of {total}, full',
    'hydrate.vaso.vacio':              'Glass {n} of {total}, empty',
    'hydrate.tip.label':               'Tip:',
    'hydrate.tip':                     'Fill a 500 ml bottle in the morning and another after lunch. Two bottles = 4 glasses. Done.',

    // BreatheLibrary safety modal
    'breathe.safety.before':           'Before you start',
    'breathe.safety.check':            'I have read this and accept responsibility',
    'breathe.safety.cancel':           'Cancel',
    'breathe.safety.start':            'Start session',
    'breathe.safety.required':         'Safety briefing required',
    'breathe.safety.body.intro.pre':   'This technique involves ',
    'breathe.safety.body.intro.bold.both':  'controlled hyperventilation and breath holds',
    'breathe.safety.body.intro.bold.apnea': 'long breath holds',
    'breathe.safety.body.intro.bold.hiper': 'controlled hyperventilation',
    'breathe.safety.body.intro.post':  '. It can cause dizziness, tingling or fainting.',
    'breathe.safety.body.rule1.pre':   'Practice this technique ',
    'breathe.safety.body.rule1.bold':  'sitting or lying down',
    'breathe.safety.body.rule1.post':  ', never standing',
    'breathe.safety.body.rule2':       'Never practice it in water, while driving or at height',
    'breathe.safety.body.rule3':       'Do not practice if you have epilepsy, high blood pressure, heart disease or a hernia, or if you are pregnant',
    'breathe.safety.body.rule4':       'Stop if you feel dizzy or uncomfortable',

    // Routine builder (F7 · s93)
    'custom.section.title':            'Your routines',
    'custom.section.aside':            'In Move and Stretch',
    'custom.locked.copy':              'Combine exercises from the catalog and save your own routines. Part of PACE Complete.',
    'custom.empty.copy':               'Combine exercises from the catalog and save your own routine.',
    'custom.create':                   'Create routine',
    'custom.limit':                    'You have reached {n} routines.',
    'custom.tag':                      'YOURS',
    'custom.code':                     'Your routine',
    'custom.steps.one':                '1 exercise',
    'custom.steps.many':               '{n} exercises',
    'custom.card.edit':                'Edit',
    'custom.builder.tag':              'Builder',
    'custom.builder.title.new':        'New routine',
    'custom.builder.title.edit':       'Edit routine',
    'custom.builder.subtitle':         'Pick exercises and adjust their duration.',
    'custom.builder.name.label':       'Name',
    'custom.builder.name.placeholder': 'My routine',
    'custom.builder.steps.label':      'Exercises',
    'custom.builder.empty':            'No exercises yet. Add the first one.',
    'custom.builder.add':              'Add exercise',
    'custom.builder.approx':           '≈ {min} min',
    'custom.builder.save':             'Save',
    'custom.builder.cancel':           'Cancel',
    'custom.builder.delete':           'Delete routine',
    'custom.builder.delete.confirm':   'Tap again to delete',
    'custom.picker.title':             'Pick an exercise',
    'custom.picker.back':              '← Back',
    'custom.step.up':                  'Move up',
    'custom.step.down':                'Move down',
    'custom.step.remove':              'Remove',
    'custom.step.perSide':             '{s} s per side',
    'custom.builder.needWork':         'Add at least one exercise: rests alone aren’t a routine.',
    // The draft that waits (Ez, «U1 B», 29 Oct)
    'custom.draft.seguir':             'Continue your draft',
    'custom.draft.sigues':             'Back to your draft {cuando}.',
    'custom.draft.sigues.edit':        'Back to your changes to “{name}”.',
    'custom.draft.cero':               'Start over',
    'custom.draft.deshacer':           'Undo the changes',
    'custom.draft.cuando.hoy':         'from today, {h}',
    'custom.draft.cuando.ayer':        'from yesterday, {h}',
    'custom.draft.cuando.dia':         'from {d}',
    // What stops a save, above Save (Ez, «C6 A», 29 Oct)
    'custom.save.tope':                'You already have {n} routines, the maximum. Delete one to save this one; your draft stays here.',
    'custom.save.borrada':             'This routine was deleted in another tab.',
    'custom.save.comoNueva':           'Save as new routine',
});
