const normalSchedule = [
  ["6:00 - 6:15", "Bienvenida, repaso breve y dudas"],
  ["6:15 - 7:00", "Explicación y demostración del tema"],
  ["7:00 - 8:25", "Práctica guiada en computadora"],
  ["8:25 - 8:45", "Revisión, cierre y asignación de práctica/tarea"]
];

const examSchedule = [
  ["6:00 - 8:00", "Examen"],
  ["8:00 - 8:45", "Repaso, aclaración de dudas y preparación del siguiente bloque"]
];

const sessions = [
  {
    week: 1,
    date: "7 julio",
    activity: "Clase 1",
    topic: "Introducción a la computación y Windows",
    area: "Windows",
    type: "class",
    content: "Historia de las computadoras, características del computador, hardware, software y periféricos.",
    practice: "Identificar partes de la computadora y funciones básicas.",
    goals: ["Reconocer hardware y software", "Diferenciar componentes y periféricos", "Usar vocabulario básico de computación"]
  },
  {
    week: 2,
    date: "14 julio",
    activity: "Clase 2",
    topic: "Ambiente gráfico de Windows",
    area: "Windows",
    type: "class",
    content: "Escritorio, ventanas, menús, botones, íconos, accesos directos, papelera y Mi Equipo.",
    practice: "Personalizar escritorio, crear accesos directos y reconocer elementos visuales.",
    goals: ["Ubicar elementos del escritorio", "Manipular ventanas y menús", "Crear accesos directos"]
  },
  {
    week: 3,
    date: "21 julio",
    activity: "Clase 3",
    topic: "Manejo de archivos y herramientas de Windows",
    area: "Windows",
    type: "class",
    content: "Crear, copiar, mover, eliminar archivos y carpetas. Explorador de Windows, propiedades, administrador de tareas, bloc de notas, Paint, calculadora y recortes.",
    practice: "Organizar carpetas, usar herramientas básicas y aplicar administración simple de archivos.",
    goals: ["Organizar archivos y carpetas", "Usar el Explorador de Windows", "Conocer accesorios básicos"]
  },
  {
    week: 4,
    date: "28 julio",
    activity: "Clase 4",
    topic: "Introducción a Microsoft Word",
    area: "Word",
    type: "class",
    content: "Características de Word, ventana, área de trabajo, menús, barras, crear, abrir, guardar y guardar como.",
    practice: "Crear un documento sencillo y guardarlo correctamente.",
    goals: ["Reconocer la interfaz de Word", "Crear documentos", "Guardar archivos de forma ordenada"]
  },
  {
    week: 5,
    date: "4 agosto",
    activity: "Clase 5",
    topic: "Formato básico en Word",
    area: "Word",
    type: "class",
    content: "Fuente, tamaño, color, negrita, cursiva, subrayado, alineación, interlineado, párrafos, copiar, cortar, pegar y deshacer.",
    practice: "Elaborar un documento con formato visual claro.",
    goals: ["Aplicar formato de fuente", "Editar texto con comandos básicos", "Mejorar la presentación de un documento"]
  },
  {
    week: 6,
    date: "11 agosto",
    activity: "Clase 6",
    topic: "Formato de documentos en Word",
    area: "Word",
    type: "class",
    content: "Viñetas, numeración, bordes, sombreados, márgenes, orientación, tamaño de papel, encabezado y pie de página.",
    practice: "Crear una carta o comunicado formal.",
    goals: ["Configurar página", "Usar viñetas y numeración", "Crear documentos formales"]
  },
  {
    week: 7,
    date: "18 agosto",
    activity: "Examen 1 — 20%",
    topic: "Windows y Word básico",
    area: "Evaluación",
    type: "exam",
    content: "Examen de 6:00 a 8:00 p. m. sobre Windows y Word básico.",
    practice: "Repaso de 8:00 a 8:45 p. m. sobre dudas de Windows y Word antes de continuar.",
    goals: ["Demostrar manejo básico de Windows", "Aplicar formato básico en Word", "Aclarar dudas antes del siguiente bloque"]
  },
  {
    week: 8,
    date: "25 agosto",
    activity: "Clase 7",
    topic: "Word básico: tablas e imágenes",
    area: "Word",
    type: "class",
    content: "Tablas sencillas, inserción y formato básico de tablas, imágenes, WordArt y objetos simples.",
    practice: "Crear un documento básico con tabla e imagen, paso a paso.",
    goals: ["Insertar tablas sencillas", "Agregar imágenes y objetos simples", "Crear documentos claros desde las bases"]
  },
  {
    week: 9,
    date: "1 setiembre",
    activity: "Clase 8",
    topic: "Introducción a Microsoft Excel",
    area: "Excel",
    type: "class",
    content: "Características de Excel, libros, hojas, celdas, filas, columnas y ventana de trabajo.",
    practice: "Crear una hoja básica de datos.",
    goals: ["Reconocer la interfaz de Excel", "Identificar filas, columnas y celdas", "Crear una tabla sencilla"]
  },
  {
    week: 10,
    date: "8 setiembre",
    activity: "Clase 9",
    topic: "Datos y formato en Excel",
    area: "Excel",
    type: "class",
    content: "Ingreso y edición de datos, texto, números, fechas, moneda, copiar, cortar, pegar, mover y formato de filas y columnas.",
    practice: "Crear una hoja ordenada con distintos tipos de datos.",
    goals: ["Ingresar datos correctamente", "Aplicar formato a celdas", "Editar información en una hoja"]
  },
  {
    week: 11,
    date: "15 setiembre",
    activity: "Clase 10",
    topic: "Operaciones y fórmulas en Excel",
    area: "Excel",
    type: "class",
    content: "Operaciones básicas, operadores, jerarquía, autollenado, suma, producto, promedio, redondeo y fecha actual.",
    practice: "Crear una hoja de control de gastos.",
    goals: ["Escribir fórmulas básicas", "Usar funciones frecuentes", "Aplicar autollenado"]
  },
  {
    week: 12,
    date: "22 setiembre",
    activity: "Clase 11",
    topic: "Funciones y gráficos en Excel",
    area: "Excel",
    type: "class",
    content: "Función SI, formato condicional, gráficos, tipos de gráficos y edición.",
    practice: "Crear una tabla con gráfico y condiciones.",
    goals: ["Aplicar la función SI", "Usar formato condicional", "Crear gráficos claros"]
  },
  {
    week: 13,
    date: "29 setiembre",
    activity: "Clase 12",
    topic: "Introducción a PowerPoint",
    area: "PowerPoint",
    type: "class",
    content: "Principios de presentaciones, creación de diapositivas, diseño básico, texto, formas e imágenes.",
    practice: "Iniciar la idea del proyecto final y crear diapositivas base.",
    goals: ["Crear diapositivas", "Aplicar diseño básico", "Planear el proyecto final"]
  },
  {
    week: 14,
    date: "6 octubre",
    activity: "Examen 2 — 20%",
    topic: "Word, Excel y PowerPoint básico",
    area: "Evaluación",
    type: "exam",
    content: "Examen de 6:00 a 8:00 p. m. sobre Word, Excel y PowerPoint básico.",
    practice: "Repaso de 8:00 a 8:45 p. m. sobre Excel, PowerPoint y preparación del proyecto.",
    goals: ["Aplicar conocimientos de Word", "Resolver ejercicios de Excel", "Preparar el proyecto final"]
  },
  {
    week: 15,
    date: "13 octubre",
    activity: "Clase 13",
    topic: "PowerPoint básico: animaciones y transiciones",
    area: "PowerPoint",
    type: "class",
    content: "Animaciones sencillas, transiciones básicas, efectos simples, WordArt, número de diapositiva, fecha y diseño visual inicial.",
    practice: "Crear una presentación corta con efectos básicos y orden visual.",
    goals: ["Usar animaciones y transiciones básicas", "Mejorar el diseño visual desde cero", "Preparar una presentación clara y sencilla"]
  },
  {
    week: 16,
    date: "20 octubre",
    activity: "Clase 14",
    topic: "Internet",
    area: "Internet",
    type: "class",
    content: "Historia y conceptos básicos, dirección web, dominios, navegadores, buscadores, búsqueda de información e imágenes.",
    practice: "Realizar una búsqueda guiada y seleccionar información confiable.",
    goals: ["Reconocer partes de una dirección web", "Usar navegadores y buscadores", "Buscar imágenes e información"]
  },
  {
    week: 17,
    date: "27 octubre",
    activity: "Clase 15",
    topic: "Internet, correo electrónico y proyecto final",
    area: "Internet",
    type: "class",
    content: "Correo electrónico, estructura de una dirección de correo, adjuntar archivos, presentación y entrega del proyecto final.",
    practice: "Enviar el proyecto por correo electrónico con archivo adjunto y presentarlo ante el grupo.",
    goals: ["Usar correo electrónico", "Adjuntar archivos", "Presentar el proyecto final"]
  }
];

