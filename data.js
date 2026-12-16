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
        { titulo: "Dashboard App (Angular)", tipo: "Proyecto", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript"], repo: "https://github.com/rDakurai/dashboard-app", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "Dashboard App (React)", tipo: "Proyecto", parcial: "Parcial 1", tecnologias: ["React", "JavaScript"], repo: "https://github.com/rDakurai/dashboard-app-react", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "Práctica con Angular", tipo: "Práctica", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript", "Bootstrap"], repo: "https://github.com/rDakurai/PracticaConAngular", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "Taller 1: Restaurante web", tipo: "Taller", parcial: "Parcial 1", tecnologias: ["HTML", "CSS", "JavaScript"], repo: "", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "SPARE: Reservas y espacios (frontend)", tipo: "Proyecto grupal", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript", "Tailwind CSS"], repo: "https://github.com/uees-ucom351-po2-2026/spare-frontend", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "Album Express", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["Node.js", "Express"], repo: "https://github.com/rDakurai/album-express", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "Taller 3: Album API + Album Web", tipo: "Taller", parcial: "Parcial 2", tecnologias: ["NestJS", "TypeORM", "PostgreSQL", "Angular", "TypeScript"], repo: "https://github.com/rDakurai/Taller-3-Album", descripcion: "", aprendizajes: "", imagen: "" },
        { titulo: "SPARE API Horarios", tipo: "Proyecto grupal", parcial: "Parcial 2", tecnologias: ["NestJS", "TypeORM", "PostgreSQL", "Swagger", "Docker", "TypeScript"], repo: "https://github.com/uees-ucom351-po2-2026/spare-api-horarios", descripcion: "", aprendizajes: "", imagen: "" }
      ]
    },
    { nombre: "Lenguajes de Programación", corto: "Lenguajes", actividades: [] },
    { nombre: "Sistemas Distribuidos", corto: "Sist. Distribuidos", actividades: [] },
    { nombre: "Análisis de Algoritmos", corto: "Algoritmos", actividades: [] },
    { nombre: "Estructura de Datos", corto: "Estructura de Datos", actividades: [] },
    { nombre: "Procesamiento Masivo de Datos", corto: "Masivo de Datos", actividades: [] }
  ]
};
