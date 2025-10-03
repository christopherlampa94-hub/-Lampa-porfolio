
document.querySelectorAll('.nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


const form = document.querySelector('#contact form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const number = form.querySelector('input[type="number"]').value.trim();

  if (!name || !email || !number) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  alert(`Thanks, ${name}! Your message has been sent successfully.`);
  form.reset(); 
});
