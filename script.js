const stages = [
  { id: "plan", label: "Plan" },
  { id: "build", label: "Build" },
  { id: "verify", label: "Verify" },
];

let tasks = [
  {
    id: crypto.randomUUID(),
    title: "Describe the Codex collaboration workflow in README",
    stage: "plan",
  },
  {
    id: crypto.randomUUID(),
    title: "Build a responsive application-ready project surface",
    stage: "build",
  },
  {
    id: crypto.randomUUID(),
    title: "Run lightweight validation before pushing to GitHub",
    stage: "verify",
  },
];

const board = document.querySelector("#board");
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const stageInput = document.querySelector("#task-stage");

function renderBoard() {
  board.innerHTML = stages.map(renderColumn).join("");
  board.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", () => {
      moveTask(button.dataset.taskId, button.dataset.move);
    });
  });
}

function renderColumn(stage) {
  const stageTasks = tasks.filter((task) => task.stage === stage.id);
  const cards = stageTasks.map(renderTask).join("");

  return `
    <section class="task-column" aria-label="${stage.label} tasks">
      <div class="column-heading">
        <strong>${stage.label}</strong>
        <span class="count">${stageTasks.length}</span>
      </div>
      <div class="task-list">${cards || renderEmptyState(stage.label)}</div>
    </section>
  `;
}

function renderTask(task) {
  return `
    <article class="task-card" data-stage="${task.stage}">
      <p>${escapeHtml(task.title)}</p>
      <div class="task-actions">
        ${renderMoveButton(task, "plan", "Plan")}
        ${renderMoveButton(task, "build", "Build")}
        ${renderMoveButton(task, "verify", "Verify")}
      </div>
    </article>
  `;
}

function renderMoveButton(task, targetStage, label) {
  const disabled = task.stage === targetStage ? "disabled" : "";
  return `
    <button type="button" data-task-id="${task.id}" data-move="${targetStage}" ${disabled}>
      ${label}
    </button>
  `;
}

function renderEmptyState(label) {
  return `<article class="task-card"><p>No ${label.toLowerCase()} tasks yet.</p></article>`;
}

function moveTask(taskId, targetStage) {
  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, stage: targetStage } : task,
  );
  renderBoard();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  tasks = [
    ...tasks,
    {
      id: crypto.randomUUID(),
      title: titleInput.value.trim(),
      stage: stageInput.value,
    },
  ];
  form.reset();
  titleInput.focus();
  renderBoard();
});

renderBoard();
