/* Shared navigation and accessible project gallery. */
document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".menu-toggle"),
    nav = document.querySelector(".nav");
  if (button && nav) {
    button.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      }),
    );
  }
  const items = [...document.querySelectorAll(".gallery-item")];
  if (!items.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML =
    '<div class="lightbox-head"><span id="image-title"></span><button aria-label="Bild schließen" data-close>×</button></div><img alt=""><div class="lightbox-nav"><button data-prev>Vorheriges Bild</button><button data-next>Nächstes Bild</button></div>';
  dialog.setAttribute("aria-labelledby", "image-title");
  document.body.append(dialog);
  let group = [],
    selected = 0,
    openedBy;
  function show() {
    const item = group[selected],
      image = item.querySelector("img");
    dialog.querySelector("img").src = image.src;
    dialog.querySelector("img").alt = image.alt;
    dialog.querySelector("#image-title").textContent =
      item.querySelector("span").textContent +
      " (" +
      (selected + 1) +
      "/" +
      group.length +
      ")";
    dialog.querySelector("[data-prev]").disabled = selected === 0;
    dialog.querySelector("[data-next]").disabled =
      selected === group.length - 1;
  }
  items.forEach((item) =>
    item.addEventListener("click", () => {
      group = [...item.closest(".gallery").querySelectorAll(".gallery-item")];
      selected = group.indexOf(item);
      openedBy = item;
      show();
      dialog.showModal();
    }),
  );
  dialog.querySelector("[data-close]").onclick = () => dialog.close();
  dialog.querySelector("[data-prev]").onclick = () => {
    if (selected > 0) {
      selected--;
      show();
    }
  };
  dialog.querySelector("[data-next]").onclick = () => {
    if (selected < group.length - 1) {
      selected++;
      show();
    }
  };
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && selected > 0) {
      selected--;
      show();
    }
    if (e.key === "ArrowRight" && selected < group.length - 1) {
      selected++;
      show();
    }
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        dialog.close();
    }
  });
  dialog.addEventListener("close", () => openedBy?.focus());
});
