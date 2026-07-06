const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

const tasks = [
    { text: "Study COS106", completed: false },
    { text: "Complete Assignment", completed: false },
    { text: "Prepare for Exams", completed: false }
];

function updateSummary() {
    totalTasks.textContent = tasks.length;
    completedTasks.textContent = tasks.filter((task) => task.completed).length;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed");
        }

        const taskText = document.createElement("span");
        taskText.textContent = task.text;
        taskText.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        li.appendChild(taskText);
        li.appendChild(del);
        taskList.appendChild(li);
    });

    updateSummary();
}

function addTask(taskText) {
    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";
    renderTasks();
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(taskInput.value.trim());
});

renderTasks();
