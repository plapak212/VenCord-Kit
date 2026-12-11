(function () {
  const config = window.SITE_CONFIG || { links: {}, downloads: [] };

  // Bind configurable top & hero links
  const linkMap = {
    "btn-support": config.links?.supportServer,
    "nav-support": config.links?.supportServer,
    "btn-github": config.links?.github,
    "nav-plugins": config.links?.plugins,
    "nav-cloud": config.links?.cloud
  };

  Object.entries(linkMap).forEach(([id, href]) => {
    const el = document.getElementById(id);
    if (el && href) {
      el.setAttribute("href", href);
      if (href.startsWith("http://") || href.startsWith("https://")) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    }
  });

  // Download Modal Logic
  const modal = document.getElementById("download-modal");
  const closeBtn = document.getElementById("close-download-modal");
  const listEl = document.getElementById("download-list");
  const openers = document.querySelectorAll("[data-open-download]");

  function renderDownloads() {
    if (!listEl) return;
    listEl.innerHTML = "";

    const items = Array.isArray(config.downloads) ? config.downloads : [];
    if (items.length === 0) {
      listEl.innerHTML =
        '<p class="download-desc">No download files configured yet. Add items in <code>downloads.js</code>.</p>';
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "download-item";

      const info = document.createElement("div");
      info.className = "download-info";

      const nameRow = document.createElement("div");
      nameRow.className = "download-name-row";

      const name = document.createElement("span");
      name.className = "download-name";
      name.textContent = item.name || "Download File";
      nameRow.appendChild(name);

      if (item.platform) {
        const badge = document.createElement("span");
        badge.className = "download-badge";
        badge.textContent = item.platform;
        nameRow.appendChild(badge);
      }

      const metaParts = [item.version, item.size].filter(Boolean);
      if (metaParts.length > 0) {
        const meta = document.createElement("span");
        meta.className = "download-meta";
        meta.textContent = metaParts.join(" • ");
        nameRow.appendChild(meta);
      }

      info.appendChild(nameRow);

      if (item.description) {
        const desc = document.createElement("p");
        desc.className = "download-desc";
        desc.textContent = item.description;
        info.appendChild(desc);
      }

      const action = document.createElement("a");
      action.className = `btn download-btn ${item.primary ? "btn-primary" : "btn-secondary"}`;
      action.href = item.url || "#";
      action.textContent = "Download";

      if (item.external) {
        action.target = "_blank";
        action.rel = "noopener noreferrer";
      } else {
        action.setAttribute("download", item.filename || "");
      }

      card.appendChild(info);
      card.appendChild(action);
      listEl.appendChild(card);
    });
  }

  function openModal(e) {
    if (e) e.preventDefault();
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  openers.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  renderDownloads();
})();
