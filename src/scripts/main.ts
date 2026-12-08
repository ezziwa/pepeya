import { decodeEmail } from '../lib/email';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------
   Header state
   --------------------------------------------------------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const backToTop = document.querySelector<HTMLButtonElement>('[data-back-to-top]');

function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  if (backToTop) backToTop.hidden = y < 700;
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
});

/* ---------------------------------------------------------
   Dialogs
   --------------------------------------------------------- */
const navDialog = document.querySelector<HTMLDialogElement>('[data-nav-dialog]');
const contactDialog = document.querySelector<HTMLDialogElement>('[data-contact-dialog]');
const galleryDialog = document.querySelector<HTMLDialogElement>('[data-gallery-dialog]');

function syncScrollLock() {
  const open = Boolean(navDialog?.open || contactDialog?.open || galleryDialog?.open);
  document.documentElement.classList.toggle('has-dialog', open);
}

function openNav() {
  if (!navDialog) return;
  if (!navDialog.open) navDialog.showModal();
  syncScrollLock();
}

function closeNav() {
  if (navDialog?.open) navDialog.close();
  syncScrollLock();
}

document.querySelector('[data-nav-open]')?.addEventListener('click', openNav);
document.querySelector('[data-nav-close]')?.addEventListener('click', closeNav);
document.querySelectorAll('[data-nav-link], [data-nav-close-link]').forEach((link) => {
  link.addEventListener('click', closeNav);
});
navDialog?.addEventListener('click', (event) => {
  if (event.target === navDialog) closeNav();
});
navDialog?.addEventListener('close', syncScrollLock);

/* ---------------------------------------------------------
   Contact dialog
   --------------------------------------------------------- */
const contactForm = contactDialog?.querySelector<HTMLFormElement>('[data-contact-form]');
const interestSelect = contactDialog?.querySelector<HTMLSelectElement>('[data-interest]');
const subjectField = contactDialog?.querySelector<HTMLInputElement>('[data-subject]');
const formStatus = contactDialog?.querySelector<HTMLElement>('[data-form-status]');
const submitButton = contactDialog?.querySelector<HTMLButtonElement>('[data-submit]');
const submitLabel = contactDialog?.querySelector<HTMLElement>('[data-submit-label]');
const successPanel = contactDialog?.querySelector<HTMLElement>('[data-success]');

function openContact(context: string, interest: string) {
  if (!contactDialog) return;
  if (navDialog?.open) navDialog.close();

  if (successPanel) successPanel.hidden = true;
  if (contactForm) {
    contactForm.hidden = false;
    if (contactForm.dataset.sent === 'true') {
      contactForm.reset();
      contactForm.dataset.sent = 'false';
    }
  }
  if (formStatus) formStatus.textContent = '';

  if (subjectField) {
    subjectField.value = context ? `Website enquiry — ${context}` : 'Website enquiry';
  }
  if (interestSelect && interest) {
    const match = Array.from(interestSelect.options).find((option) => option.value === interest);
    if (match) interestSelect.value = interest;
  }

  if (!contactDialog.open) contactDialog.showModal();
  syncScrollLock();

  window.setTimeout(() => {
    if (!contactDialog.open) return;
    const firstField = contactForm?.querySelector<HTMLElement>('input, select, textarea');
    firstField?.focus();
  }, 80);
}

function closeContact() {
  if (contactDialog?.open) contactDialog.close();
  syncScrollLock();
}

document.querySelectorAll<HTMLElement>('[data-contact]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openContact(trigger.dataset.contactContext ?? '', trigger.dataset.contactType ?? '');
  });
});

document.querySelector('[data-contact-close]')?.addEventListener('click', closeContact);
contactDialog?.addEventListener('click', (event) => {
  if (event.target === contactDialog) closeContact();
});
contactDialog?.addEventListener('close', syncScrollLock);

/* ---------------------------------------------------------
   Protected email links — decode on click
   --------------------------------------------------------- */
document.querySelectorAll<HTMLAnchorElement>('a.email-link[data-email]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const email = decodeEmail(link.dataset.email ?? '');
    if (email) window.location.href = `mailto:${email}`;
  });
});

/* ---------------------------------------------------------
   Contact form — Web3Forms with mailto fallback
   --------------------------------------------------------- */
function setSubmitting(isSubmitting: boolean) {
  if (submitButton) submitButton.disabled = isSubmitting;
  if (submitLabel) submitLabel.textContent = isSubmitting ? 'Sending…' : 'Send enquiry';
}

