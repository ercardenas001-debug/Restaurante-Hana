// Filtros del menú
const menuFilterBtns = document.querySelectorAll(".menu-filters .filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

menuFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    menuFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    menuItems.forEach(item => {
      if (category === "all" || item.dataset.category === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Filtros de productos
const productFilterBtns = document.querySelectorAll(".product-filters .filter-btn");
const productItems = document.querySelectorAll(".product-item");

productFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    productFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    productItems.forEach(item => {
      if (category === "all" || item.dataset.category === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Menú de navegación móvil
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});