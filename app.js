/**
 * Interatividade do catálogo boutique com fotos, modal de detalhes do protocolo,
 * seleção de planos, busca inteligente, abas e links WhatsApp — Ananda Estética e Saúde.
 */

(function () {
  "use strict";

  const CONFIG = window.ANANDA_CONFIG;
  const CATEGORIES = window.ANANDA_CATEGORIES || [];
  const QUICK_FILTERS = window.ANANDA_QUICK_FILTERS || [];
  const PROCEDURES = window.ANANDA_PROCEDURES || [];

  // Ícones oficiais Lucide (stroke-width 1.75)
  const ICONS = {
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    feather:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>',
    heartPulse:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
    shieldCheck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    info:
      '<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    whatsapp:
      '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  };

  // Estado da aplicação
  const state = {
    activeCategory: CATEGORIES[0] ? CATEGORIES[0].id : "facial",
    searchQuery: "",
    selectedOptions: {}, // { [procId]: optionIndex }
    modalProcId: null,
    lastTriggerEl: null,
  };

  // Elementos do DOM
  const els = {
    header: document.getElementById("topo"),
    menuToggle: document.getElementById("menuToggle"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    searchInput: document.getElementById("procedureSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    quickFilters: document.getElementById("quickFilters"),
    categoryTabs: document.getElementById("categoryTabs"),
    catalogStatus: document.getElementById("catalogStatus"),
    proceduresGrid: document.getElementById("proceduresGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyQueryText: document.getElementById("emptyQueryText"),
    resetSearchBtn: document.getElementById("resetSearchBtn"),
    modal: document.getElementById("protocolModal"),
    modalContent: document.getElementById("modalContent"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    currentYear: document.getElementById("currentYear"),
  };

  // Utilitários
  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[-/]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategoryById(id) {
    return CATEGORIES.find((c) => c.id === id);
  }

  function getProcedureById(id) {
    return PROCEDURES.find((p) => p.id === id);
  }

  function getSelectedOptionIndex(procId) {
    return typeof state.selectedOptions[procId] === "number" ? state.selectedOptions[procId] : 0;
  }

  // Gera URL do WhatsApp com mensagem personalizada do procedimento + opção selecionada
  function buildWhatsAppUrl(procedure, optionIndex) {
    const opts = procedure.options || [];
    const chosen = opts[optionIndex] || opts[0];
    let details = procedure.name;

    if (opts.length > 1 && chosen) {
      const groupPrefix = chosen.group ? `${chosen.group} — ` : "";
      details += ` (${groupPrefix}${chosen.label})`;
    }

    const message = `Olá! Gostaria de agendar o procedimento: ${details}. Poderia me informar os horários disponíveis?`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  // Índice de busca normalizado
  const searchIndex = new Map(
    PROCEDURES.map((proc) => {
      const optionText = (proc.options || [])
        .map((o) => `${o.group || ""} ${o.label || ""}`)
        .join(" ");
      const highlightsText = (proc.highlights || []).join(" ");
      const cat = getCategoryById(proc.category);
      const blob = normalizeText(
        [
          proc.name,
          proc.subtitle,
          proc.shortDescription,
          proc.description,
          proc.badge,
          proc.note,
          highlightsText,
          optionText,
          proc.keywords,
          cat ? cat.label : "",
        ].join(" ")
      );
      return [proc.id, blob];
    })
  );

  function getFilteredProcedures() {
    const q = normalizeText(state.searchQuery);
    if (q) {
      const tokens = q.split(" ").filter(Boolean);
      return PROCEDURES.filter((proc) => {
        const blob = searchIndex.get(proc.id) || "";
        return tokens.every((token) => blob.includes(token));
      });
    }
    return PROCEDURES.filter((proc) => proc.category === state.activeCategory);
  }

  // Renderiza chips de buscas rápidas
  function renderQuickFilters() {
    if (!els.quickFilters) return;
    const normalizedQuery = normalizeText(state.searchQuery);

    const labelHtml = '<span class="quick-filter-label">Buscas frequentes:</span>';
    const chipsHtml = QUICK_FILTERS.map((item) => {
      const isActive = normalizedQuery === normalizeText(item.query);
      return `<button type="button" class="quick-chip${isActive ? " is-active" : ""}" data-query="${escapeHtml(item.query)}">${escapeHtml(item.label)}</button>`;
    }).join("");

    els.quickFilters.innerHTML = labelHtml + chipsHtml;
  }

  // Renderiza abas das 4 categorias
  function renderTabs() {
    if (!els.categoryTabs) return;
    const isSearching = Boolean(normalizeText(state.searchQuery));

    els.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
      const count = PROCEDURES.filter((p) => p.category === cat.id).length;
      const isActive = !isSearching && state.activeCategory === cat.id;
      const iconSvg = ICONS[cat.icon] || ICONS.sparkles;

      return `
        <button
          type="button"
          role="tab"
          id="tab-${escapeHtml(cat.id)}"
          class="tab-btn${isActive ? " is-active" : ""}${isSearching ? " is-dimmed" : ""}"
          aria-selected="${isActive ? "true" : "false"}"
          aria-controls="proceduresGrid"
          data-category="${escapeHtml(cat.id)}"
        >
          <span class="tab-btn-main">
            <span class="tab-icon-wrap">${iconSvg}</span>
            <span>${escapeHtml(cat.label)}</span>
          </span>
          <span class="tab-count" aria-label="${count} procedimentos">${count}</span>
        </button>
      `;
    }).join("");
  }

  // Renderiza barra de contexto acima do grid
  function renderStatus(items) {
    if (!els.catalogStatus) return;
    const q = state.searchQuery.trim();

    if (q) {
      const countText =
        items.length === 1
          ? "1 procedimento encontrado"
          : `${items.length} procedimentos encontrados`;
      els.catalogStatus.innerHTML = `
        <p class="catalog-status-text">
          <strong>${countText}</strong> em todas as categorias para "<strong>${escapeHtml(q)}</strong>".
        </p>
        <button type="button" class="catalog-status-reset" id="inlineResetBtn">Limpar busca</button>
      `;
      const btn = document.getElementById("inlineResetBtn");
      if (btn) btn.addEventListener("click", clearSearch);
      return;
    }

    const activeCat = getCategoryById(state.activeCategory);
    if (!activeCat) return;

    els.catalogStatus.innerHTML = `
      <p class="catalog-status-text">
        <strong>${escapeHtml(activeCat.label)}:</strong> ${escapeHtml(activeCat.description)}
      </p>
    `;
  }

  // Rótulo curto para chips dentro do card
  function getCompactOptionLabel(opt) {
    if (opt.group && opt.label) {
      const shortGroup = opt.group.split("(")[0].trim();
      const shortLabel = opt.label.split("(")[0].trim();
      return `${shortGroup} • ${shortLabel}`;
    }
    return opt.label.replace(/\s*\(\+ deslocamento\)/i, "").trim();
  }

  // Renderiza o bloco de preço do card (À vista vs Cartão / Parcelamento)
  function renderCardPriceHtml(opt) {
    const installmentLine = opt.installment
      ? `<span class="price-tile-sub">${escapeHtml(opt.installment)}</span>`
      : `<span class="price-tile-sub">Débito ou crédito</span>`;

    return `
      <div class="price-tile price-tile-cash">
        <span class="price-tile-label">À vista</span>
        <span class="price-tile-value">${escapeHtml(opt.cash)}</span>
        <span class="price-tile-sub">Pix ou dinheiro</span>
      </div>
      <div class="price-tile price-tile-card">
        <span class="price-tile-label">Cartão</span>
        <span class="price-tile-value">${escapeHtml(opt.card)}</span>
        ${installmentLine}
      </div>
    `;
  }

  // Renderiza um card boutique com foto no topo
  function renderProcedureCard(proc, index) {
    const cat = getCategoryById(proc.category);
    const options = proc.options || [];
    const selectedIdx = getSelectedOptionIndex(proc.id);
    const activeOpt = options[selectedIdx] || options[0];

    const durationPill = proc.duration
      ? `<span class="media-pill media-pill-duration">${ICONS.clock}<span>${escapeHtml(proc.duration)}</span></span>`
      : "";

    const bottomPills = [];
    if (proc.badge) {
      bottomPills.push(`<span class="media-pill media-pill-alert">${escapeHtml(proc.badge)}</span>`);
    }
    if (options.length > 1) {
      bottomPills.push(
        `<span class="media-pill media-pill-plans">${options.length} opções disponíveis</span>`
      );
    }

    // Se houver 2 ou 3 opções, mostra chips interativos direto no card; se houver 4+, mostra 2 principais + botão "+ ver todos"
    let optionsStripHtml = "";
    if (options.length > 1) {
      const visibleLimit = options.length <= 3 ? options.length : 2;
      const chips = options
        .slice(0, visibleLimit)
        .map((opt, idx) => {
          const isActive = idx === selectedIdx;
          return `
            <button
              type="button"
              class="option-chip${isActive ? " is-active" : ""}"
              data-select-proc="${escapeHtml(proc.id)}"
              data-select-opt="${idx}"
              aria-pressed="${isActive ? "true" : "false"}"
            >
              ${escapeHtml(getCompactOptionLabel(opt))}
            </button>
          `;
        })
        .join("");

      const extraCount = options.length - visibleLimit;
      const moreChip =
        extraCount > 0
          ? `<button type="button" class="option-chip option-chip-more" data-open-modal="${escapeHtml(proc.id)}">+${extraCount} planos</button>`
          : "";

      optionsStripHtml = `<div class="card-options-strip" aria-label="Opções de planos">${chips}${moreChip}</div>`;
    }

    const waUrl = buildWhatsAppUrl(proc, selectedIdx);
    const delayMs = Math.min(index * 45, 270);
    const imgPos = proc.imagePosition ? ` style="object-position: ${escapeHtml(proc.imagePosition)}"` : "";

    return `
      <article class="procedure-card" style="animation-delay: ${delayMs}ms" data-card-id="${escapeHtml(proc.id)}">
        <div class="card-media">
          <img
            src="${escapeHtml(proc.image)}"
            alt="${escapeHtml(proc.imageAlt || proc.name)}"
            loading="lazy"${imgPos}
          />
          <div class="card-media-top">
            <span class="media-pill media-pill-cat">${escapeHtml(cat ? cat.shortLabel : "")}</span>
            ${durationPill}
          </div>
          ${bottomPills.length ? `<div class="card-media-bottom">${bottomPills.join("")}</div>` : ""}
        </div>

        <div class="card-body">
          <div class="card-heading">
            ${proc.subtitle ? `<span class="card-subtitle">${escapeHtml(proc.subtitle)}</span>` : ""}
            <h3 class="card-title">${escapeHtml(proc.name)}</h3>
          </div>

          <p class="card-desc">${escapeHtml(proc.shortDescription || proc.description)}</p>

          ${optionsStripHtml}

          <div class="card-pricing" data-price-for="${escapeHtml(proc.id)}">
            ${renderCardPriceHtml(activeOpt)}
          </div>

          <div class="card-actions">
            <button
              type="button"
              class="btn btn-details"
              data-open-modal="${escapeHtml(proc.id)}"
            >
              ${ICONS.info}
              <span>Detalhes</span>
            </button>
            <a
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-book"
              data-cta-for="${escapeHtml(proc.id)}"
            >
              ${ICONS.whatsapp}
              <span>Agendar</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // Renderiza o grid completo
  function renderCatalog() {
    const items = getFilteredProcedures();
    const isSearching = Boolean(normalizeText(state.searchQuery));

    renderQuickFilters();
    renderTabs();
    renderStatus(items);

    if (els.clearSearchBtn) {
      els.clearSearchBtn.hidden = !state.searchQuery.trim();
    }

    if (!items.length) {
      els.proceduresGrid.innerHTML = "";
      els.proceduresGrid.hidden = true;
      els.emptyState.hidden = false;
      if (els.emptyQueryText) {
        els.emptyQueryText.textContent = state.searchQuery.trim();
      }
      return;
    }

    els.emptyState.hidden = true;
    els.proceduresGrid.hidden = false;
    els.proceduresGrid.setAttribute(
      "aria-labelledby",
      isSearching ? "catalog-heading" : `tab-${state.activeCategory}`
    );

    els.proceduresGrid.innerHTML = items.map((proc, i) => renderProcedureCard(proc, i)).join("");
  }

  // Atualiza opção selecionada no card (e no modal se aberto) sem re-renderizar o grid
  function updateSelectedOption(procId, optIdx) {
    const proc = getProcedureById(procId);
    if (!proc || !proc.options || !proc.options[optIdx]) return;

    state.selectedOptions[procId] = optIdx;
    const chosenOpt = proc.options[optIdx];
    const newUrl = buildWhatsAppUrl(proc, optIdx);

    // Sincroniza o card no grid
    const cardEl = els.proceduresGrid.querySelector(`[data-card-id="${procId}"]`);
    if (cardEl) {
      cardEl.querySelectorAll("[data-select-opt]").forEach((btn) => {
        const idx = Number(btn.getAttribute("data-select-opt"));
        const active = idx === optIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      const priceWrap = cardEl.querySelector(`[data-price-for="${procId}"]`);
      if (priceWrap) {
        priceWrap.innerHTML = renderCardPriceHtml(chosenOpt);
      }

      const ctaEl = cardEl.querySelector(`[data-cta-for="${procId}"]`);
      if (ctaEl) {
        ctaEl.setAttribute("href", newUrl);
      }
    }

    // Sincroniza o modal caso esteja aberto no mesmo procedimento
    if (state.modalProcId === procId && els.modalContent) {
      els.modalContent.querySelectorAll("[data-modal-opt]").forEach((row) => {
        const idx = Number(row.getAttribute("data-modal-opt"));
        const active = idx === optIdx;
        row.classList.toggle("is-selected", active);
        row.setAttribute("aria-pressed", active ? "true" : "false");
      });

      const modalCta = els.modalContent.querySelector("[data-modal-cta]");
      if (modalCta) {
        modalCta.setAttribute("href", newUrl);
      }
    }
  }

  // =========================================================================
  // MODAL "VER DETALHES DO PROTOCOLO"
  // =========================================================================
  function openProtocolModal(procId, triggerEl) {
    const proc = getProcedureById(procId);
    if (!proc || !els.modal || !els.modalContent) return;

    state.modalProcId = procId;
    state.lastTriggerEl = triggerEl || document.activeElement;

    const cat = getCategoryById(proc.category);
    const options = proc.options || [];
    const selectedIdx = getSelectedOptionIndex(proc.id);
    const imgPos = proc.imagePosition ? ` style="object-position: ${escapeHtml(proc.imagePosition)}"` : "";

    const badges = [];
    if (cat) {
      badges.push(`<span class="modal-badge modal-badge-cat">${escapeHtml(cat.label)}</span>`);
    }
    if (proc.duration) {
      badges.push(
        `<span class="modal-badge modal-badge-duration">${ICONS.clock}<span>${escapeHtml(proc.duration)}</span></span>`
      );
    }
    if (proc.badge) {
      badges.push(`<span class="modal-badge modal-badge-alert">${escapeHtml(proc.badge)}</span>`);
    }

    const highlightsHtml =
      proc.highlights && proc.highlights.length
        ? `
          <div class="modal-highlights-box">
            <div class="modal-section-label">O que está incluso &amp; benefícios</div>
            <ul class="modal-highlights-list">
              ${proc.highlights.map((h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`).join("")}
            </ul>
          </div>
        `
        : "";

    const noteHtml = proc.note ? `<p class="modal-note">${escapeHtml(proc.note)}</p>` : "";

    // Lista completa de opções/planos selecionáveis
    let lastGroup = null;
    const optionsHtml = options
      .map((opt, idx) => {
        let groupTitle = "";
        if (opt.group && opt.group !== lastGroup) {
          lastGroup = opt.group;
          groupTitle = `<div class="modal-group-heading">${escapeHtml(opt.group)}</div>`;
        }
        const isSelected = idx === selectedIdx;
        const installmentHtml = opt.installment
          ? `<span class="price-tile-sub">${escapeHtml(opt.installment)}</span>`
          : `<span class="price-tile-sub">Débito ou crédito</span>`;

        return `
          ${groupTitle}
          <div
            class="modal-option-row${isSelected ? " is-selected" : ""}"
            role="button"
            tabindex="0"
            aria-pressed="${isSelected ? "true" : "false"}"
            data-modal-proc="${escapeHtml(proc.id)}"
            data-modal-opt="${idx}"
          >
            <div class="modal-option-top">
              <span class="modal-radio" aria-hidden="true"></span>
              <span>${escapeHtml(opt.label)}</span>
            </div>
            <div class="modal-option-prices">
              <div class="price-tile price-tile-cash">
                <span class="price-tile-label">À vista</span>
                <span class="price-tile-value">${escapeHtml(opt.cash)}</span>
              </div>
              <div class="price-tile price-tile-card">
                <span class="price-tile-label">Cartão</span>
                <span class="price-tile-value">${escapeHtml(opt.card)}</span>
                ${installmentHtml}
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const waUrl = buildWhatsAppUrl(proc, selectedIdx);

    els.modalContent.innerHTML = `
      <div class="modal-hero-img">
        <img src="${escapeHtml(proc.image)}" alt="${escapeHtml(proc.imageAlt || proc.name)}"${imgPos} />
      </div>
      <div class="modal-body">
        <div class="modal-badges">${badges.join("")}</div>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(proc.name)}</h2>
        ${proc.subtitle ? `<p class="modal-subtitle">${escapeHtml(proc.subtitle)}</p>` : ""}
        <p class="modal-desc">${escapeHtml(proc.description)}</p>
        ${highlightsHtml}
        ${noteHtml}
        <div>
          <div class="modal-section-label">${options.length > 1 ? "Escolha a opção ou plano desejado" : "Investimento"}</div>
          <div class="modal-options-list">${optionsHtml}</div>
        </div>
        <div class="modal-cta-bar">
          <a
            href="${waUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-lg btn-full"
            data-modal-cta="true"
          >
            ${ICONS.whatsapp}
            <span>Agendar este procedimento pelo WhatsApp</span>
          </a>
        </div>
      </div>
    `;

    els.modal.hidden = false;
    document.body.classList.add("modal-open");
    els.modalContent.scrollTop = 0;
    if (els.modalCloseBtn) els.modalCloseBtn.focus();
  }

  function closeProtocolModal() {
    if (!els.modal || els.modal.hidden) return;
    els.modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.modalProcId = null;
    if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === "function") {
      state.lastTriggerEl.focus();
    }
  }

  function clearSearch() {
    state.searchQuery = "";
    if (els.searchInput) {
      els.searchInput.value = "";
      els.searchInput.focus();
    }
    renderCatalog();
  }

  // Eventos do Catálogo e Modal
  function bindEvents() {
    if (els.searchInput) {
      els.searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderCatalog();
      });
    }

    if (els.clearSearchBtn) els.clearSearchBtn.addEventListener("click", clearSearch);
    if (els.resetSearchBtn) els.resetSearchBtn.addEventListener("click", clearSearch);

    // Quick filters
    if (els.quickFilters) {
      els.quickFilters.addEventListener("click", (e) => {
        const chip = e.target.closest(".quick-chip");
        if (!chip) return;
        const query = chip.getAttribute("data-query") || "";
        if (normalizeText(state.searchQuery) === normalizeText(query)) {
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
        } else {
          state.searchQuery = query;
          if (els.searchInput) els.searchInput.value = query;
        }
        renderCatalog();
      });
    }

    // Abas de categorias
    if (els.categoryTabs) {
      els.categoryTabs.addEventListener("click", (e) => {
        const tab = e.target.closest(".tab-btn");
        if (!tab) return;
        const cat = tab.getAttribute("data-category");
        if (!cat) return;
        state.activeCategory = cat;
        if (state.searchQuery) {
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
        }
        renderCatalog();
      });

      els.categoryTabs.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const tabs = Array.from(els.categoryTabs.querySelectorAll(".tab-btn"));
        const idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    }

    // Interações nos cards (seleção de opção inline + abrir modal)
    if (els.proceduresGrid) {
      els.proceduresGrid.addEventListener("click", (e) => {
        const optBtn = e.target.closest("[data-select-opt]");
        if (optBtn) {
          const procId = optBtn.getAttribute("data-select-proc");
          const optIdx = Number(optBtn.getAttribute("data-select-opt"));
          updateSelectedOption(procId, optIdx);
          return;
        }

        const modalBtn = e.target.closest("[data-open-modal]");
        if (modalBtn) {
          const procId = modalBtn.getAttribute("data-open-modal");
          openProtocolModal(procId, modalBtn);
        }
      });
    }

    // Eventos dentro do modal
    if (els.modal) {
      els.modal.addEventListener("click", (e) => {
        if (e.target.closest("[data-close-modal]")) {
          closeProtocolModal();
          return;
        }
        const optRow = e.target.closest("[data-modal-opt]");
        if (optRow) {
          const procId = optRow.getAttribute("data-modal-proc");
          const optIdx = Number(optRow.getAttribute("data-modal-opt"));
          updateSelectedOption(procId, optIdx);
        }
      });

      els.modal.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const optRow = e.target.closest("[data-modal-opt]");
        if (!optRow) return;
        e.preventDefault();
        const procId = optRow.getAttribute("data-modal-proc");
        const optIdx = Number(optRow.getAttribute("data-modal-opt"));
        updateSelectedOption(procId, optIdx);
      });
    }

    if (els.modalCloseBtn) {
      els.modalCloseBtn.addEventListener("click", closeProtocolModal);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProtocolModal();
    });
  }

  // Navegação, menu mobile e destaque de seção ativa
  function initNavigation() {
    if (els.menuToggle && els.mobileDrawer) {
      const toggleMenu = (forceClose) => {
        const isOpen = els.menuToggle.getAttribute("aria-expanded") === "true";
        const nextOpen = forceClose ? false : !isOpen;
        els.menuToggle.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        els.menuToggle.setAttribute(
          "aria-label",
          nextOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
        );
        els.mobileDrawer.hidden = !nextOpen;
      };

      els.menuToggle.addEventListener("click", () => toggleMenu(false));
      els.mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => toggleMenu(true));
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") toggleMenu(true);
      });
    }

    const onScroll = () => {
      if (els.header) els.header.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    if ("IntersectionObserver" in window && sections.length && navLinks.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
  }

  // Animações suaves ao rolar
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -36px 0px", threshold: 0.08 }
    );

    targets.forEach((el) => obs.observe(el));
  }

  function init() {
    if (els.currentYear) {
      els.currentYear.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    renderCatalog();
    initNavigation();
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
