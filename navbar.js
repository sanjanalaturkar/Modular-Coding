// js/navbar.js
export function navbar() {
  return `
    <nav class="navbar">
      <div class="navbar-brand">My Modular App</div>
      <div class="nav-links">
        <a href="index.html" class="nav-link">Home</a>
        <a href="signup.html" class="nav-link">Signup</a>
        <a href="login.html" class="nav-link">Login</a>
        <a href="todos.html" class="nav-link">Todos</a>
        <button id="logoutBtn" class="btn btn-logout">Logout</button>
      </div>
    </nav>
  `;
}
