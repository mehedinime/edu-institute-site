
// Current date & time + year in footer
function updateDateTime() {
  const now = new Date();
  const dt = now.toLocaleString();
  const year = now.getFullYear();
  document.getElementById('datetime').textContent = dt;
  document.getElementById('year').textContent = year;
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Contact form confirmation popup
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const ok = confirm('Do you want to submit the form?');
    if (ok) {
      alert('Thanks! Your message has been submitted.');
      contactForm.reset();
    } else {
      alert('Submission canceled.');
    }
  });
}

// FAQ toggles (custom JS collapsible)
document.querySelectorAll('.faq-item .faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    item.classList.toggle('open');
  });
});

// Activate nav link based on current page
(function() {
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (href === 'index.html' && path === '')) {
      a.classList.add('active');
    }
  });
})();
