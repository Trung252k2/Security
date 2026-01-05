const API = "https://backend-secu.onrender.com";

async function loadRoadmap() {
  const res = await fetch(`${API}/tasks`);
  const tasks = await res.json();

  const container = document.getElementById("phases-container");
  container.innerHTML = "";

  const phases = {};

  tasks.forEach(task => {
    if (!phases[task.phase]) {
      phases[task.phase] = [];
    }
    phases[task.phase].push(task);
  });

  Object.entries(phases).forEach(([phaseName, phaseTasks]) => {
    const completed = phaseTasks.filter(t => t.completed).length;
    const percent = Math.round((completed / phaseTasks.length) * 100);

    const phaseDiv = document.createElement("div");
    phaseDiv.className = "phase";

    phaseDiv.innerHTML = `
      <div class="phase-header">
        <div class="phase-title">${phaseName}</div>
        <div class="phase-progress">${completed}/${phaseTasks.length} (${percent}%)</div>
      </div>

      <div class="progress-bar">
        <div class="progress" style="width:${percent}%"></div>
      </div>
    `;

    phaseTasks.forEach(task => {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task" + (task.completed ? " completed" : "");

      taskDiv.innerHTML = `
        <input type="checkbox" ${task.completed ? "checked" : ""}/>
        <div class="task-title">${task.title}</div>
      `;

      taskDiv.onclick = async () => {
        await fetch(`${API}/tasks/${task.id}`, { method: "PATCH" });
        loadRoadmap();
      };

      phaseDiv.appendChild(taskDiv);
    });

    container.appendChild(phaseDiv);
  });
}

loadRoadmap();
