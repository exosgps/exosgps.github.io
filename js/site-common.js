// ============================================================================
// EXOS GPS (exosgps.com) — Shared Enterprise UX, Docs Search, Copy & Forms
// Operated by EXOS GLOBAL PRIVATE LIMITED (Bengaluru, India)
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. One-click copy helper for SHA-256 checksums, commands, and identifiers
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy-text") || "";
      if (!value || !navigator.clipboard) return;
      const original = btn.textContent;
      navigator.clipboard.writeText(value).then(() => {
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 2000);
      });
    });
  });

  // 2. Instant search and category filter for Knowledge Centre (/docs/ & /docs.html)
  const searchInput = document.getElementById("docsSearchInput");
  const filterPills = document.querySelectorAll(".docs-pill[data-filter]");
  const docCards = document.querySelectorAll("[data-doc-item]");
  const emptyState = document.getElementById("docsEmptyState");

  if (docCards.length) {
    let activeCategory = "all";
    const applyFilter = () => {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;
      docCards.forEach((card) => {
        const cat = (card.getAttribute("data-category") || "").toLowerCase();
        const text = (card.textContent + " " + (card.getAttribute("data-keywords") || "")).toLowerCase();
        const matchCat = activeCategory === "all" || cat.includes(activeCategory);
        const matchQuery = !q || text.includes(q);
        const show = matchCat && matchQuery;
        card.classList.toggle("docs-card-hidden", !show);
        if (show) visibleCount += 1;
      });
      if (emptyState) {
        emptyState.classList.toggle("visible", visibleCount === 0);
      }
    };

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.getAttribute("data-filter") || "all";
        filterPills.forEach((p) => {
          const on = p === pill;
          p.classList.toggle("active", on);
          p.setAttribute("aria-pressed", on ? "true" : "false");
        });
        applyFilter();
      });
    });
  }

  // 3. Static Inquiry / Feedback / Grievance Form with Honeypot Anti-Spam Protection
  document.querySelectorAll("form[data-exos-form]").forEach((form) => {
    const targetEmail = form.getAttribute("data-target-email") || "support@exosgps.com";
    const feedback = form.querySelector(".form-feedback");
    const copyBtn = form.querySelector("[data-copy-form]");

    const buildPayload = () => {
      const hp = (form.querySelector('input[name="hpWebsite"]')?.value || "").trim();
      const name = (form.querySelector('[name="senderName"]')?.value || "").trim();
      const email = (form.querySelector('[name="senderEmail"]')?.value || "").trim();
      const category = (form.querySelector('[name="category"]')?.value || "General Inquiry").trim();
      const product = (form.querySelector('[name="product"]')?.value || "").trim();
      const msg = (form.querySelector('[name="message"]')?.value || "").trim();
      const subject = `[EXOS GPS] ${category}${product ? " (" + product + ")" : ""}${name ? " — " + name : ""}`;
      const body = [
        `Name / Organization: ${name}`,
        `Email: ${email}`,
        `Category: ${category}`,
        product ? `Product / Platform: ${product}` : "",
        "",
        "Details:",
        msg
      ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== "")).join("\n");
      return { hp, name, email, subject, body };
    };

    const showMsg = (text, isError) => {
      if (!feedback) return;
      feedback.textContent = text;
      feedback.classList.toggle("error", !!isError);
      feedback.classList.add("visible");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { hp, name, email, subject, body } = buildPayload();
      if (hp) {
        showMsg("Submission ignored by automated spam filter.", true);
        return;
      }
      if (!name || !email || !body.trim()) {
        showMsg("Please complete all required fields before sending.", true);
        return;
      }
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showMsg(`Opening your email app addressed to ${targetEmail}. If no email app launches, click "Copy Message" and send it directly to ${targetEmail}.`, false);
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const { hp, subject, body } = buildPayload();
        if (hp) return;
        const full = `To: ${targetEmail}\nSubject: ${subject}\n\n${body}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(full).then(() => {
            showMsg(`Message copied to clipboard. Paste into your email client and send to ${targetEmail}.`, false);
          });
        }
      });
    }
  });
});