const evaluationItems = [
  { title: "Examen 1", percent: "20%", moment: "Después de clase 6" },
  { title: "Examen 2", percent: "20%", moment: "Después de clase 12" },
  { title: "Proyecto final", percent: "30%", moment: "Clase 15" },
  { title: "Tareas y prácticas", percent: "30%", moment: "Durante todo el curso" }
];

const projectItems = [
  { icon: "W", tool: "Word", product: "Documento formal con portada, texto, formato, tabla e imagen." },
  { icon: "X", tool: "Excel", product: "Tabla con datos, fórmulas básicas y gráfico." },
  { icon: "P", tool: "PowerPoint", product: "Presentación de 5 a 7 diapositivas." },
  { icon: "@", tool: "Internet / correo", product: "Búsqueda de información y envío del proyecto por correo electrónico con archivo adjunto." }
];

const normalScheduleEl = document.querySelector("#normalSchedule");
const examScheduleEl = document.querySelector("#examSchedule");
const timelineEl = document.querySelector("#timeline");
const dateFilterEl = document.querySelector("#dateFilter");
const searchInputEl = document.querySelector("#searchInput");
const resetFiltersEl = document.querySelector("#resetFilters");
const featuredSessionEl = document.querySelector("#featuredSession");
const visibleCountEl = document.querySelector("#visibleCount");
const progressFillEl = document.querySelector("#progressFill");
const evaluationGridEl = document.querySelector("#evaluationGrid");
const projectListEl = document.querySelector("#projectList");
const segmentButtons = document.querySelectorAll(".segment");
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");

