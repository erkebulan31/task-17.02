const btn = document.getElementById("themeBtn");

if (btn) {
  if (document.body.classList.contains("light")) {
    btn.textContent = "🌙";
  } else {
    btn.textContent = "☀";
  }

  btn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      btn.textContent = "🌙"; 
    } else {
      btn.textContent = "🔆"; 
    }
  });
}

const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

if (form && message) {
  form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    message.textContent = "Message sent successfully!";
    message.classList.add("show");
    form.reset();
  });
}
