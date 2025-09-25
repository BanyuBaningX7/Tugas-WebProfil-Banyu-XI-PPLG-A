document.addEventListener("DOMContentLoaded", () => {
  // Fade in on page load
  document.body.classList.add("fade-in");

  // Highlight current page in nav
  const links = document.querySelectorAll(".navbar nav a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Smooth transition between pages
  links.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href.endsWith(".html")) {
        e.preventDefault();
        document.body.classList.remove("fade-in");
        setTimeout(() => { window.location.href = href; }, 400);
      }
    });
  });
});
