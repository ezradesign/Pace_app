# AGENTS.md — PACE · coordinación de desarrollo

## Antes de trabajar
Estas instrucciones aplican a Codex y a cualquier asistente que trabaje en esta rama. Con Ez, hablar en español. Leer, en este orden:
1. `CLAUDE.md` (reglas del proyecto; siguen vigentes).
2. `STATE.md` y `docs/traspaso/LEEME.md`.
3. `docs/traspaso/desktop-28nov.md`, `docs/desktop/TASKS.md` y `docs/desktop/RESULTS.md`.
4. `docs/product/DECISIONES_TECNICAS_VIGENTES.md` (filas relevantes), `docs/BUILD.md`, `docs/WORKFLOW.md` y, para cambios visuales, `DESIGN_SYSTEM.md`.

## Autorización y Git (obligatorio)
- Ez decide. Auditar y medir sí; implementar cambios solo después de presentar propuesta concreta y recibir aprobación explícita. Una tarea asignada no autoriza por sí sola una implementación, instalación de herramientas, cambio de configuración, push ni publicación.
- Todos los commits y pushes, en todas las ramas y con cualquier herramienta, sin ninguna coautoría: ni `Co-Authored-By` ni atribuciones de coautoría a ChatGPT, Claude, Codex u otros. Autor Ez, cuenta GitHub ezradesign. Comprobar identidad Git local y que corresponda a la cuenta; no inventar correo ni cambiar configuración global sin permiso. Verificar mensaje, autor y committer antes del push (si no se puede garantizar, no subir). No reescribir historia para ocultar errores: informar a Ez.
- `main` estable: no editar, hacer push ni merge directo; PR, CI verde y «júntalo» explícito de Ez antes de integrar. No crear releases, lanzar tiendas ni cambiar versiones/precios sin autorización.
- `feat/desktop` coordina e integra Desktop. Para trabajo de código aprobado, usar ramas de tarea `feat/desktop-d1-<tema>` desde el HEAD verificado de `feat/desktop`, preferiblemente en worktrees separados; PR a `feat/desktop` y revisión antes de integrar. No tocar archivos de otro agente ni usar force push. No sobrescribir cambios locales. Comprobar HEAD remoto antes de cualquier actualización. No trabajar simultáneamente en el mismo worktree.
- No registrar secretos, tokens, datos personales, claves de firma, datos de usuario ni binarios pesados. Artefactos grandes fuera de Git, con referencia si Ez lo autoriza.

## Coordinación
`TASKS.md` es la cola de trabajo y `RESULTS.md` la evidencia técnica compacta, no diarios de sesión. ChatGPT: diseño, arquitectura y revisión remota; Codex: auditoría, ejecución y pruebas locales; Claude Code: apoyo o relevo leyendo la misma cola. Ez puede reasignar. Los asistentes no se invocan entre sí automáticamente: GitHub es el medio de entrega y cada sesión debe consultar el estado actualizado.
Antes de empezar, comprobar tarea, responsable, estado, dependencia, alcance y autorización. Si hay conflicto o bloqueo, anotarlo en el resultado y comunicarlo. Al terminar, presentar hallazgos y propuesta; publicar solo los documentos y cambios autorizados, con evidencia reproducible. Quien actualice la cola debe revisar el HEAD y preservar aportaciones ajenas. No marcar «hecho» por haber escrito código: exige criterios de aceptación y evidencia. La documentación de coordinación no sustituye git log, las pruebas ni las reglas de CLAUDE.md.

## PACE Desktop
Mismo núcleo y estética que PACE web/Android/iOS, sin duplicar temporizador, estado ni rutinas. No rediseñar Home, glifos, pantallas móviles ni lógica de pago. Usar datos de prueba y perfil aislado. D1 compara Tauri 2 y Electron con compilación local del PACE real; elección pendiente, sin prometer rendimiento. Prohibido exponer acceso nativo a páginas remotas; mínimo privilegio, IPC limitado. No incorporar dependencias ni cambiar almacenamiento sin aprobación. No sincronizar datos reales en esta fase.
Antes de entregar código aprobado, seguir `CLAUDE.md`: verify, build, e2e, comprobaciones visuales y CI; no declarar verde una prueba no ejecutada. Si la plataforma no está disponible, marcar pendiente.
