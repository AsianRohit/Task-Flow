
// ========================================
// 1. SELECT HTML ELEMENTS
// ========================================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progress = document.getElementById("progress");

const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const progressCount = document.getElementById("progressCount");

const taskCount = document.getElementById("taskCount");
const currentDate = document.getElementById("currentDate");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");


// ========================================
// 2. APPLICATION STATE
// ========================================

let currentFilter = "all";
let tasks = [];


// ========================================
// 3. LOAD SAVED TASKS
// ========================================

try {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
            tasks = parsedTasks.filter(function(task) {
                return (
                    task &&
                    typeof task.id === "string" &&
                    typeof task.title === "string"
                );
            }).map(function(task) {
                return {
                    id: task.id,
                    title: task.title,
                    priority: ["low", "medium", "high"].includes(task.priority)
                        ? task.priority
                        : "medium",
                    completed: task.completed === true
                };
            });
        }
    }

} catch (error) {
    console.error("Unable to load tasks:", error);
    tasks = [];
}


// ========================================
// 4. DISPLAY DATE
// ========================================

currentDate.textContent = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
});


// ========================================
// 5. SAVE TASKS
// ========================================

function saveTasks() {

    try {
        localStorage.setItem("tasks", JSON.stringify(tasks));

    } catch (error) {
        console.error("Unable to save tasks:", error);
        alert("Unable to save tasks in your browser.");
    }

}


// ========================================
// 6. ESCAPE HTML
// ========================================

function escapeHTML(value) {

    const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value).replace(/[&<>"']/g, function(char) {
        return entities[char];
    });

}


// ========================================
// 7. ADD TASK
// ========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();
    const selectedPriority = priorityInput.value;

    if (title === "") {
        alert("Please enter a task name!");
        return;
    }

    if (title.length > 120) {
        alert("Task name cannot exceed 120 characters!");
        return;
    }

    const newTask = {
        id: crypto.randomUUID(),
        title: title,
        priority: selectedPriority,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    priorityInput.value = "medium";
    taskInput.focus();

});


// ========================================
// 8. COMPLETE / UNDO TASK
// ========================================

function toggleTask(id) {

    const task = tasks.find(function(task) {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    task.completed = !task.completed;

    saveTasks();
    renderTasks();

}


// ========================================
// 9. DELETE TASK
// ========================================

function deleteTask(id) {

    const task = tasks.find(function(task) {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    const confirmation = confirm(
        `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmation) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();
    renderTasks();

}


// ========================================
// 10. EDIT TASK
// ========================================

function editTask(id) {

    const task = tasks.find(function(task) {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    const updatedTitle = prompt(
        "Enter the updated task name:",
        task.title
    );

    if (updatedTitle === null) {
        return;
    }

    const cleanTitle = updatedTitle.trim();

    if (cleanTitle === "") {
        alert("Task name cannot be empty!");
        return;
    }

    if (cleanTitle.length > 120) {
        alert("Task name cannot exceed 120 characters!");
        return;
    }

    task.title = cleanTitle;

    saveTasks();
    renderTasks();

}


// ========================================
// 11. UPDATE STATISTICS
// ========================================

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    progress.textContent = `${percentage}%`;
    progressLabel.textContent = `${percentage}% completed`;

    progressBar.style.width = `${percentage}%`;

    progressCount.textContent = `${completed} / ${total} tasks`;

}


// ========================================
// 12. RENDER TASKS
// ========================================

function renderTasks() {

    updateStats();

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredTasks = tasks.filter(function(task) {

        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchText);

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "pending" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        return matchesSearch && matchesFilter;

    });

    taskCount.textContent =
        `${filteredTasks.length} of ${tasks.length} tasks`;

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">✦</div>
                <h3>Your workspace is waiting!</h3>
                <p>Add your first task and start making progress.</p>
            </div>
        `;

        return;
    }

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">⌕</div>
                <h3>No matching tasks found</h3>
                <p>Try changing your search or selecting another filter.</p>
            </div>
        `;

        return;
    }

    const taskHTML = filteredTasks.map(function(task) {

        return `
            <article class="task-item ${task.completed ? "completed" : ""}">

                <input
                    type="checkbox"
                    class="task-checkbox"
                    data-action="toggle"
                    data-id="${escapeHTML(task.id)}"
                    ${task.completed ? "checked" : ""}
                    aria-label="Complete task"
                >

                <div class="task-info">
                    <h3>${escapeHTML(task.title)}</h3>
                    <p>${task.completed ? "✓ Completed" : "○ In progress"}</p>
                </div>

                <span class="priority ${task.priority}">
                    ${task.priority}
                </span>

                <div class="task-actions">

                    <button
                        type="button"
                        class="action-btn edit-btn"
                        data-action="edit"
                        data-id="${escapeHTML(task.id)}">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="action-btn delete-btn"
                        data-action="delete"
                        data-id="${escapeHTML(task.id)}">
                        Delete
                    </button>

                </div>

            </article>
        `;

    }).join("");

    taskList.innerHTML = taskHTML;

}


// ========================================
// 13. SEARCH TASKS
// ========================================

searchInput.addEventListener("input", function() {
    renderTasks();
});


// ========================================
// 14. FILTER TASKS
// ========================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});


// ========================================
// 15. TASK BUTTON EVENTS
// EVENT DELEGATION
// ========================================

taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || !taskList.contains(button)) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "edit") {
        editTask(id);
    }

    if (action === "delete") {
        deleteTask(id);
    }

});


// ========================================
// 16. CHECKBOX EVENTS
// ========================================

taskList.addEventListener("change", function(event) {

    const checkbox = event.target;

    if (!checkbox.matches('[data-action="toggle"]')) {
        return;
    }

    const id = checkbox.dataset.id;

    toggleTask(id);

});


// ========================================
// 17. CLEAR COMPLETED TASKS
// ========================================

clearCompletedBtn.addEventListener("click", function() {

    const completedCount = tasks.filter(function(task) {
        return task.completed;
    }).length;

    if (completedCount === 0) {
        alert("There are no completed tasks!");
        return;
    }

    const confirmation = confirm(
        `Are you sure you want to clear ${completedCount} completed task(s)?`
    );

    if (!confirmation) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    saveTasks();
    renderTasks();

});


// ========================================
// 18. INITIALIZE APPLICATION
// ========================================

renderTasks();





