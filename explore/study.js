// Study chrome only. Switches the reviewed variant and the simulated viewport.
// Nothing in here ships with the website.

(function () {
  const body = document.body;
  const params = new URLSearchParams(location.search);

  // Width switch: full / 834 / 390
  const widths = body.dataset.widths || "full,834,390";
  const widthGroup = document.querySelector("[data-widths]");
  function setWidth(w) {
    body.dataset.w = w;
    if (widthGroup) {
      widthGroup.querySelectorAll("button").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.w === w));
      });
    }
    const url = new URL(location.href);
    url.searchParams.set("w", w);
    history.replaceState(null, "", url);
  }
  if (widthGroup) {
    widths.split(",").forEach((w) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.w = w;
      b.textContent = w === "full" ? "Desktop" : w + " px";
      b.addEventListener("click", () => setWidth(w));
      widthGroup.appendChild(b);
    });
  }

  // Variant tabs: one visible at a time.
  const variants = [...document.querySelectorAll(".variant")];
  const tabGroup = document.querySelector("[data-tabs]");
  function show(id, jump) {
    variants.forEach((v) => {
      v.hidden = v.id !== id;
    });
    if (tabGroup) {
      tabGroup.querySelectorAll("button").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.v === id));
      });
    }
    const url = new URL(location.href);
    url.searchParams.set("v", id);
    history.replaceState(null, "", url);
    if (jump) window.scrollTo({ top: 0 });
  }
  if (tabGroup) {
    variants.forEach((v) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.v = v.id;
      b.textContent = v.dataset.name || v.id;
      b.addEventListener("click", () => show(v.id, true));
      tabGroup.appendChild(b);
    });
  }

  const startWidth = params.get("w") || body.dataset.w || "full";
  setWidth(widths.split(",").includes(startWidth) ? startWidth : "full");
  const startVariant = params.get("v");
  show(variants.some((v) => v.id === startVariant) ? startVariant : variants[0].id);
})();
