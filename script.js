const form = document.getElementById('contact-form');
const responseText = document.getElementById('form-response');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    responseText.textContent = 'Please complete all fields before sending.';
    return;
  }

  responseText.textContent = 'Thanks, Musa! Your message looks great — I will respond soon.';
  form.reset();
});
