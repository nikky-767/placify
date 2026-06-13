// Initialize Lucide Icons
document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  
  if (mobileToggle && mobileMenu) {
    const menuIcon = mobileToggle.querySelector("i");
    
    mobileToggle.addEventListener("click", () => {
      const isVisible = mobileMenu.style.display === "block";
      mobileMenu.style.display = isVisible ? "none" : "block";
      
      // Update menu icon
      if (menuIcon && typeof lucide !== 'undefined') {
        if (isVisible) {
          menuIcon.setAttribute("data-lucide", "menu");
        } else {
          menuIcon.setAttribute("data-lucide", "x");
        }
        lucide.createIcons();
      }
    });
  }
  
  // Back to Top Button
  const backToTopBtn = document.getElementById("back-to-top-btn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
  
  // Setup highlight of active link in navbar dynamically if not set
  const currentPath = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav-links a");
  
  if (currentPath) {
    navLinks.forEach(link => {
      const linkPath = link.getAttribute("href");
      if (linkPath === currentPath) {
        link.classList.add("active");
      } else if (currentPath === "" && linkPath === "index.html") {
        link.classList.add("active");
      }
    });
  }
});
