# PACE Desktop · Decisiones de producto P01

Fecha de aprobación de Ez: 30 nov. 2026. Alcance: dirección de producto, no autorización de implementación ni cambio de precios. Rama feat/desktop. Complementa docs/traspaso/desktop-28nov.md; no sustituye las decisiones de main ni TASKS/RESULTS. 

## Seis decisiones aprobadas
1. PACE es principalmente un compañero de bienestar durante el trabajo, no una herramienta de productividad ni una aplicación integral de salud.
2. Inicio discreto con el ordenador, solo si el usuario lo autoriza.
3. Pausas adaptadas al horario, actividad y reuniones. No interpretar ausencia de entrada como descanso ni vigilar contenido de trabajo. Reglas exactas R1–R6 y política de avisos pendientes.
4. Micropausas tanto en pequeña ventana guiada como en la aplicación completa, a elección del usuario. Mantener rutinas y requisitos de seguridad existentes; detalle de interacción pendiente.
5. Sencillo por defecto, avanzado si se desea. Ajustes progresivos, sin obligar a configurar todo al principio.
6. Explorar compra única como protagonista y suscripción alternativa. No se aprueban nuevos precios, cambios de derechos adquiridos, reglas de gratuidad ni política de tiendas. Siguen vigentes las decisiones comerciales actuales mientras no se aprueben otras.

## Límites
Desktop para Windows/macOS, con el núcleo compartido. Preservar web y móvil. Mantener diseño real, paletas y tipografías del usuario según DESIGN_SYSTEM.md, glifos originales, estado, Pomodoro y rutinas. Sin seguimiento invasivo, presión, puntuaciones de productividad ni pérdida de acceso ya adquirido. No prometer resultados médicos.
El acompañamiento autónomo y las ventanas nativas siguen pendientes de implementación y validación. Electron/Tauri no decidido. Prototipos no son especificaciones aprobadas.

## Orden de diseño (propuesta)
P01 identidad y filosofía (seis decisiones aprobadas); P02 bandeja y panel rápido; P03 motor de acompañamiento; P04 micropausas/avisos; P05 miniventana Foco; P06 bienvenida; P07 experiencia comercial; P08 especificaciones de implementación y pruebas.
En cada fase presentar opciones concretas y criterios de aceptación a Ez. Tras aprobar, registrar la decisión; Codex/Claude implementarán en ramas de tarea conforme a AGENTS.md. No modificar main, ni commits/pushes con coautoría. Los resultados locales de Codex no se sobrescriben.

## P02 · Decisiones aprobadas (Ez, 30 nov. 2026)
- B: panel rápido con aro de Foco, accesos a actividades y estado del acompañamiento.
- C: avisos mediante ventana propia con alternativa de notificación nativa, respetando no molestar y sin robar foco.
- B: si se ignora un aviso, desaparece sin penalización ni reiteración inmediata; cadencia exacta y expiración pendientes de P03.
- Requisito visual de Ez: toda maqueta futura usa recursos reales de PACE (tokens, tipografías, vaca, glifos, paletas). No iconos genéricos ni sustitutos inventados. Reutilizar componentes existentes cuando técnicamente sea viable; distinguir una maqueta de un componente ejecutado. Para el panel real reutilizar TimerDial, CowLogo y Primitives, y resolver ExerciseGlyph con el mapa vigente. Probar todas las paletas/tipografías admitidas, escalado y accesibilidad.
- Primera maqueta revisable: [panel y avisos](../proposals/desktop-panel-30nov.html). Usa el CSS original, logo, máscaras y captura publicada existentes. Reloj e interacciones simulados; no es una integración real de React/estado, no genera notificaciones del SO. Servir desde raíz del repo con un servidor local. Aún no se aprueba el aspecto final ni medidas.
- No se cambia el motor ni el modelo comercial. Próximo diseño: P03, motor y reglas de precedencia, reconciliar R1–R6 antes de aprobar implementación.

## Sugerencia técnica de Ez: reducir almacenamiento de Actions
Propuesta separada [CI y almacenamiento](CI-STORAGE.md). No editar workflows ni borrar artefactos sin aprobación específica. Proteger pruebas completas de regresión, firma, releases y trazabilidad. No es requisito para D1.

## P03 · Aprobado como propuesta de partida (Ez, 9 dic. 2026)
Valores de beta configurables: intervalo 50 min de actividad elegible, posposición 10 min, aviso 30 s, inactividad 5 min, adaptación tras retorno 5 min, micropausas orientativamente 1–3 min, máximo un aviso y cero acumulación al regresar. Respetar consentimiento, jornada, comida, reuniones conocidas, bloqueo/suspensión, DND, Foco y pausas en curso. Ignorar o saltar no registra una actividad ni penaliza; inicia otro intervalo. Posponer reevaluará contexto. No deducir descanso ni emociones por inactividad. Sin datos de contenido de trabajo.
Esta aprobación es de diseño, no de código. Ver [contrato P03/P04](ACCOMPANIMENT.md); reconciliación de R1–R6 de la propuesta del 25 nov. pendiente (artefacto externo no recuperable). No comenzar implementación de acompañamiento hasta resolver ese bloqueo. Los R1–R6 de auditoría del 28 oct. son otros.
## P04 · Propuesta visual y funcional para revisión (9 dic.)
[Maqueta P04](../proposals/desktop-micropausas-09dic.html): usa tokens, fuentes, vaca y máscaras del repo. Vista previa de estados, no runner real. Diseñar sin duplicar motor ni alterar rutinas. Seleccionar catálogo vivo; solo actividades accesibles, adecuadas al contexto y seguras. Prohibido recortar sesiones y acreditar la rutina completa. 
## Sincronización 9 dic.
main observado 50f5a2d (v0.222.0, 10 commits desde divergencia con feat/desktop en 83f1074). Base Desktop aún v0.220.0; solo documentación en rama remota. No se hallaron ramas remotas Codex/Electron/Tauri con búsqueda de desktop/codex. D1-03 evidencia comunicada por Ez/Codex 29 nov.; posteriores cambios locales desconocidos. No hacer merge/rebase de worktree activo sin informe de Codex y aprobación. Preservar el pulido reciente, actualizar la base comparativa de los spikes juntos tras validar; no mezclar mediciones de builds diferentes. El relevo main 9 dic. registra Android/iOS abiertos y cobrar web cuando esté lista; no modificar precios ni derechos de Desktop.
