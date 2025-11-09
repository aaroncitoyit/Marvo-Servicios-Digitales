// Inicializar AOS
AOS.init({
  duration: 800,
  once: true,
  disable: 'mobile'
});

// Menú móvil
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

function toggleMenu() {
  mobileMenu.classList.toggle('hidden');
  mobileMenuButton.classList.toggle('open');
}
function closeMenu() {
  mobileMenu.classList.add('hidden');
  mobileMenuButton.classList.remove('open');
}
mobileMenuButton.addEventListener('click', toggleMenu);

// ---------- FORMULARIO EMAILJS ----------
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

// Configura EmailJS con tu Public Key
emailjs.init("TU_PUBLIC_KEY_AQUI"); 
// 🔹 Reemplaza TU_PUBLIC_KEY_AQUI con tu clave pública de EmailJS

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    formMessage.classList.remove('hidden', 'bg-green-500/20', 'bg-red-500/20', 'text-green-300', 'text-red-300');
    formMessage.textContent = 'Enviando mensaje...';
    formMessage.classList.remove('hidden');

    const templateParams = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      message: document.getElementById('message').value,
    };

    emailjs.send('TU_SERVICE_ID', 'TU_TEMPLATE_ID', templateParams)
      .then(() => {
        formMessage.classList.add('bg-green-500/20', 'text-green-300');
        formMessage.textContent = '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.';
        contactForm.reset();
      })
      .catch((error) => {
        console.error('Error al enviar el correo:', error);
        formMessage.classList.add('bg-red-500/20', 'text-red-300');
        formMessage.textContent = 'Error al enviar el mensaje. Inténtalo de nuevo.';
      });
  });
}
