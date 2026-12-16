# Portafolio Académico Profesional

Portafolio de Daniel León (Ingeniería en Sistemas, UEES). Sitio estático: `index.html` (diseño y lógica) + `data.js` (todo el contenido). Publicado con GitHub Pages en `rDakurai.github.io`.

**Casi siempre solo se edita `data.js`.** No hay que tocar `index.html`.

## Agregar un ejercicio

En `data.js`, dentro de la materia que corresponda, en `actividades`:

```js
{
  titulo: "Nombre del ejercicio",
  tipo: "Taller",              // Actividad | Ejercicio | Proyecto | Proyecto grupal | Práctica | Taller
  parcial: "Parcial 2",
  fecha: "2026-12-20",         // AAAA-MM-DD, sirve para ordenar
  destacada: true,             // opcional: aparece en la sección Destacadas
  tecnologias: ["Java", "Docker"],   // son las etiquetas y el filtro
  repo: "https://github.com/rDakurai/mi-repo",
  descripcion: "Una o dos frases: qué hace y qué parte hiciste.",
  aprendizajes: "Opcional. Qué aprendí.",
  imagen: "img/captura.png"   // opcional: guarda la imagen en la carpeta img/
}
```

Las cifras de Estado (materias activas, ejercicios subidos), los contadores del menú y la lista de tecnologías se calculan solos.

## Otras cosas

- **Nueva materia:** agrega un objeto `{ nombre, corto, actividades: [] }` en `materias`. `corto` es el nombre que sale en el menú.
- **Quitar de Destacadas:** borra `destacada: true`. Se recomienda dejar entre 3 y 5.
- **Foto de perfil:** se toma de GitHub (`github.com/<usuario>.png`), así que se actualiza sola cuando la cambies.
- **Arranque animado:** se muestra una vez por sesión. Para verlo otra vez, abre el sitio en una ventana nueva o borra `boot` de sessionStorage.
- **Probar en tu PC:** el sitio carga `data.js`, así que no funciona abriendo el archivo con doble clic en algunos navegadores. Desde la carpeta: `python -m http.server 8000` y abre `http://localhost:8000`.

## Publicar los cambios

```powershell
git add -A
git commit -m "Agrega <ejercicio>"
git push
```

GitHub Pages actualiza el sitio en uno o dos minutos.
