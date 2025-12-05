// js/footer.js
export function footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="footer">
      © ${year} My Modular JS App. All rights reserved.
    </footer>
  `;
}
