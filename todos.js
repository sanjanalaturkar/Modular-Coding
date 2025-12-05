// js/todos.js
import { navbar } from "./navbar.js";
import { footer } from "./footer.js";
import { displayTodos } from "./displayTodos.js";

document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

// Protect route
const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
if (!isLoggedIn) {
  alert("You must login first to access Todos.");
  window.location.href = "login.html";
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  alert("Logged out!");
  window.location.href = "login.html";
});

const loadBtn = document.getElementById("loadTodosBtn");

loadBtn.addEventListener("click", async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=20");
    const data = await res.json();
    displayTodos(data);
  } catch (err) {
    console.error(err);
    alert("Failed to load todos");
  }
});
