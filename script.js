// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
  htmlElement.classList.add('dark');
} else {
  htmlElement.classList.remove('dark');
}

themeToggleBtn.addEventListener('click', () => {
  htmlElement.classList.toggle('dark');
  const isDark = htmlElement.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Project Filtering Logic
const filterButtons = document.querySelectorAll('.project-filter-btn');
const projectCards = document.querySelectorAll('#projects-grid > div');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'flex';
        card.classList.add('animate-fade-in');
      } else {
        card.style.display = 'none';
        card.classList.remove('animate-fade-in');
      }
    });
  });
});


// Lightbox Modal Functions
function openLightbox(src, caption) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const captionElem = document.getElementById('lightbox-caption');

  img.src = src;
  captionElem.textContent = caption || '';
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('lightbox-modal').addEventListener('click', (e) => {
  if (e.target.id === 'lightbox-modal') {
    closeLightbox();
  }
});

// In-Page View-Only Document Viewer (Toolbar & Download Options Hidden)
function openDocViewer(pdfUrl, title) {
  const modal = document.getElementById('doc-modal');
  const iframe = document.getElementById('doc-iframe');
  const titleElem = document.getElementById('doc-title');
  const reqBtn = document.getElementById('req-full-btn');

  // #toolbar=0&navpanes=0 hides the browser's PDF download and printing toolbar
  iframe.src = pdfUrl + '#toolbar=0&navpanes=0&scrollbar=1';
  titleElem.textContent = title || 'Document Preview';

  if (reqBtn) {
    if (pdfUrl.includes('Resume')) {
      reqBtn.style.display = 'none';
    } else {
      reqBtn.style.display = 'inline-flex';
      reqBtn.href = `mailto:chhabilawork28@gmail.com?subject=Request%20for%20Full%20Study:%20${encodeURIComponent(title)}&body=Hi%20Chhabila,%0A%0AI%20am%20interested%20in%20reviewing%20the%20complete%20research%20report%20for:%20${encodeURIComponent(title)}.%0A%0ARegards,`;
    }
  }

  modal.classList.add('opacity-100', 'pointer-events-auto');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  document.body.style.overflow = 'hidden';
}

function openHtmlViewer(htmlUrl, title) {
  const modal = document.getElementById('doc-modal');
  const iframe = document.getElementById('doc-iframe');
  const titleElem = document.getElementById('doc-title');
  const reqBtn = document.getElementById('req-full-btn');

  iframe.src = htmlUrl;
  titleElem.textContent = title || 'Interactive HTML Work';

  if (reqBtn) {
    reqBtn.style.display = 'none';
  }

  modal.classList.add('opacity-100', 'pointer-events-auto');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  document.body.style.overflow = 'hidden';
}

function closeDocViewer() {
  const modal = document.getElementById('doc-modal');
  const iframe = document.getElementById('doc-iframe');
  iframe.src = '';
  modal.classList.remove('opacity-100', 'pointer-events-auto');
  modal.classList.add('opacity-0', 'pointer-events-none');
  document.body.style.overflow = '';
}

const docModalElem = document.getElementById('doc-modal');
if (docModalElem) {
  docModalElem.addEventListener('click', (e) => {
    if (e.target.id === 'doc-modal') {
      closeDocViewer();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeDocViewer();
  }
});

// Copy to Clipboard with Toast Notification
function copyToClipboard(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById('toast-notification');
    const toastText = document.getElementById('toast-text');
    toastText.textContent = message || 'Copied to clipboard!';
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  });
}

// Contact Form Handler (Live Email Delivery via FormSubmit)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const topic = document.getElementById('topic').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    showFormStatus('Please complete all required fields.', 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = `
    <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
    </svg>
    <span>Sending message...</span>
  `;

  try {
    const response = await fetch('https://formsubmit.co/ajax/chhabilawork28@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        _replyto: email,
        _subject: `[chhabila.com] ${topic} — from ${name}`,
        topic: topic,
        message: message,
        _template: 'table'
      })
    });

    const data = await response.json();

    if (response.ok && (data.success === 'true' || data.success === true)) {
      showFormStatus(
        `Thank you, ${name}! Your message regarding "${topic}" has been sent directly to Chhabila. I will reply to ${email} soon.`,
        'success'
      );
      contactForm.reset();
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    showFormStatus(
      'Could not send right now. Please email chhabilawork28@gmail.com directly.',
      'error'
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <i data-lucide="send" class="w-4 h-4"></i>
      <span>Send Message</span>
    `;
    lucide.createIcons();
  }
});

function showFormStatus(msg, type) {
  formStatus.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-800', 'dark:bg-emerald-950/70', 'dark:text-emerald-300', 'bg-rose-100', 'text-rose-800', 'dark:bg-rose-950/70', 'dark:text-rose-300');

  if (type === 'success') {
    formStatus.classList.add('bg-emerald-100', 'text-emerald-800', 'dark:bg-emerald-950/70', 'dark:text-emerald-300', 'border', 'border-emerald-200', 'dark:border-emerald-800');
  } else {
    formStatus.classList.add('bg-rose-100', 'text-rose-800', 'dark:bg-rose-950/70', 'dark:text-rose-300', 'border', 'border-rose-200', 'dark:border-rose-800');
  }

  formStatus.textContent = msg;

  setTimeout(() => {
    formStatus.classList.add('hidden');
  }, 6000);
}

// Hero First-Look Scroll Transition (Smooth Parallax & Fade)
function initHeroScrollTransition() {
  const hero = document.getElementById('hero');
  const heroBg = document.getElementById('hero-bg');
  const heroContent = document.getElementById('hero-content');
  if (!hero || !heroBg || !heroContent) return;

  let ticking = false;
  function updateHeroOnScroll() {
    const scrollY = window.scrollY;
    const heroHeight = hero.offsetHeight || window.innerHeight;
    const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1);

    heroBg.style.transform = `translate3d(0, ${scrollY * 0.35}px, 0) scale(${1 + progress * 0.08})`;
    heroBg.style.opacity = String(Math.max(1 - progress * 0.9, 0.1));

    heroContent.style.transform = `translate3d(0, ${-progress * 36}px, 0)`;
    heroContent.style.opacity = String(Math.max(1 - progress * 1.25, 0));
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeroOnScroll);
      ticking = true;
    }
  }, { passive: true });
}

// Window load init
document.addEventListener('DOMContentLoaded', () => {
  initHeroScrollTransition();
  document.getElementById('year').textContent = new Date().getFullYear();
});
