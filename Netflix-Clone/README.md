# Netflix Clone - Proyecto de Desarrollo Web

## 📚 Descripción del Proyecto

Este es un clon de Netflix creado específicamente para propósitos educativos en una clase de desarrollo web. El proyecto demuestra las mejores prácticas de desarrollo web moderno, incluyendo HTML semántico, CSS avanzado con flexbox y grid, y JavaScript interactivo.

## ✨ Características Implementadas

### Estructura HTML
- **Barra de navegación**: Logo de Netflix, enlaces de navegación, búsqueda, notificaciones y perfil de usuario
- **Sección Hero**: Banner principal con información de contenido destacado
- **Filas de contenido**: Carruseles horizontales con tarjetas de películas/series
- **Footer**: Enlaces, redes sociales y información legal

### Estilos CSS
- **Diseño responsivo**: Adaptable a pantallas grandes, medianas y móviles
- **Variables CSS**: Uso de variables para colores y valores reutilizables
- **Flexbox y Grid**: Layout moderno y flexible
- **Animaciones y transiciones**: Efectos suaves de hover y scroll
- **Dark mode**: Tema oscuro similar al de Netflix

### Funcionalidades JavaScript
- **Scroll effect**: La barra de navegación cambia de color al hacer scroll
- **Búsqueda**: Campo de búsqueda funcional (demo)
- **Tarjetas interactivas**: Efectos hover con información adicional
- **Botones de like y agregar**: Funcionalidad interactiva
- **Scroll horizontal**: Controles de navegación para carruseles
- **Menú desplegable**: Dropdown del perfil de usuario
- **Navegación táctil**: Soporte para dispositivos móviles
- **Navegación por teclado**: Accesibilidad mejorada
- **Lazy loading**: Carga eficiente de imágenes
- **Animaciones al scroll**: Efectos de entrada al visualizar contenido

## 📁 Estructura de Archivos

```
Netflix-Clone/
├── index.html      # Estructura principal de la página
├── styles.css      # Todos los estilos del proyecto
├── scripts.js      # Funcionalidad JavaScript
├── assets/
│   └── images/     # Imágenes de películas y perfil
└── README.md       # Documentación del proyecto
```

## 🚀 Cómo Usar

1. **Abrir el proyecto**:
   - Abre la carpeta `Netflix-Clone` en tu editor de código preferido (VS Code, Sublime Text, etc.)
   - O simplemente haz doble clic en `index.html` para abrirlo en tu navegador

2. **Desarrollo local**:
   ```bash
   # Si tienes Python instalado
   cd Netflix-Clone
   python -m http.server 8000
   # Luego visita http://localhost:8000
   ```

3. **Con servidor de desarrollo**:
   ```bash
   # Si tienes Node.js instalado
   npx serve Netflix-Clone
   ```

## 📚 Conceptos de Desarrollo Web Cubiertos

### HTML
- Semántica correcta (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`)
- Accesibilidad (atributos `alt`, estructura de headings)
- SVG inline para iconos

### CSS
- Selectores avanzados
- Variables CSS personalizadas
- Media queries para responsive design
- Flexbox para layouts flexibles
- Animaciones y transiciones
- Pseudo-clases y pseudo-elementos
- Especificidad y herencia

### JavaScript
- DOM manipulation
- Event listeners
- Intersection Observer API
- Touch events
- Keyboard events
- ES6+ syntax (const, let, arrow functions, template literals)

## 🎨 Personalización

### Colores
Edita las variables CSS en [`styles.css`](Netflix-Clone/styles.css):

```css
:root {
    --primary-color: #e50914;    // Color rojo de Netflix
    --background-color: #141414; // Color de fondo oscuro
    --text-color: #ffffff;       // Color del texto
}
```

### Contenido
Edita [`index.html`](Netflix-Clone/index.html) para:
- Cambiar los títulos de las películas
- Modificar las descripciones
- Agregar o quitar filas de contenido
- Cambiar las imágenes (reemplaza en `assets/images/`)

## 📱 Responsive Design

El proyecto está optimizado para:
- **Desktop**: > 1200px
- **Tablet**: 768px - 1200px
- **Mobile**: < 768px

## 🔧 Funcionalidades Técnicas

### Scrolling Effect
La barra de navegación se vuelve opaca cuando haces scroll más de 50px.

### Card Hover
Las tarjetas de películas se expanden al pasar el mouse, mostrando información adicional.

### Horizontal Scroll
Usa los botones de flecha o el scroll horizontal para navegar entre contenido.

### Touch Support
En dispositivos táctiles, puedes deslizar para navegar entre tarjetas.

## 📖 Notas de Aprendizaje

Este proyecto demuestra:
1. **Cómo estructurar una página web compleja**
2. **CSS moderno con variables y flexbox**
3. **JavaScript para interactividad**
4. **Diseño responsivo**
5. **Accesibilidad web**
6. **Optimización de rendimiento (lazy loading)**

## ⚠️ Disclaimer

Este proyecto es únicamente para fines educativos. Netflix y todos los nombres de series/películas mencionadas son propiedad de sus respectivos creadores y distribuidores.

## 📝 Licencia

Este proyecto está creado para uso educativo y no tiene licencia comercial.

---

**Creado para la clase de Desarrollo Web** 🎓
