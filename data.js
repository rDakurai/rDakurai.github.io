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
        { titulo: "Taller 1: Restaurante web", tipo: "Taller", parcial: "Parcial 1", tecnologias: ["HTML", "CSS", "JavaScript"], repo: "https://github.com/rDakurai/restaurante-web", descripcion: "Sitio web del restaurante GFC hecho con HTML, CSS y JavaScript puro, con los datos del menú cargados desde un archivo JS.", aprendizajes: "", imagen: "" },
        { titulo: "SPARE: Reservas y espacios (frontend)", tipo: "Proyecto grupal", parcial: "Parcial 1", tecnologias: ["Angular", "TypeScript", "Tailwind CSS"], repo: "https://github.com/uees-ucom351-po2-2026/spare-frontend", descripcion: "Frontend del sistema de planificación académica y reservas de espacios (SPARE), trabajo en grupo con Angular y Tailwind CSS. Me tocó el módulo de Horarios.", aprendizajes: "", imagen: "" },
        { titulo: "Album Express", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["Node.js", "Express"], repo: "https://github.com/rDakurai/album-express", descripcion: "API REST con Node.js y Express para gestionar fotos de un álbum: listar, consultar por id y eliminar, más una ruta de prueba de errores.", aprendizajes: "", imagen: "" },
        { titulo: "Taller 3: Album API + Album Web", tipo: "Taller", parcial: "Parcial 2", tecnologias: ["NestJS", "TypeORM", "PostgreSQL", "Angular", "TypeScript"], repo: "https://github.com/rDakurai/Taller-3-Album", descripcion: "Álbum de fotos completo: API en NestJS con TypeORM y PostgreSQL (usuarios, álbumes, fotos y etiquetas, con autenticación) y su cliente web en Angular.", aprendizajes: "", imagen: "" },
        { titulo: "SPARE API Horarios", tipo: "Proyecto grupal", parcial: "Parcial 2", tecnologias: ["NestJS", "TypeORM", "PostgreSQL", "Swagger", "Docker", "TypeScript"], repo: "https://github.com/uees-ucom351-po2-2026/spare-api-horarios", descripcion: "API del módulo de Horarios de SPARE en NestJS y TypeORM sobre PostgreSQL, con documentación Swagger y Docker. Me encargué del frente de datos: migraciones, seed y vistas.", aprendizajes: "", imagen: "" }
      ]
    },
    { nombre: "Lenguajes de Programación", corto: "Lenguajes", actividades: [
        { titulo: "Actividad 1: C++ y Python", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["C++", "Python"], repo: "https://github.com/rDakurai/Actividad2", descripcion: "Consignas resueltas en C++ y en Python para comparar un lenguaje compilado con uno interpretado.", aprendizajes: "", imagen: "" },
        { titulo: "Ejercicios de Prolog", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["Prolog"], repo: "https://github.com/rDakurai/Prolog-Ejercicios", descripcion: "Programación lógica en Prolog: hechos, reglas y consultas.", aprendizajes: "", imagen: "" },
        { titulo: "Taller 4: Prolog", tipo: "Taller", parcial: "Parcial 1", tecnologias: ["Prolog"], repo: "https://github.com/rDakurai/Taller4", descripcion: "Taller de Prolog con reglas y consultas sobre una base de conocimiento.", aprendizajes: "", imagen: "" },
        { titulo: "Fotos y etiquetas (Laravel)", tipo: "Proyecto", parcial: "Parcial 1", tecnologias: ["PHP", "Laravel"], repo: "https://github.com/rDakurai/fotosetiquetas", descripcion: "Aplicación en Laravel para subir fotos y organizarlas con etiquetas.", aprendizajes: "", imagen: "" },
        { titulo: "Proyecto: rutas de transporte", tipo: "Proyecto", parcial: "Parcial 1", tecnologias: ["PHP"], repo: "https://github.com/rDakurai/ProyectoLenguaje", descripcion: "Proyecto de la materia sobre rutas de transporte, hecho en PHP.", aprendizajes: "", imagen: "" },
        { titulo: "App Android", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["Java", "Android Studio"], repo: "https://github.com/rDakurai/Android", descripcion: "Aplicación móvil desarrollada en Android Studio.", aprendizajes: "", imagen: "" },
        { titulo: "Proyecto Galaga", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["C#", "Unity"], repo: "https://github.com/rDakurai/ProyectoGalaga", descripcion: "Videojuego tipo Galaga hecho en Unity con C#, desarrollado con control de versiones en GitHub.", aprendizajes: "", imagen: "" }
    ] },
    { nombre: "Análisis de Algoritmos", corto: "Algoritmos", actividades: [
        { titulo: "Notación Big-O", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["Java"], repo: "https://github.com/rDakurai/analisis-de-algoritmos/tree/main/Parcial-1/Actividad 2", descripcion: "Ejercicios de complejidad algorítmica con notación Big-O.", aprendizajes: "", imagen: "" },
        { titulo: "Quicksort", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["Java"], repo: "https://github.com/rDakurai/analisis-de-algoritmos/tree/main/Parcial-1/Actividad 5", descripcion: "Implementación de Quicksort, incluida una versión para cadenas de texto.", aprendizajes: "", imagen: "" },
        { titulo: "Recorridos BFS y DFS", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["Java"], repo: "https://github.com/rDakurai/analisis-de-algoritmos/tree/main/Parcial-1/Actividad 6", descripcion: "Recorridos de grafos en anchura (BFS) y en profundidad (DFS).", aprendizajes: "", imagen: "" },
        { titulo: "Algoritmo A*", tipo: "Actividad", parcial: "Parcial 2", tecnologias: ["Java"], repo: "https://github.com/rDakurai/analisis-de-algoritmos/tree/main/Parcial-2/Actividades/1", descripcion: "Búsqueda de caminos con el algoritmo A* sobre intersecciones.", aprendizajes: "", imagen: "" },
        { titulo: "Máquinas de Turing", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["JFLAP"], repo: "https://github.com/rDakurai/analisis-de-algoritmos/tree/main/Parcial-2/Actividades/Proyecto", descripcion: "Diseño de máquinas de Turing en JFLAP, con ejercicios y el proyecto final.", aprendizajes: "", imagen: "" }
    ] },
    { nombre: "Estructura de Datos", corto: "Estructura de Datos", actividades: [
        { titulo: "Listas: ArrayList y enlazadas", tipo: "Ejercicio", parcial: "Parcial 1", tecnologias: ["Java", "Maven"], repo: "https://github.com/rDakurai/estructura-de-datos/tree/main/list", descripcion: "ArrayList, lista simplemente enlazada y lista doblemente enlazada implementadas desde cero.", aprendizajes: "", imagen: "" },
        { titulo: "Grafos con lista de adyacencia", tipo: "Ejercicio", parcial: "Parcial 2", tecnologias: ["Java", "Maven"], repo: "https://github.com/rDakurai/estructura-de-datos/tree/main/grafo", descripcion: "Grafo con vértices y aristas representado por listas de adyacencia.", aprendizajes: "", imagen: "" },
        { titulo: "Árbol binario de búsqueda", tipo: "Ejercicio", parcial: "Parcial 2", tecnologias: ["Java", "Maven"], repo: "https://github.com/rDakurai/estructura-de-datos/tree/main/arbol-sbt", descripcion: "Árbol binario de búsqueda con sus operaciones básicas.", aprendizajes: "", imagen: "" },
        { titulo: "Yellow Cabs: eficiencia", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["Java"], repo: "https://github.com/rDakurai/estructura-de-datos/tree/main/yellow-cabs", descripcion: "Análisis de eficiencia de estructuras de datos con un conjunto de carreras de taxis.", aprendizajes: "", imagen: "" }
    ] },
    { nombre: "Sistemas Distribuidos", corto: "Sist. Distribuidos", actividades: [
        { titulo: "Actividad 1: WordPress con Compose", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["Docker", "WordPress", "MySQL"], repo: "https://github.com/rDakurai/sistemas-distribuidos/tree/main/actividad-1-wordpress-compose", descripcion: "WordPress con base de datos MySQL levantados como servicios con Docker Compose.", aprendizajes: "", imagen: "" },
        { titulo: "Mongo App", tipo: "Actividad", parcial: "Parcial 1", tecnologias: ["Node.js", "MongoDB", "Docker"], repo: "https://github.com/rDakurai/sistemas-distribuidos/tree/main/mongo-app", descripcion: "Aplicación Node.js conectada a MongoDB, empaquetada en contenedores.", aprendizajes: "", imagen: "" },
        { titulo: "Proyecto de tareas en Kubernetes", tipo: "Proyecto", parcial: "Parcial 2", tecnologias: ["Kubernetes", "Docker", "Node.js", "MongoDB", "Nginx"], repo: "https://github.com/rDakurai/sistemas-distribuidos/tree/main/proyecto-tareas-kubernetes", descripcion: "Gestor de tareas con backend, frontend y base de datos desplegado en Kubernetes sobre dos máquinas.", aprendizajes: "", imagen: "" }
    ] },
    { nombre: "Procesamiento Masivo de Datos", corto: "Masivo de Datos", actividades: [
        { titulo: "Word Count con MapReduce", tipo: "Ejercicio", parcial: "Parcial 1", tecnologias: ["Hadoop", "MapReduce", "Java", "Maven"], repo: "https://github.com/rDakurai/procesamiento-masivo-de-datos/tree/main/word-count", descripcion: "Conteo de palabras con Hadoop MapReduce: mapper, reducer y runner.", aprendizajes: "", imagen: "" },
        { titulo: "COVID-19 con MapReduce", tipo: "Taller", parcial: "Parcial 1", tecnologias: ["Hadoop", "MapReduce", "Java"], repo: "https://github.com/rDakurai/procesamiento-masivo-de-datos/tree/main/covid-mapreduce", descripcion: "Procesamiento de datos de COVID-19 con MapReduce y verificación de resultados.", aprendizajes: "", imagen: "" }
    ] }
  ]
};
