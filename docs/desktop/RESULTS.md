# PACE Desktop · Resultados y evidencias

Fecha de apertura: 28 nov. 2026. Registro compacto de hallazgos y pruebas por tarea, no diario. Para cada entrega distinguir observado, inferido, pendiente y bloqueado. No inventar mediciones.

## Baseline
- `main`: c17eaf9b95e129c6b711cc431036f90794d03ebf (v0.220.0).
- Relevo inicial en `feat/desktop`: 4872876a8cc67baf7e91b7f6c7477cbfc2fd118b. Solo documentación, sin modificaciones de código.
- Prototipos 01/02 fuera de Git: comportamiento simulado de sugerencia autónoma, posposición y reunión confirmado por Ez. Convivencia con foco real pendiente de repetir. No prueban Electron/Tauri nativos. Ver relevo.
- Node requerido por package.json: >=24. React 18.3.1, build standalone. Scripts existentes: build, verify, test:e2e, web:dist, android:www. Esto es lectura del repositorio, no comprobación de herramientas locales.

## Estado de entregas
| ID | Resultado | Evidencia |
| --- | --- | --- |
| D1-01 | Pendiente de auditoría local Windows | Ninguna aún |
| D1-02 | Pendiente de revisión técnica | Ninguna aún |
| D1-03 | Pendiente de autorización | Sin ejecución |
| D1-04 | Pendiente de autorización | Sin build Electron local |
| D1-05 | Pendiente de autorización | Sin build Tauri local |
| D1-06 | Sin Mac confirmado | Sin pruebas macOS |
| D1-07 | Sin decisión | No hay comparación medida |

## Matriz comparativa (sin resultados todavía)
| Medida / prueba | Baseline web local | Electron Windows | Tauri Windows | Electron macOS | Tauri macOS |
| --- | --- | --- | --- | --- | --- |
| Revisión y versión | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Arranque frío (mediana ms) | — | — | — | — | — |
| Arranque caliente (mediana ms) | — | — | — | — | — |
| RAM árbol completo (MiB) | — | — | — | — | — |
| CPU reposo / foco (%, método) | — | — | — | — | — |
| Paquete / instalado (MiB) | N/A | — | — | — | — |
| Offline / recursos | — | — | — | — | — |
| Foco / rutinas / seguridad | — | — | — | — | — |
| Persistencia y copia | — | — | — | — | — |
| Fidelidad UI / DPI | — | — | — | — | — |
| Verify / build / e2e | — | — | — | — | — |

## Formato de entrega por tarea
Añadir sección breve con: ID, responsable, fecha, rama y commit base, SO/arquitectura y versiones, autorización aplicable, comandos exactos y resultados (incluidos fallos), evidencia o enlace a artefacto autorizado, limitaciones, archivos tocados, siguiente decisión de Ez. No incluir nombres personales de rutas locales, secretos, identificadores de dispositivos ni datos reales. Si no se ejecutó una prueba, decirlo. Las mediciones pueden ir en tabla. Mantener una única fuente de verdad y actualizar la fila correspondiente sin borrar evidencia de otro responsable.

## Decisiones
Pendiente: elección Electron/Tauri y aprobación de cada spike; R1–R6 de acompañamiento se reconciliarán antes de D3. No se ha ejecutado CI ni suite local para la creación de esta documentación. No hay cambios de código ni publicación.
