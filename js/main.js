
document.getElementById("year").textContent = String(new Date().getFullYear());

const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = form.nombre.value.trim();
  const email = form.email.value.trim();
  const mensaje = form.mensaje.value.trim();

  feedback.classList.remove("is-error");

  if (!nombre || !email || !mensaje) {
    feedback.textContent = "ERROR: completá todos los campos.";
    feedback.classList.add("is-error");
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    feedback.textContent = "ERROR: el email no parece válido.";
    feedback.classList.add("is-error");
    return;
  }

  feedback.textContent = `OK: señal recibida, ${nombre}. Gracias por escribir.`;
  form.reset();
});
