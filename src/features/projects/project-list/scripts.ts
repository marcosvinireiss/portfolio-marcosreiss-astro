// src/features/projects/scripts.ts

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function initCatalog(root: HTMLElement): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  const form = root.querySelector<HTMLFormElement>("[data-project-filters]");
  const search = root.querySelector<HTMLInputElement>("[data-project-search]");
  const categorySelect = root.querySelector<HTMLSelectElement>(
    "[data-project-category-select]",
  );
  const categoryButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-category-btn]"),
  );
  const clearButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-project-clear]"),
  );
  const count = root.querySelector<HTMLElement>("[data-project-count]");
  const status = root.querySelector<HTMLElement>("[data-project-status]");
  const empty = root.querySelector<HTMLElement>("[data-project-empty]");

  if (!form || !search) return () => controller.abort();

  const items = Array.from(
    root.querySelectorAll<HTMLElement>("[data-project-item]"),
  ).map((element) => ({
    element,
    category: element.dataset.category ?? "",
    search: normalize(element.dataset.search ?? ""),
  }));

  let activeCategory = "all";
  let timer: number | undefined;

  const syncCategoryControls = () => {
    if (categorySelect) {
      categorySelect.value = activeCategory;
    }

    categoryButtons.forEach((btn) => {
      const isSelected = btn.dataset.categoryBtn === activeCategory;
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  };

  const updateUrl = () => {
    const url = new URL(window.location.href);

    if (search.value.trim()) url.searchParams.set("q", search.value.trim());
    else url.searchParams.delete("q");

    if (activeCategory !== "all") {
      url.searchParams.set("category", activeCategory);
    } else {
      url.searchParams.delete("category");
    }

    window.history.replaceState(window.history.state, "", url);
  };

  const apply = (syncUrl: boolean, announce: boolean) => {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let visible = 0;

    items.forEach((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesSearch = terms.every((term) => item.search.includes(term));
      const matches = matchesCategory && matchesSearch;

      item.element.hidden = !matches;
      if (matches) visible++;
    });

    const isFiltered = Boolean(search.value.trim()) || activeCategory !== "all";
    const singular = isFiltered
      ? (root.dataset.resultSingular ?? "")
      : (root.dataset.initialSingular ?? "");
    const plural = isFiltered
      ? (root.dataset.resultPlural ?? "")
      : (root.dataset.initialPlural ?? "");

    const label = visible === 1 ? singular : plural;

    if (count) {
      count.innerHTML = `<strong class="font-semibold text-foreground">${visible}</strong> ${label}`;
    }

    if (empty) empty.hidden = visible > 0;

    clearButtons.forEach((btn) => {
      btn.hidden = !isFiltered;
    });

    if (status && announce) status.textContent = `${visible} ${label}`;
    if (syncUrl) updateUrl();
  };

  const restore = () => {
    if (timer !== undefined) window.clearTimeout(timer);

    const params = new URL(window.location.href).searchParams;
    search.value = params.get("q") ?? "";

    const requestedCategory = params.get("category") ?? "all";
    const validFromButtons =
      categoryButtons.length === 0 ||
      categoryButtons.some(
        (btn) => btn.dataset.categoryBtn === requestedCategory,
      );
    const validFromSelect =
      !categorySelect ||
      Array.from(categorySelect.options).some(
        (opt) => opt.value === requestedCategory,
      );

    activeCategory =
      validFromButtons && validFromSelect ? requestedCategory : "all";
    syncCategoryControls();
    apply(false, false);
  };

  search.addEventListener(
    "input",
    () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => apply(true, true), 180);
    },
    { signal },
  );

  categorySelect?.addEventListener(
    "change",
    () => {
      activeCategory = categorySelect.value || "all";
      syncCategoryControls();
      apply(true, true);
    },
    { signal },
  );

  categoryButtons.forEach((btn) => {
    btn.addEventListener(
      "click",
      () => {
        activeCategory = btn.dataset.categoryBtn ?? "all";
        syncCategoryControls();
        apply(true, true);
      },
      { signal },
    );
  });

  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      if (timer !== undefined) window.clearTimeout(timer);
      apply(true, true);
    },
    { signal },
  );

  clearButtons.forEach((btn) => {
    btn.addEventListener(
      "click",
      () => {
        if (timer !== undefined) window.clearTimeout(timer);
        search.value = "";
        activeCategory = "all";
        syncCategoryControls();
        apply(true, true);
        search.focus();
      },
      { signal },
    );
  });

  window.addEventListener("popstate", restore, { signal });

  restore();
  form.hidden = false;

  return () => {
    controller.abort();
    if (timer !== undefined) window.clearTimeout(timer);
  };
}

let cleanups: Array<() => void> = [];

function destroyCatalogs() {
  cleanups.forEach((cleanup) => cleanup());
  cleanups = [];
}

function initCatalogs() {
  destroyCatalogs();

  document
    .querySelectorAll<HTMLElement>("[data-projects-catalog]")
    .forEach((root) => cleanups.push(initCatalog(root)));
}

initCatalogs();

document.addEventListener("astro:page-load", initCatalogs);
document.addEventListener("astro:before-swap", destroyCatalogs);

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    destroyCatalogs();
    document.removeEventListener("astro:page-load", initCatalogs);
    document.removeEventListener("astro:before-swap", destroyCatalogs);
  });
}
