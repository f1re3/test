// Rok w stopce
document.getElementById('year').textContent = new Date().getFullYear();

// Menu mobilne
const menuBtn = document.querySelector('.menu-btn');
const links = document.querySelector('.links');
menuBtn.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
);

// Formularz kontaktowy
const form = document.getElementById('form');
const msg = document.getElementById('msg');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.imie.value.trim();
    msg.textContent = `Dziękuję, ${name}! Wiadomość została wysłana.`;
    form.reset();
    setTimeout(() => (msg.textContent = ''), 4000);
});
