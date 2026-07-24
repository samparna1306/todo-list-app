// ==============================
// DOM Elements
// ==============================

const todoInput = document.getElementById("todo-input");
const prioritySelect = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");

const addButton = document.getElementById("add-btn");

const todoList = document.getElementById("todo-list");

const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clear-completed");
// ==============================
// Application State
// ==============================

let todos = [];
let currentFilter = "all";
// ==============================
// Local Storage
// ==============================

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    const storedTodos = localStorage.getItem("todos");

    if (storedTodos) {
        todos = JSON.parse(storedTodos);
    }
}

// ==============================
// Event Listeners
// ==============================

addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTodo();
    }
});

todoList.addEventListener("click", function (event) {

    const id = Number(event.target.dataset.id);

    // Delete Task
    if (event.target.classList.contains("delete-btn")) {
        deleteTodo(id);
    }

    // Complete / Undo Task
    if (event.target.classList.contains("complete-btn")) {
        toggleComplete(id);
    }

    // Edit Task
    if (event.target.classList.contains("edit-btn")) {
        editTodo(id);
    }

});
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTodos();

    });

});

clearCompletedBtn.addEventListener("click", clearCompleted);

// ==============================
// Add Todo
// ==============================

function addTodo() {

    const text = todoInput.value.trim();
    const priority = prioritySelect.value;
    const dueDate = dueDateInput.value;

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    todos.push(todo);

    saveTodos();

    clearInputs();

    renderTodos();

}

// ==============================
// Clear Inputs
// ==============================

function clearInputs() {

    todoInput.value = "";
    prioritySelect.value = "Medium";
    dueDateInput.value = "";

}

// ==============================
// Render Todos
// ==============================

function renderTodos() {

    todoList.innerHTML = "";

    if (todos.length === 0) {

        todoList.innerHTML = `
            <div class="empty-state">
                <h2>No Tasks Yet</h2>
                <p>Add your first task above.</p>
            </div>
        `;

        updateTaskCount();
        return;
    }

    todos.forEach(function (todo) {

        const card = document.createElement("div");

        card.className = "todo-card";

        if (todo.completed) {
            card.classList.add("completed");
        }

        card.innerHTML = `

            <div class="todo-info">

                <h3>${todo.text}</h3>

                <p><strong>Priority:</strong> ${todo.priority}</p>

                <p><strong>Due:</strong> ${todo.dueDate || "Not Set"}</p>

            </div>

            <div class="todo-actions">

    <button class="complete-btn" data-id="${todo.id}">
        ${todo.completed ? "Undo" : "Complete"}
    </button>

    <button class="edit-btn" data-id="${todo.id}">
        Edit
    </button>

    <button class="delete-btn" data-id="${todo.id}">
        Delete
    </button>

</div>

        `;

        todoList.appendChild(card);

    });

    updateTaskCount();

}

// ==============================
// Delete Todo
// ==============================

function deleteTodo(id) {

    todos = todos.filter(function (todo) {
        return todo.id !== id;
    });

    saveTodos();

    renderTodos();

}

// ==============================
// Toggle Complete
// ==============================

function toggleComplete(id) {

    let filteredTodos = todos;

if(currentFilter === "active"){

    filteredTodos = todos.filter(todo => !todo.completed);

}

if(currentFilter === "completed"){

    filteredTodos = todos.filter(todo => todo.completed);

}

filteredTodos.forEach(function(todo){

        if (todo.id === id) {

            todo.completed = !todo.completed;

        }

    });

    saveTodos();

    renderTodos();

}
function clearCompleted(){

    todos = todos.filter(todo => !todo.completed);

    saveTodos();

    renderTodos();

}
function editTodo(id){

    const todo = todos.find(todo => todo.id === id);

    const updatedText = prompt("Edit Task", todo.text);

    if(updatedText === null) return;

    if(updatedText.trim() === "") return;

    todo.text = updatedText.trim();

    saveTodos();

    renderTodos();

}

// ==============================
// Update Counter
// ==============================

function updateTaskCount() {

    const activeTasks = todos.filter(function(todo){
        return !todo.completed;
    }).length;

    taskCount.textContent = `${activeTasks} Task${activeTasks !== 1 ? "s" : ""} Left`;

}

// ==============================
// Initialize App
// ==============================

loadTodos();

renderTodos();