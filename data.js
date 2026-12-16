// Único archivo a editar. Agrega ejercicios dentro de "actividades" de cada materia.
// Materia activa = tiene al menos un ejercicio. Ejercicio subido = tiene "repo".
const PORTAFOLIO = {
  universidad: "UEES",
  carrera: "Ingeniería en Sistemas",
  autor: "Daniel León",
  github: "https://github.com/rDakurai",
  materias: [
    {
      nombre: "Desarrollo de Aplicaciones Web", corto: "Desarrollo Web",
      actividades: [
        { titulo: "Dashboard App (Angular)", tipo: "Proyecto", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript"], repo: "https://github.com/rDakurai/dashboard-app", descripcion: "Aplicación Angular con una lista de contactos hecha con componentes separados (lista y fila) y un servicio de datos, con renderizado en servidor.", aprendizajes: "", imagen: "" },
        { titulo: "Dashboard App (React)", tipo: "Proyecto", parcial: "Parcial 1", tecnologias: ["React", "JavaScript"], repo: "https://github.com/rDakurai/dashboard-app-react", descripcion: "Versión en React y TypeScript con Vite: navegación con rutas entre inicio, lista de contactos y detalle de cada contacto, y página 404.", aprendizajes: "", imagen: "" },
        { titulo: "Práctica con Angular", tipo: "Práctica", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript", "Bootstrap"], repo: "https://github.com/rDakurai/PracticaConAngular", descripcion: "Práctica de Angular con enrutamiento y servicios: sitio de una empresa con inicio, menú y catálogo de servicios mostrados en tarjetas, con estilos de Bootstrap.", aprendizajes: "", imagen: "" },
        { titulo: "Taller 1: Restaurante web", tipo: "Taller", parcial: "Parcial 1", tecnologias: ["HTML", "CSS", "JavaScript"], repo: "", descripcion: "Sitio web del restaurante GFC hecho con HTML, CSS y JavaScript puro, con los datos del menú cargados desde un archivo JS.", aprendizajes: "", imagen: "" },
        { titulo: "SPARE: Reservas y espacios (frontend)", tipo: "Proyecto grupal", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript", "Tailwind CSS"], repo: "https://github.com/uees-ucom351-po2-2026/spare-frontend", descripcion: "Frontend del sistema de planificación académica y reservas de espacios (SPARE), trabajo en grupo con Angular y Tailwind CSS. Me tocó el módulo de Horarios.", aprendizajes: "", imagen: "" },
        { titulo: "Album Express", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["Node.js", "Express"], repo: "https://github.com/rDakurai/album-express", descripcion: "API REST con Node.js y Express para gestionar fotos de un álbum: listar, consultar por id y eliminar, más una ruta de prueba de errores.", aprendizajes: "", imagen: "" },
        { titulo: "Taller 3: Album API + Album Web", tipo: "Taller", parcial: "Parcial 2", tecnologias: ["NestJS", "TypeORM", "PostgreSQL", "Angular", "TypeScript"], repo: "https://github.com/rDakurai/Taller-3-Album", descripcion: "Álbum de fotos completo: API en NestJS con TypeORM y PostgreSQL (usuarios, álbumes, fotos y etiquetas, con autenticación) y su cliente web en Angular.", aprendizajes: "", imagen: "" },
        { titulo: "SPARE API Horarios", tipo: "Proyecto grupal", parcial: "Parcial 2", tecnologias: ["NestJS", "TypeORM", "PostgreSQL", "Swagger", "Docker", "TypeScript"], repo: "https://github.com/uees-ucom351-po2-2026/spare-api-horarios", descripcion: "API del módulo de Horarios de SPARE en NestJS y TypeORM sobre PostgreSQL, con documentación Swagger y Docker. Me encargué del frente de datos: migraciones, seed y vistas.", aprendizajes: "", imagen: "" }
      ]
    },
    { nombre: "Lenguajes de Programación", corto: "Lenguajes", actividades: [] },
    { nombre: "Sistemas Distribuidos", corto: "Sist. Distribuidos", actividades: [] },
    { nombre: "Análisis de Algoritmos", corto: "Algoritmos", actividades: [] },
    { nombre: "Estructura de Datos", corto: "Estructura de Datos", actividades: [] },
    { nombre: "Procesamiento Masivo de Datos", corto: "Masivo de Datos", actividades: [] }
  ]
};
