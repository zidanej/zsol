/* ==================================================================
   ZSOL
   Main script

   The site's interactivity is small enough to live in one file.
   Split into eight labeled blocks below.
=================================================================== */

/* ------------------------------------------------------------------
   FORM CONFIG — your Formspree endpoint
------------------------------------------------------------------- */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqpzgpzw";

/* ------------------------------------------------------------------
   Toast notification — floating message that never shifts the page
   layout. Used by the contact form below for success/error feedback.
------------------------------------------------------------------- */
function zShowToast(type, message) {
  let toast = document.getElementById('zToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'zToast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = 'z-toast ' + type + ' show';

  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------
     1. Mobile navigation toggle
  ---------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----------------------------------------------------------------
     2. Hero heading — split into words for a staggered entrance,
     plus a subtle spotlight that follows the cursor.
  ---------------------------------------------------------------- */
  const heroHeading = document.querySelector('.hero h1');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroHeading && !reduceMotion) {
    // Wrap each word (preserving the "straight line." <span class="hl">) in
    // its own inline-block span so each can animate in with its own delay.
    const wrapWords = (node) => {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          child.textContent.split(' ').forEach((word, i, arr) => {
            if (word === '') return;
            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = word;
            frag.appendChild(span);
            if (i < arr.length - 1) frag.appendChild(document.createTextNode('\u00A0'));
          });
        } else if (child.nodeName === 'BR') {
          frag.appendChild(child.cloneNode());
        } else if (child.nodeName === 'SPAN') {
          const span = document.createElement('span');
          span.className = 'word ' + child.className;
          span.textContent = child.textContent;
          frag.appendChild(span);
        }
      });
      node.textContent = '';
      node.appendChild(frag);
    };

    wrapWords(heroHeading);

    const words = heroHeading.querySelectorAll('.word');
    requestAnimationFrame(() => {
      words.forEach((word, i) => {
        setTimeout(() => word.classList.add('in'), i * 70);
      });
    });
  } else if (heroHeading) {
    // Reduced motion: show immediately, no word wrapping needed
    heroHeading.style.opacity = '1';
  }

  /* ----------------------------------------------------------------
     3. Global cursor glow — soft gold light following the cursor
     across the whole page. Skipped for touch devices and reduced
     motion (both interaction and battery considerations).
  ---------------------------------------------------------------- */
  const glow = document.getElementById('cursorGlow');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (glow && isFinePointer && !reduceMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.classList.add('active');
    });

    document.addEventListener('mouseleave', () => glow.classList.remove('active'));

    // Smooth "lerp" follow instead of snapping straight to the cursor
    const animateGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glow.style.transform = `translate(${currentX}px, ${currentY}px)`;
      requestAnimationFrame(animateGlow);
    };
    requestAnimationFrame(animateGlow);
  }

  /* ----------------------------------------------------------------
     4. 3D tilt — services, portfolio, and testimonial cards gently
     rotate toward the cursor, with a matching depth shadow.
  ---------------------------------------------------------------- */
  const tiltCards = document.querySelectorAll('.tilt');

  if (tiltCards.length && isFinePointer && !reduceMotion) {
    const maxTilt = 7; // degrees — kept subtle and professional, not gimmicky

    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;  // 0 to 1
        const py = (e.clientY - rect.top) / rect.height;  // 0 to 1

        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;

        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;

        // Shadow leans away from the cursor for a physically believable depth cue
        const shadowX = (px - 0.5) * -16;
        const shadowY = (py - 0.5) * -16;
        card.style.boxShadow = `${shadowX}px ${shadowY}px 32px -18px rgba(242,183,5,0.22)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        card.style.boxShadow = '';
      });
    });
  }

  /* ----------------------------------------------------------------
     5. Sticky nav — solid/blurred background once the page scrolls
  ---------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');

  if (header) {
    const updateHeader = () => {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ----------------------------------------------------------------
     6. Scroll-triggered reveal animation, staggered within each group
  ---------------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');

  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Stagger items that share a parent (e.g. cards in a grid)
          const siblings = Array.from(entry.target.parentElement.children)
            .filter((el) => el.classList.contains('reveal'));
          const index = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = Math.min(index * 60, 300) + 'ms';

          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    reveals.forEach((el) => io.observe(el));
  } else {
    // Fallback: no IntersectionObserver support — just show everything
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ----------------------------------------------------------------
     7. Hero "Z" path draw-in animation — draws once, then stops.
     No loop, no traveling light, no pulsing.
  ---------------------------------------------------------------- */
  const zzPath = document.getElementById('zzPath');

  if (zzPath) {
    const len = zzPath.getTotalLength();
    zzPath.style.strokeDasharray = len;
    zzPath.style.strokeDashoffset = len;

    if (reduceMotion) {
      zzPath.style.strokeDashoffset = '0';
    } else {
      requestAnimationFrame(() => {
        zzPath.style.transition = 'stroke-dashoffset 1.6s ease';
        zzPath.style.strokeDashoffset = '0';
      });
    }
  }

  /* ----------------------------------------------------------------
     8. Contact form — submits directly to Formspree via fetch.
     Form data is captured (new FormData(form)) BEFORE anything else
     happens, so a reset or a slow network can never cause an empty
     submission. Exactly one toast fires per real outcome.
  ---------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Snapshot the data right now, before anything else can touch the form
      const formData = new FormData(form);

      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });

        if (response.ok) {
          form.reset();
          zShowToast('success', "Thanks — your message has been sent. We'll follow up by email shortly.");
        } else {
          zShowToast('error', 'Something went wrong sending your message. Please try again or email us directly.');
        }
      } catch (err) {
        zShowToast('error', 'Something went wrong sending your message. Please try again or email us directly.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }

});
