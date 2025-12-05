// js/displayTodos.js
export function displayTodos(data) {
  const container = document.getElementById("todosContainer");
  container.innerHTML = "";

  data.forEach((todo) => {
    const card = document.createElement("div");
    card.classList.add("todo-card");
    card.classList.add(todo.completed ? "completed" : "pending");

    card.innerHTML = `
      <div class="todo-title">${todo.title}</div>
      <div class="todo-meta">ID: ${todo.id}</div>
      <div class="todo-status">
        Status: ${todo.completed ? "Completed ✅" : "Pending ⏳"}
      </div>
    `;

    container.appendChild(card);
  });
}
