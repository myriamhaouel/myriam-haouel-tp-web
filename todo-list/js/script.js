document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "myriam_todo_tasks";

    const taskForm = document.getElementById("task-form");
    const taskInput = document.getElementById("task-input");
    const errorMsg = document.getElementById("error-msg");
    const taskList = document.getElementById("task-list");
    const remainingCount = document.getElementById("remaining-count");
    const emptyState = document.getElementById("empty-state");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let tasks = loadTasks();
    let currentFilter = "all";

    function loadTasks() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
            return [];
        }
        try {
            return JSON.parse(saved);
        } catch (error) {
            return [];
        }
    }

    function saveTasks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    function updateRemainingCount() {
        const remaining = tasks.filter((task) => !task.completed).length;
        remainingCount.textContent =
            remaining <= 1
                ? `${remaining} tâche restante`
                : `${remaining} tâches restantes`;
    }

    function getFilteredTasks() {
        if (currentFilter === "active") {
            return tasks.filter((task) => !task.completed);
        }
        if (currentFilter === "completed") {
            return tasks.filter((task) => task.completed);
        }
        return tasks;
    }

    function renderTasks() {
        taskList.innerHTML = "";
        const filteredTasks = getFilteredTasks();

        if (filteredTasks.length === 0) {
            emptyState.classList.add("visible");
        } else {
            emptyState.classList.remove("visible");
        }

        filteredTasks.forEach((task) => {
            const li = document.createElement("li");
            li.className = task.completed ? "task-item completed" : "task-item";

            const leftDiv = document.createElement("div");
            leftDiv.className = "task-left";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
            checkbox.addEventListener("change", () => toggleTask(task.id));

            const span = document.createElement("span");
            span.className = "task-text";
            span.textContent = task.text;
            span.addEventListener("click", () => toggleTask(task.id));

            leftDiv.appendChild(checkbox);
            leftDiv.appendChild(span);

            const actionsDiv = document.createElement("div");
            actionsDiv.className = "task-actions";

            const editBtn = document.createElement("button");
            editBtn.type = "button";
            editBtn.className = "btn-edit";
            editBtn.textContent = "Modifier";
            editBtn.addEventListener("click", () => editTask(task.id));

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "btn-delete";
            deleteBtn.textContent = "Supprimer";
            deleteBtn.addEventListener("click", () => deleteTask(task.id));

            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);

            li.appendChild(leftDiv);
            li.appendChild(actionsDiv);
            taskList.appendChild(li);
        });

        updateRemainingCount();
    }

    function addTask(text) {
        const cleanText = text.trim();
        if (!cleanText) {
            errorMsg.textContent = "Veuillez saisir une tâche non vide.";
            return;
        }

        errorMsg.textContent = "";
        tasks.push({
            id: Date.now(),
            text: cleanText,
            completed: false
        });

        saveTasks();
        renderTasks();
        taskInput.value = "";
        taskInput.focus();
    }

    function toggleTask(id) {
        tasks = tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTasks();
    }

    function editTask(id) {
        const task = tasks.find((item) => item.id === id);
        if (!task) {
            return;
        }

        const updatedText = window.prompt("Modifier la tâche :", task.text);
        if (updatedText === null) {
            return;
        }

        const cleanText = updatedText.trim();
        if (!cleanText) {
            errorMsg.textContent = "Le texte de la tâche ne peut pas être vide.";
            return;
        }

        errorMsg.textContent = "";
        tasks = tasks.map((item) =>
            item.id === id ? { ...item, text: cleanText } : item
        );
        saveTasks();
        renderTasks();
    }

    function deleteTask(id) {
        tasks = tasks.filter((task) => task.id !== id);
        saveTasks();
        renderTasks();
    }

    taskForm.addEventListener("submit", (event) => {
        event.preventDefault();
        addTask(taskInput.value);
    });

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");
            currentFilter = button.dataset.filter;
            renderTasks();
        });
    });

    renderTasks();
});
