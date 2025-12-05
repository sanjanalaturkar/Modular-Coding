// js/home.js
import { navbar } from "./navbar.js";
import { footer } from "./footer.js";

// Wait for DOM to be ready (extra safe)
window.addEventListener("DOMContentLoaded", () => {
  const navbarDiv = document.getElementById("navbar");
  const footerDiv = document.getElementById("footer");

  navbarDiv.innerHTML = navbar();
  footerDiv.innerHTML = footer();

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    alert("Logged out!");
    window.location.href = "login.html";
  });
});
