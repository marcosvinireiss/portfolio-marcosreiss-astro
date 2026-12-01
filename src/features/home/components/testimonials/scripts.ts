// src/features/home/components/testimonials/scripts.ts

function initTestimonials(root: HTMLElement): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  const slides = Array.from(
    root.querySelectorAll<HTMLElement>("[data-testimonial]"),
  );

  const browser = root.querySelector<HTMLElement>("[data-testimonial-browser]");

  const previous = root.querySelector<HTMLButtonElement>(
    "[data-testimonial-previous]",
  );

  const next = root.querySelector<HTMLButtonElement>("[data-testimonial-next]");

  const position = root.querySelector<HTMLElement>(
    "[data-testimonial-position]",
  );

  const status = root.querySelector<HTMLElement>("[data-testimonial-status]");

  if (slides.length <= 1 || !browser) {
    return () => controller.abort();
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let activeIndex = 0;
  let animationTimer: number | undefined;

  const updateControls = () => {
    if (previous) previous.disabled = activeIndex === 0;
    if (next) next.disabled = activeIndex === slides.length - 1;

    if (position) {
      position.textContent = String(activeIndex + 1).padStart(2, "0");
    }
  };

  const show = (
    index: number,
    options: {
      animate?: boolean;
      announce?: boolean;
    } = {},
  ) => {
    if (index < 0 || index >= slides.length) return;

    if (animationTimer !== undefined) {
      window.clearTimeout(animationTimer);
    }

    const changed = index !== activeIndex;
    activeIndex = index;

    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== index;
      slide.classList.remove("is-entering");
    });

    const active = slides[index];

    updateControls();

    if (options.animate && changed && !reducedMotion.matches) {
      active.classList.add("is-entering");

      animationTimer = window.setTimeout(() => {
        active.classList.remove("is-entering");
      }, 350);
    }

    if (options.announce && status) {
      status.textContent =
        `${root.dataset.announcementLabel ?? ""} ` +
        `${index + 1} ${root.dataset.positionWord ?? ""} ` +
        `${slides.length}: ${active.dataset.author ?? ""}`;
    }
  };

  previous?.addEventListener(
    "click",
    () => {
      show(activeIndex - 1, {
        animate: true,
        announce: true,
      });
    },
    { signal },
  );

  next?.addEventListener(
    "click",
    () => {
      show(activeIndex + 1, {
        animate: true,
        announce: true,
      });
    },
    { signal },
  );

  root.dataset.testimonialsReady = "";
  browser.hidden = false;

  show(0);

  return () => {
    controller.abort();

    if (animationTimer !== undefined) {
      window.clearTimeout(animationTimer);
    }

    slides.forEach((slide) => {
      slide.hidden = false;
      slide.classList.remove("is-entering");
    });

    browser.hidden = true;

    if (status) status.textContent = "";

    delete root.dataset.testimonialsReady;
  };
}

let cleanups: Array<() => void> = [];

function destroyTestimonials() {
  cleanups.forEach((cleanup) => cleanup());
  cleanups = [];
}

function initAllTestimonials() {
  destroyTestimonials();

  document
    .querySelectorAll<HTMLElement>("[data-testimonials]")
    .forEach((root) => {
      cleanups.push(initTestimonials(root));
    });
}

initAllTestimonials();

document.addEventListener("astro:page-load", initAllTestimonials);
document.addEventListener("astro:before-swap", destroyTestimonials);

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    destroyTestimonials();

    document.removeEventListener("astro:page-load", initAllTestimonials);
    document.removeEventListener("astro:before-swap", destroyTestimonials);
  });
}
