let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";


function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}


function renderTodos() {
  const todoList = document.getElementById("list"); // FIXED ID
  todoList.innerHTML = "";

  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "completed") return todo.completed;
    if (currentFilter === "pending") return !todo.completed;
    return true;
  });

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <div class="todo-content">
        <span class="todo">${todo.text}</span>
      </div>
      <div class="todo-actions">
        <button onclick="toggleTodo(${index})" class="action-btn complete-btn">
          <i class="fas ${todo.completed ? "fa-rotate-left" : "fa-check"}"></i>
        </button>
        <button onclick="deleteTodo(${index})" class="action-btn delete-btn">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;

    todoList.appendChild(li);
  });
}


function addTodo() {
  const input = document.getElementById("todo");
  const text = input.value.trim();

  if (text) {
    todos.push({
      text: text,
      completed: false,
    });

    input.value = "";
    saveTodos();
    renderTodos();
  }
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

document.getElementById("todo").addEventListener("keypress", function (e) { 
  if (e.key === "Enter") {
    addTodo();
  }
});


document.querySelector(".filters").addEventListener("click", function (e) {
  const filterBtn = e.target.closest(".filter-btn");
  if (!filterBtn) return;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  filterBtn.classList.add("active");

  // Update current filter
  currentFilter = filterBtn.dataset.filter;
  renderTodos();
});

renderTodos();