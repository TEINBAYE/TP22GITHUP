// 1. Récupérer les éléments HTML dont JavaScript a besoin.
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const message = document.getElementById("message");
const emptyState = document.getElementById("emptyState");

let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const item = document.createElement("li");
        item.className = "task-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Marquer la tâche comme terminée");

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.name;

        if (task.completed) {
            text.classList.add("completed");
        }

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Bouton pour supprimer cette tâche.
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        item.appendChild(checkbox);
        item.appendChild(text);
        item.appendChild(deleteButton);
        taskList.appendChild(item);
    });

    const total = tasks.length;
    counter.textContent = total + (total > 1 ? " tâches" : " tâche");
    emptyState.hidden = total !== 0;
}

function addTask() {
    const name = taskInput.value.trim();

    if (name === "") {
        message.textContent = "Écris une tâche avant de cliquer sur Ajouter.";
        taskInput.focus();
        return;
    }

    tasks.push({
        name: name,
        completed: false
    });

    taskInput.value = "";
    message.textContent = "";
    saveTasks();
    displayTasks();
    taskInput.focus();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

// 8. Afficher les tâches dès l'ouverture de la page.
displayTasks();
