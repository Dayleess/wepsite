document.addEventListener("DOMContentLoaded", () => {
    // Xizmat tanlash sahifasida ishlaydi
    const cards = document.querySelectorAll(".card");
    if (cards.length) {
      cards.forEach(card => {
        card.addEventListener("click", () => {
          const service = card.getAttribute("data-service");
          localStorage.setItem("selectedService", service);
          window.location.href = "register.html";
        });
      });
    }
  
    // Ro‘yxatdan o‘tish sahifasida ishlaydi
    const service = localStorage.getItem("selectedService");
    const serviceName = document.getElementById("service-name");
    const serviceIcon = document.getElementById("service-icon");
  
    if (serviceName && serviceIcon) {
      const icons = {
        "1xbet": "fa-solid fa-dice",
        "melbet": "fa-solid fa-coins",
        "telegram": "fa-brands fa-telegram",
        "youtube": "fa-brands fa-youtube",
        "instagram": "fa-brands fa-instagram",
        "google": "fa-brands fa-google",
        "chrome": "fa-brands fa-chrome"
      };
      serviceName.textContent = service ? service.charAt(0).toUpperCase() + service.slice(1) : "Xizmat";
      serviceIcon.className = icons[service] || "fa-solid fa-star";
    }
  
    // Forma submit qilinganda
    const form = document.getElementById("registerForm");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;
  
        if (password !== confirm) {
          alert("Parollar bir xil emas!");
          return;
        }
  
        alert(`Siz ${service} xizmatiga muvaffaqiyatli ro‘yxatdan o‘tdingiz!`);
        form.reset();
        localStorage.removeItem("selectedService");
        window.location.href = "index.html";
      });
    }
  });  