// Aktivni link u navigaciji
const navLinks = document.querySelectorAll('.nav-links a');
const currentPage = window.location.pathname.split('/').pop();
navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

// Kontakt forma validacija (samo na contact.html)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valid = true;
    [name, email, message].forEach(input => {
      input.style.borderColor = '#dbeafe';
    });
    if (!name.value.trim()) {
      name.style.borderColor = 'red';
      valid = false;
    }
    if (!email.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
      email.style.borderColor = 'red';
      valid = false;
    }
    if (!message.value.trim()) {
      message.style.borderColor = 'red';
      valid = false;
    }
    if (!valid) {
      e.preventDefault();
    }
  });
}

// Inicijalizacija kada se DOM učita
document.addEventListener('DOMContentLoaded', function() {
  // Osnovna inicijalizacija
});

// Sakrij preloader
window.addEventListener('load', function() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }
}); 