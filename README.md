# Portafolio — Renato Campos

Portafolio personal con estética **Windows 98**, construido con HTML, CSS y JavaScript puro. La experiencia principal es un escritorio interactivo en `index.html`; además existen páginas independientes con la misma identidad visual.

## Vista previa

Al abrir el sitio aparece una **boot screen** estilo Win98 con barra de carga, seguida de una **pantalla de login**. Luego se revela el escritorio con iconos, ventanas y una taskbar funcional.

## Características

- **Escritorio interactivo** — ventanas arrastrables, redimensionables, minimizables, maximizables y restaurables
- **Boot + login** — secuencia de arranque y acceso simulado
- **Screensaver** — se activa tras 5 minutos de inactividad con texto rebotando en canvas
- **Menú Inicio y apagado** — navegación estilo Win98, diálogo de confirmación y pantalla de apagado/“OFFLINE”
- **Taskbar** — muestra ventanas abiertas, estado minimizado y reloj en tiempo real
- **Diálogos** — confirmaciones Win98 reutilizables (apagar, papelera vacía, etc.)
- **Sonidos** — generados con Web Audio API (inicio, abrir, cerrar, minimizar, clic, error)
- **Blog estilo 2000s** — sección “Acerca de” con pestañas, entradas y sidebar con widgets
- **SPA + páginas standalone** — contenido principal en `index.html`; `acercade.html`, `servicios.html` y `contacto.html` como páginas independientes

## Ventanas

| Ventana | Contenido |
|---|---|
| 📁 Mi Portafolio | Proyectos con mini-ventanas individuales |
| 📝 Blog | Perfil estilo blog años 2000 con pestañas y sidebar |
| ⚙️ Servicios | Próximamente |
| 📧 Contacto | Instagram, GitHub y Gmail |

## Tecnologías

- **[98.css](https://jdan.github.io/98.css/)** — estilos Windows 98
- **Mononoki Nerd Font** — fuente principal (self-hosted)
- **Web Audio API** — sonidos generados por código
- HTML5 / CSS3 / JavaScript vanilla — sin frameworks ni bundlers

## Desarrollo local

No requiere instalación. Abre `index.html` directamente en el navegador, o usa un servidor local para live reload:

```bash
npx live-server
```

## Estructura

```
├── index.html          # SPA principal (escritorio completo)
├── acercade.html       # Página blog independiente
├── contacto.html       # Página contacto independiente
├── servicios.html      # Página servicios independiente
├── css/
│   ├── common.css      # Estilos base, taskbar y ventana común
│   ├── desktop.css     # Boot/login/screensaver/dialog/shutdown/iconos/menú
│   ├── index.css       # Ventana portafolio y proyectos
│   ├── acercade.css    # Blog layout y sidebar
│   ├── contacto.css    # Grid de contacto
│   └── servicios.css   # Página servicios
├── js/
│   ├── desktop.js      # Lógica del escritorio SPA (ventanas, taskbar, diálogos, screensaver)
│   ├── common.js       # Reloj y drag básico para páginas standalone
│   ├── acercade.js     # Tabs de la página standalone
│   └── *.js            # Scripts de página (placeholders donde aplica)
├── fonts/
│   └── MononokiNerdFontMono-Regular.ttf
└── resurces/           # Imágenes de proyectos y contacto
```

## Autor

**Renato Campos** — Tecnólogo en Telecomunicaciones  
[github.com/N4t0-tech](https://github.com/N4t0-tech) · [asciiforager.itch.io](https://asciiforager.itch.io/)