let activeType = "all";

function renderTimeTable(target, rows) {
  target.innerHTML = rows.map(([time, activity]) => `
    <div class="time-row">
      <strong>${time}</strong>
      <span>${activity}</span>
    </div>
  `).join("");
}

function populateDateFilter() {
  const options = sessions.map(session => `
    <option value="${session.week}">${session.date} · ${session.activity} · ${session.topic}</option>
  `).join("");
  dateFilterEl.insertAdjacentHTML("beforeend", options);
}

function sessionTypeLabel(type) {
  return type === "exam" ? "Evaluación" : "Clase práctica";
}

function renderFeaturedSession(session) {
  featuredSessionEl.innerHTML = `
    <div class="featured-session__inner">
      <div>
        <div class="session-meta">
          <span class="meta-pill">📅 ${session.date}</span>
          <span class="meta-pill">📌 Martes ${session.week}</span>
          <span class="meta-pill">${session.type === "exam" ? "📝" : "💻"} ${sessionTypeLabel(session.type)}</span>
        </div>
        <h3>${session.activity}: ${session.topic}</h3>
        <p><strong>Contenido:</strong> ${session.content}</p>
        <p><strong>Práctica:</strong> ${session.practice}</p>
      </div>
      <aside class="featured-panel">
        <h4>Al finalizar, el estudiante podrá</h4>
        <ul>
          ${session.goals.map(goal => `<li>${goal}</li>`).join("")}
        </ul>
      </aside>
    </div>
  `;
}

