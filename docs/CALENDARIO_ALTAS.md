# Dar de alta PACE en Google y en Microsoft

Para que la web de PACE pueda escribir en Google Calendar y en Outlook, cada uno tiene que conocer a PACE. Son dos altas, y de cada una sale un **identificador** (una cadena larga de letras y números) que hay que pegar en `CALENDARIO_IDS`, en `app/ritmo/ritmo.calendario.web.js`. No es secreto: va dentro de cualquier app de navegador. Mientras falte, ese botón no sale en la hoja.

La app de Android no necesita nada de esto: usa el calendario del móvil.

PACE vive en `pacegrass.app` y sigue abierta en `paceweb.pages.dev`, donde la tienen guardada los beta testers. Cada dirección guarda sus propios datos, así que se dan de alta las dos:

- Orígenes: `https://pacegrass.app` y `https://paceweb.pages.dev`
- Direcciones de vuelta: `https://pacegrass.app/calendario.html` y `https://paceweb.pages.dev/calendario.html`

En el alta de Google del 27 dic. la segunda es la de la vista previa (abajo).

Si un formulario no acepta la de `pages.dev`, pon solo la de `pacegrass.app` y díselo a Claude: en la dirección vieja habría que esconder ese botón.

## Google (unos 15 minutos)

Los pasos que se le dieron a Ez el 27 dic. 2026, comprobados con la ayuda de Google. Los nombres de los menús pueden variar un poco.

1. [Crea un proyecto](https://console.cloud.google.com/projectcreate) llamado `PACE` y comprueba arriba que queda seleccionado.
2. Abre [Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) y pulsa **Habilitar**.
3. Entra en [Marca](https://console.developers.google.com/auth/branding) y pulsa **Comenzar**. Nombre `PACE`, público **Externo** y tu correo. Ese correo lo verá quien conecte su calendario: usa el de PACE.
4. En esa misma página pon `https://pacegrass.app` como página principal y `https://pacegrass.app/privacy` como privacidad. Guarda.
5. En [Público](https://console.developers.google.com/auth/audience), añade tu correo en **Usuarios de prueba**. No pulses «Publicar» todavía.
6. En [Acceso a datos](https://console.developers.google.com/auth/scopes), añade el permiso `calendar.events.owned` y guarda.
7. En [Clientes](https://console.developers.google.com/auth/clients), crea uno de tipo **Aplicación web** con estas direcciones:
   - Orígenes de JavaScript: `https://pacegrass.app` y `https://claude-calendario-google.paceweb.pages.dev`
   - Redireccionamiento: `https://pacegrass.app/calendario.html` y `https://claude-calendario-google.paceweb.pages.dev/calendario.html`

Al terminar, pasa a Claude solo el **ID de cliente**, que acaba en `.apps.googleusercontent.com`. El «secreto de cliente» no se manda: PACE no lo usa.

La segunda dirección es la vista previa de la rama `claude/calendario-google`, para probarlo con una cuenta de verdad antes de tocar la web. Se quita del
alta antes de pedir la revisión. Con este alta, `paceweb.pages.dev` no queda registrada: allí el botón fallaría, así que hay que esconderlo o añadir también esa
dirección. Los cambios pueden tardar de cinco minutos a unas horas.

**Para abrirlo a todo el mundo**, Google tiene que revisar la app. Sin revisar, avisa con una pantalla y admite [100 personas en total](https://support.google.com/cloud/answer/7454865),
sin vuelta atrás. La [revisión](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification) tarda hasta 10 días y pide el dominio
confirmado en Search Console, explicar el permiso y un vídeo que lo enseñe.

## Microsoft (unos 15 minutos)

Microsoft ya no deja registrar apps con una cuenta personal suelta: hace falta un «directorio», que se crea gratis al darse de alta en Azure.

1. Entra en <https://azure.microsoft.com/es-es/free/> y pulsa **Empezar gratis** con tu cuenta de Microsoft (la de Outlook o Hotmail sirve). Te pedirá un teléfono y una tarjeta para comprobar que eres tú; registrar una app no cuesta nada. Si ya tienes Azure, salta este paso.
2. Entra en <https://entra.microsoft.com/>. En el menú, ve a **Aplicaciones → Registros de aplicaciones** y pulsa **Nuevo registro**:
   - Nombre: `PACE`.
   - Tipos de cuenta: **Cuentas en cualquier directorio organizativo y cuentas personales de Microsoft**.
   - URI de redirección: elige la plataforma **Aplicación de página única (SPA)** y escribe `https://pacegrass.app/calendario.html`.
   - Pulsa **Registrar**.
3. En la página que se abre, copia el **Id. de aplicación (cliente)**.
4. Ve a **Autenticación**; en la plataforma de página única pulsa **Agregar URI**, escribe `https://paceweb.pages.dev/calendario.html` y guarda.
5. Ve a **Permisos de API → Agregar un permiso → Microsoft Graph → Permisos delegados**, busca `Calendars.ReadWrite`, márcalo; busca también `offline_access` (está en el grupo **OpenId**), márcalo, y pulsa **Agregar permisos**. El segundo es el que deja a PACE poner el calendario al día solo durante un día sin volver a preguntar («Mantenerlo al día solo»).
6. Pásale a Claude el identificador del paso 3.

Con una cuenta personal (Outlook.com, Hotmail) funciona en cuanto está dado de alta. En una cuenta de trabajo, Microsoft [no deja de entrada](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies) que cada persona dé el permiso de calendario, y lo tiene que aprobar el administrador (comprobado el 27 dic. 2026; por eso Google va primero): entonces la persona verá un aviso y tendrá que usar «Otro calendario».