function showSuccess() {
  if (!contactForm || !successPanel) return;
  contactForm.dataset.sent = 'true';
  contactForm.hidden = true;
  successPanel.hidden = false;
  successPanel.setAttribute('tabindex', '-1');
  successPanel.focus();
}

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);
  if (data.get('botcheck')) {
    showSuccess();
    return;
  }

  const endpoint = contactForm.action;
  const fallbackEmail = decodeEmail(contactForm.dataset.email ?? '');
  const bookingsKey = (contactForm.dataset.bookingsKey ?? '').trim();
  const interest = String(data.get('interest') ?? '');
  let accessKey = contactForm.dataset.key ?? '';
  if (bookingsKey && interest === 'Bookings / reservations') accessKey = bookingsKey;

  if (!accessKey) {
    const lines = [
      `Name: ${data.get('name') ?? ''}`,
      `Email: ${data.get('email') ?? ''}`,
      `Phone: ${data.get('phone') ?? ''}`,
      `Interest: ${data.get('interest') ?? ''}`,
      '',
      String(data.get('message') ?? ''),
    ];
    const subject = String(data.get('subject') ?? 'Website enquiry');
    window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    if (formStatus) formStatus.textContent = 'Opening your email app…';
    return;
  }

  setSubmitting(true);
  if (formStatus) formStatus.textContent = '';

  try {
    const payload: Record<string, unknown> = Object.fromEntries(data.entries());
    payload.access_key = accessKey;
    const response = await fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    });

    let result: { success?: boolean; message?: string } | null = null;
    try {
      result = (await response.json()) as { success?: boolean; message?: string };
    } catch {
      result = null;
    }

    if (response.ok && result?.success) {
      showSuccess();
      return;
    }

    if (formStatus) {
      formStatus.textContent =
        result?.message || `Something went wrong. Please email ${fallbackEmail} instead.`;
    }
  } catch {
    if (formStatus) {
      formStatus.textContent = `We could not send that just now. Please email ${fallbackEmail} or try again.`;
    }
  } finally {
    setSubmitting(false);
  }
});

contactDialog?.querySelector<HTMLButtonElement>('[data-success-reset]')?.addEventListener('click', () => {
  if (successPanel) successPanel.hidden = true;
  if (contactForm) {
    contactForm.dataset.sent = 'false';
    contactForm.hidden = false;
    contactForm.reset();
  }
  const firstField = contactForm?.querySelector<HTMLElement>('input, select, textarea');
  firstField?.focus();
});

/* ---------------------------------------------------------
   Gallery lightbox
   --------------------------------------------------------- */
type GalleryItem = { src: string; alt: string };
const galleryDataEl = document.querySelector<HTMLScriptElement>('[data-gallery-data]');
const galleryImage = galleryDialog?.querySelector<HTMLImageElement>('[data-gallery-image]');
const galleryCount = galleryDialog?.querySelector<HTMLElement>('[data-gallery-count]');
const galleryItems: GalleryItem[] = galleryDataEl
  ? (JSON.parse(galleryDataEl.textContent ?? '[]') as GalleryItem[])
  : [];
let galleryIndex = 0;

function showGalleryImage() {
  if (!galleryImage || !galleryCount || !galleryItems.length) return;
  const item = galleryItems[galleryIndex];
  if (!item) return;
  galleryImage.src = item.src;
  galleryImage.alt = item.alt;
  galleryCount.textContent = `${galleryIndex + 1} / ${galleryItems.length}`;
}

function openGallery(index: number) {
  if (!galleryDialog) return;
  if (navDialog?.open) navDialog.close();
  if (contactDialog?.open) contactDialog.close();
  galleryIndex = index;
  showGalleryImage();
  if (!galleryDialog.open) galleryDialog.showModal();
  syncScrollLock();
}

function closeGallery() {
  if (galleryDialog?.open) galleryDialog.close();
  syncScrollLock();
}

document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]').forEach((button) => {
  button.addEventListener('click', () => openGallery(Number(button.dataset.index ?? 0)));
});
galleryDialog?.querySelector('[data-gallery-close]')?.addEventListener('click', closeGallery);
galleryDialog?.querySelector('[data-gallery-prev]')?.addEventListener('click', () => {
  if (!galleryItems.length) return;
  galleryIndex = (galleryIndex - 1 + galleryItems.length) % galleryItems.length;
  showGalleryImage();
});
galleryDialog?.querySelector('[data-gallery-next]')?.addEventListener('click', () => {
  if (!galleryItems.length) return;
  galleryIndex = (galleryIndex + 1) % galleryItems.length;
  showGalleryImage();
});
galleryDialog?.addEventListener('click', (event) => {
  if (event.target === galleryDialog) closeGallery();
});
galleryDialog?.addEventListener('close', syncScrollLock);
galleryDialog?.addEventListener('keydown', (event) => {
  if (!galleryDialog.open || !galleryItems.length) return;
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    galleryIndex = (galleryIndex - 1 + galleryItems.length) % galleryItems.length;
    showGalleryImage();
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    galleryIndex = (galleryIndex + 1) % galleryItems.length;
    showGalleryImage();
  }
});

/* Gallery horizontal scroll controls */
const galleryScroller = document.querySelector<HTMLElement>('[data-gallery-scroller]');
function scrollGallery(direction: number) {
  if (!galleryScroller) return;
  const distance = Math.round(galleryScroller.clientWidth * 0.85);
  galleryScroller.scrollBy({
    left: direction * distance,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}
document.querySelector('[data-gallery-scroll-prev]')?.addEventListener('click', () => scrollGallery(-1));
document.querySelector('[data-gallery-scroll-next]')?.addEventListener('click', () => scrollGallery(1));

/* ---------------------------------------------------------
   Scroll reveals
   --------------------------------------------------------- */
const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if (!prefersReduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