function getFilteredSessions() {
  const selectedDate = dateFilterEl.value;
  const query = searchInputEl.value.trim().toLowerCase();

  return sessions.filter(session => {
    const matchesDate = selectedDate === "all" || String(session.week) === selectedDate;
    const matchesType = activeType === "all" || session.type === activeType;
    const searchableText = `${session.date} ${session.activity} ${session.topic} ${session.area} ${session.content} ${session.practice}`.toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);

    return matchesDate && matchesType && matchesSearch;
  });
}

function areaClass(area) {
  return area.replace(/\s+/g, "");
}

function renderTimeline() {
  const filtered = getFilteredSessions();
  visibleCountEl.textContent = filtered.length;
  progressFillEl.style.width = `${Math.max((filtered.length / sessions.length) * 100, 4)}%`;

  if (filtered.length === 0) {
    timelineEl.innerHTML = `
      <div class="empty-state">
        <strong>No se encontraron clases con ese filtro.</strong><br>
        Prueba limpiar filtros o buscar otro tema.
      </div>
    `;
    featuredSessionEl.innerHTML = "";
    return;
  }

  renderFeaturedSession(filtered[0]);

  timelineEl.innerHTML = filtered.map(session => `
    <article class="session-card ${session.type === "exam" ? "session-card--exam" : ""}">
      <div class="session-card__dot">${session.week}</div>
      <div class="session-card__body">
        <div>
          <div class="session-card__kicker">
            <span class="tag">📅 ${session.date}</span>
            <span class="tag ${session.type === "exam" ? "tag--exam" : ""}">${session.activity}</span>
            <span class="tag">${session.type === "exam" ? "📝 Examen" : "💻 Laboratorio"}</span>
          </div>
          <h3>${session.topic}</h3>
          <p><strong>Contenido:</strong> ${session.content}</p>
          <p><strong>Práctica:</strong> ${session.practice}</p>
        </div>
        <aside class="session-card__side">
          <span class="topic-chip topic-chip--${areaClass(session.area)}">${session.area}</span>
        </aside>
      </div>
    </article>
  `).join("");
}

function renderEvaluation() {
  evaluationGridEl.innerHTML = evaluationItems.map(item => `
    <article class="evaluation-card">
      <strong>${item.percent}</strong>
      <h3>${item.title}</h3>
      <p>${item.moment}</p>
    </article>
  `).join("");
}

function renderProject() {
  projectListEl.innerHTML = projectItems.map(item => `
    <article class="project-item">
      <span class="project-item__icon">${item.icon}</span>
      <div>
        <h3>${item.tool}</h3>
        <p>${item.product}</p>
      </div>
    </article>
  `).join("");
}

function resetFilters() {
  dateFilterEl.value = "all";
  searchInputEl.value = "";
  activeType = "all";
  segmentButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === "all"));
  renderTimeline();
}

function initTheme() {
  const savedTheme = localStorage.getItem("uisil-theme") || "light";
  document.documentElement.dataset.theme = savedTheme;
  themeIcon.textContent = savedTheme === "dark" ? "🌙" : "☀️";
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("uisil-theme", next);
  themeIcon.textContent = next === "dark" ? "🌙" : "☀️";
}

renderTimeTable(normalScheduleEl, normalSchedule);
renderTimeTable(examScheduleEl, examSchedule);
populateDateFilter();
renderTimeline();
renderEvaluation();
renderProject();
initTheme();

dateFilterEl.addEventListener("change", renderTimeline);
searchInputEl.addEventListener("input", renderTimeline);
resetFiltersEl.addEventListener("click", resetFilters);
themeToggle.addEventListener("click", toggleTheme);

segmentButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeType = button.dataset.filter;
    segmentButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderTimeline();
  });
});
