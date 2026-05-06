const steps = [
  {
    id: 1,
    title: "Generación",
    color: "#F6E05E",
    description:
      "Captura de eventos en crudo desde diversas fuentes digitales y físicas.",
    details:
      "Es el punto de inicio donde cada interacción (clic, sensor o transacción) se traduce en un registro digital aprovechable.",
    connection:
      "Provee los insumos básicos necesarios para alimentar todo el ecosistema.",
  },
  {
    id: 2,
    title: "Almacenamiento",
    color: "#FB923C",
    description:
      "Resguardo estructurado de los datos para garantizar su integridad y acceso.",
    details:
      "Se priorizan entornos en la nube por su escalabilidad, seguridad avanzada y capacidad de acceso compartido.",
    connection:
      "Mantiene el recurso centralizado y disponible para su posterior transformación.",
  },
  {
    id: 3,
    title: "Tratamiento",
    color: "#7C3AED",
    description:
      "Refinado y normalización de la información para eliminar 'ruido' e inconsistencias.",
    details:
      "Se depuran errores y duplicados, asegurando que solo los datos de alta calidad lleguen a la etapa de análisis.",
    connection:
      "Convierte registros brutos en información fiable, homogénea y lista para procesar.",
  },
  {
    id: 4,
    title: "Análisis",
    color: "#3B82F6",
    description:
      "Aplicación de lógica, estadística e IA para descubrir patrones ocultos.",
    details:
      "Permite diagnosticar el pasado, predecir tendencias futuras y prescribir las mejores rutas de acción.",
    connection:
      "Transforma la información organizada en inteligencia estratégica para el negocio.",
  },
  {
    id: 5,
    title: "Compartición",
    color: "#06B6D4",
    description:
      "Traducción visual de hallazgos complejos para facilitar su interpretación.",
    details:
      "Uso de cuadros de mando (dashboards) e infografías para que los datos 'hablen' de forma clara a toda la organización.",
    connection:
      "Democratiza la inteligencia, permitiendo que directivos y técnicos compartan la misma visión.",
  },
  {
    id: 6,
    title: "Uso",
    color: "#EC4899",
    description:
      "Implementación de medidas concretas basadas en el conocimiento obtenido.",
    details:
      "Es el paso a la acción donde se ajustan procesos, se lanzan productos o se mejora la experiencia del cliente.",
    connection:
      "Es el momento en que el dato genera un impacto positivo y un retorno de inversión real.",
  },
  {
    id: 7,
    title: "Eliminación",
    color: "#0D9488",
    description:
      "Borrado definitivo por ética, legalidad y optimización de recursos.",
    details:
      "Cumplimiento estricto del RGPD mediante métodos seguros que impiden la recuperación de información sensible.",
    connection:
      "Garantiza la privacidad del usuario y cierra el ciclo con responsabilidad corporativa.",
  },
];

let activeStep = 0;

const flowEl = document.getElementById("flow");
const cardIcon = document.getElementById("card-icon");
const cardTitle = document.getElementById("card-title");
const cardDesc = document.getElementById("card-desc");
const cardDetails = document.getElementById("card-details");
const cardConnection = document.getElementById("card-connection");
const cardLeft = document.getElementById("card-left");

function renderFlow() {
  flowEl.innerHTML = "";
  steps.forEach((step, idx) => {
    const item = document.createElement("div");
    item.className = "flow-item";
    item.tabIndex = 0;
    item.dataset.index = idx;

    const circle = document.createElement("div");
    circle.className = "circle";
    circle.style.background = step.color;
    circle.innerHTML = `<span class="circle-icon">${getIconLetter(step.title)}</span>`;

    const title = document.createElement("div");
    title.className = "flow-title";
    title.innerText = `Fase 0${step.id}`;

    const subtitle = document.createElement("div");
    subtitle.className = "flow-sub";
    subtitle.innerText = step.title;

    item.appendChild(circle);
    item.appendChild(title);
    item.appendChild(subtitle);

    item.addEventListener("click", () => setActive(idx));

    flowEl.appendChild(item);

    if (idx < steps.length - 1) {
      const barWrap = document.createElement("div");
      barWrap.className = "bar-wrap";
      const bar = document.createElement("div");
      bar.className = "bar";
      barWrap.appendChild(bar);
      flowEl.appendChild(barWrap);
    }
  });
  updateActiveUI();
}

function getIconLetter(title) {
  return title.charAt(0);
}

function setActive(index) {
  activeStep = index;
  updateActiveUI();
}

function updateActiveUI() {
  const items = document.querySelectorAll(".flow-item");
  items.forEach((it) => it.classList.remove("active"));
  const activeItem = document.querySelector(
    `.flow-item[data-index="${activeStep}"]`,
  );
  if (activeItem) activeItem.classList.add("active");

  // update bars
  const bars = document.querySelectorAll(".bar");
  bars.forEach((b, i) => {
    b.style.width = i < activeStep ? "100%" : "0%";
  });

  const s = steps[activeStep];
  cardTitle.innerText = s.title;
  cardDesc.innerText = s.description;
  cardDetails.innerText = `"${s.details}"`;
  cardConnection.innerText = s.connection;
  cardIcon.innerHTML = `<div class="big-icon" style="background:${s.color}">${getIconLetter(s.title)}</div>`;
  cardLeft.style.background = s.color;
}

// initial render
renderFlow();

// default active
setActive(0);

// small accessibility: keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight")
    setActive(Math.min(activeStep + 1, steps.length - 1));
  if (e.key === "ArrowLeft") setActive(Math.max(activeStep - 1, 0));
});
