# PACE Desktop · Cola de trabajo D1

Base de producto: v0.220.0; relevo en `../traspaso/desktop-28nov.md`. Fecha de apertura: 28 nov. 2026. D0 documental completo; D1 abierto. El objetivo es empaquetar PACE original localmente para Windows/macOS, no replicar su interfaz. La elección de framework no está hecha.

## Tareas
| ID | Responsable | Estado | Alcance y entrega | Dependencias |
| --- | --- | --- | --- | --- |
| D1-01 | Codex (Windows) | Listo para auditoría | Inventario de entorno y build: rama/HEAD/estado Git, Node >=24, gestor de paquetes, Rust/Cargo, WebView2, MSVC/SDK, herramientas disponibles; revisar scripts y requisitos, sin instalar ni cambiar configuración. Registrar versiones, faltantes y comandos propuestos. | Ninguna |
| D1-02 | ChatGPT | Listo para auditoría | Revisar build real, rutas de recursos, CSP, service worker, navegación, estado y puentes; proponer una arquitectura mínima común y riesgos Electron/Tauri. Entrega: propuesta concreta con opciones y recomendación, sin editar código. | Ninguna |
| D1-03 | Codex (Windows) | Pendiente de aprobación | Ejecutar baseline local de PACE y verificar build, recursos, offline y regresiones usando worktree/perfil de prueba. Conservar archivos generados fuera de la rama de coordinación; no tocar la copia principal. | D1-01/02, permiso para ejecutar/instalar lo necesario |
| D1-04 | Codex | Pendiente de aprobación | Spike Electron: wrapper local del build exacto, sin cambios en app/, sin Node en renderer, sandbox/context isolation, navegación limitada. Probar y medir en Windows; cambios de código en rama de tarea. | D1-03, aprobación del plan |
| D1-05 | Codex o Claude Code (a asignar) | Pendiente de aprobación | Spike Tauri 2: mismo build, WebView nativo, capacidades mínimas, sin comandos innecesarios. Probar y medir en Windows; rama distinta de D1-04. | D1-03, aprobación del plan |
| D1-06 | Codex/Claude Code con Mac disponible | Bloqueado por entorno | Repetir pruebas con macOS real, registrar arquitectura Intel/Apple Silicon si procede. CI de macOS complementa, no sustituye prueba visual y nativa. | D1-04/05, acceso a Mac |
| D1-07 | ChatGPT + Ez | Pendiente | Comparativa con evidencias, decisión del framework y plan D2. Ez aprueba antes de integrar el elegido. | D1-04/05/06 |

D1-01 y D1-02 pueden avanzar en paralelo. La primera autorización de Ez cubre la coordinación documental y el diagnóstico, no la implementación. El siguiente paso de Codex es D1-01; si necesita instalación, ejecución de build que modifique archivos, o permisos adicionales, presenta un plan a Ez. No arrancar D1-03 a D1-06 hasta aprobar alcance. Para las pruebas aprobadas, actualizar resultados por ID y no duplicar tareas. Si cambia la asignación, acordarla primero.

## Criterios de aceptación comunes para los spikes (propuestos)
- Usar exactamente la misma revisión de PACE y compilación local de producción derivada de `npm run build` y `npm run web:dist`/empaquetado existente; revisar `scripts/android-www.js` para excluir landing solo si procede. Registrar hash y versiones. Nada de cargar pacegrass.app como núcleo de producción.
- Arranque con red desactivada y perfil de prueba vacío, recursos locales (tipografía, glifos, audio), Home y modo claro/oscuro sin regresiones, ES/EN. Capturas a 1280 y 1536 CSS px si caben y 125 % de escala Windows; comparar misma resolución/escala con baseline. Probar tamaño mínimo y zoom sin cambiar la Home.
- Foco: iniciar/pausar/reanudar, fin y recuperación tras cierre/reinicio; Respira/Mueve/Estira e Hidrátate, seguridad y registro, logros/estadísticas, copia/exportación/importación con datos sintéticos. Un solo timer; ningún cambio involuntario de esquema. Comprobar localStorage e IndexedDB tras reiniciar. Registrar límites de calendario, notificaciones y mini; no implementarlos todavía.
- Seguridad: inspección de permisos y navegación, recursos locales, CSP, ausencia de puentes a contenido remoto y peticiones externas no esperadas. Documentar excepciones legítimas. Probar aislamiento del perfil frente a navegador y otros prototipos.
- Medición comparable, equipo y versiones idénticos, mismos escenarios, sin DevTools: mínimo tres arranques en frío de proceso (registrar mediana), tres en caliente si procede, RSS/working set de árbol completo de procesos y CPU en reposo (5 min) y foco activo; tamaño de instalador/paquete y espacio instalado cuando estén disponibles. Documentar método, unidades, procesos compartidos y limitaciones; no comparar memoria de un proceso con el árbol completo del otro.
- Seguir verify/build/e2e del repo y registrar resultado exacto; para cambios visibles, comparar 360/1280 como exige CLAUDE.md. No dar por completado un SO no probado. Sin objetivo numérico de RAM/tamaño aprobado: decidir con datos.
- Mantener D2 (bandeja, ciclo de vida), D3 (acompañamiento), D4 (mini/idle/atajos), D5 (distribución) fuera del alcance de D1. No tocar web/móvil ni monetización.
