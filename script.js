
const textarea = document.querySelector(".task-text");
const addArrow = document.querySelector(".arrow-icon");
const ticketsContainer = document.querySelector(".ticket-cont");
const deleteAllBtn = document.querySelector(".delete-btn");
const dingAudio = document.querySelector("#ding-sound");

let tasks = []; 


function renderTasks() {
  ticketsContainer.innerHTML = "";

  tasks.forEach((task, index) => {
    const row = document.createElement("div");
    row.classList.add("ticket-row");
    if (task.done) row.classList.add("done");

    const taskBox = document.createElement("div");
    taskBox.classList.add("task-box");
    taskBox.textContent = task.text;

 
    const statusBox = document.createElement("div");
    statusBox.classList.add("status-box");
    if (task.done) statusBox.classList.add("done");
    statusBox.textContent = task.done ? "✔" : "";

   
    const ticketNo = document.createElement("div");
    ticketNo.classList.add("ticket-no");
    ticketNo.textContent = index + 1;

  
    statusBox.addEventListener("click", () => {
      task.done = !task.done;

      if (task.done) {
      
        dingAudio.currentTime = 0;
        dingAudio.play();
      }

      renderTasks(); 
    });

   
    row.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    });

    row.appendChild(taskBox);
    row.appendChild(statusBox);
    row.appendChild(ticketNo);

    ticketsContainer.appendChild(row);
  });
}


function addTask() {
  const text = textarea.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    done: false,
  };

  tasks.push(newTask);
  textarea.value = "";
  renderTasks();
}


addArrow.addEventListener("click", addTask);

textarea.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    addTask();
  }
});


deleteAllBtn.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});
