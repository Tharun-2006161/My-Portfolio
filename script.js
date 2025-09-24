function createTypingEffect() {
  const text = 'Full-Stack Developer';
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const cursor = typingElement.querySelector('.typing-cursor');
  let i = 0;

  typingElement.textContent = '';
  typingElement.appendChild(cursor);

  function typeWriter() {
    if (i < text.length) {
      typingElement.insertBefore(
        document.createTextNode(text.charAt(i)),
        cursor
      );
      i++;
      setTimeout(typeWriter, 100);
    }
  }

  setTimeout(typeWriter, 1000);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
      });
    }
  });
});

function handleScroll() {
  const sections = document.querySelectorAll('section:not(.visible)');
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleScroll);

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.submit-btn');
    const originalText = btn.textContent;

    btn.textContent = 'Sending...';
    btn.style.background = '#666';

    setTimeout(() => {
      btn.textContent = 'Message Sent!';
      btn.style.background = '#4CAF50';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '#00d4ff';
        this.reset();
      }, 2000);
    }, 1000);
  });
}

window.addEventListener('load', function () {
  const skillCards = document.querySelectorAll('.skill-card');
  const projectCards = document.querySelectorAll('.project-card');

  skillCards.forEach((card, index) => {
    card.style.animation = `slideInFromLeft 0.6s ease-out ${index * 0.1}s both`;
  });

  projectCards.forEach((card, index) => {
    card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.2}s both`;
  });

  createTypingEffect();
});
