document.addEventListener("DOMContentLoaded", function () {
  const cfg = window.CLINIC_CONFIG;
  if (!cfg) return;

  const root = document.documentElement;
  if (cfg.primaryColor) root.style.setProperty("--primary", cfg.primaryColor);
  if (cfg.primaryDark) root.style.setProperty("--primary-dark", cfg.primaryDark);
  if (cfg.accentBg) root.style.setProperty("--accent-bg", cfg.accentBg);

  document.title = cfg.clinicName;
  document.getElementById("brand-name").textContent = cfg.clinicName;
  document.getElementById("hero-title").textContent = cfg.clinicName;
  document.getElementById("hero-tagline").textContent = cfg.tagline;
  document.getElementById("location-pill").textContent = cfg.locationText;
  document.getElementById("footer-brand").textContent = cfg.clinicName;
  document.getElementById("footer-location").textContent = cfg.locationText;

  const featuresContainer = document.getElementById("features-list");
  featuresContainer.innerHTML = cfg.features
    .map(
      (f) => `
      <article class="card">
        <h3>${f.title}</h3>
        <p style="margin-top:8px;color:var(--muted);">${f.desc}</p>
      </article>
    `
    )
    .join("");

  const packagesContainer = document.getElementById("packages-list");
  const selectEl = document.getElementById("selected-package");

  packagesContainer.innerHTML = cfg.packages
    .map(
      (pkg) => `
      <article class="pkg-card ${pkg.featured ? "featured" : ""}">
        <div>
          ${pkg.badge ? `<span class="badge">${pkg.badge}</span>` : ""}
          <h3>${pkg.name}</h3>
          <div class="price">${pkg.price}</div>
          <p style="color:var(--muted);margin-bottom:12px;">${pkg.description}</p>
          <ul>
            ${pkg.perks.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <button type="button" class="btn btn-primary full-width select-pkg-btn" data-pkg-name="${pkg.name} (${pkg.price})">
          اختر هذه الباقة
        </button>
      </article>
    `
    )
    .join("");

  selectEl.innerHTML = cfg.packages
    .map((pkg) => {
      const label = `${pkg.name} (${pkg.price})`;
      return `<option value="${label}">${label}</option>`;
    })
    .join("");

  document.querySelectorAll(".select-pkg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectEl.value = btn.dataset.pkgName;
      document.getElementById("order").scrollIntoView({ behavior: "smooth" });
    });
  });

  const faqContainer = document.getElementById("faq-list");
  faqContainer.innerHTML = cfg.faqs
    .map(
      (item, idx) => `
      <details ${idx === 0 ? "open" : ""}>
        <summary>${item.q}</summary>
        <p>${item.a}</p>
      </details>
    `
    )
    .join("");

  const form = document.getElementById("fast-order-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("patient-name").value.trim();
    const phone = document.getElementById("patient-phone").value.trim();
    const pkg = selectEl.value;
    const time = document.getElementById("preferred-time").value.trim() || "غير محددة";

    const message =
      `مرحباً ${cfg.clinicName}، أرغب في حجز موعد:\n` +
      `• الاسم: ${name}\n` +
      `• الهاتف: ${phone}\n` +
      `• الباقة: ${pkg}\n` +
      `• الفترة المناسبة: ${time}`;

    const cleanPhone = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
    const shareBtn = document.getElementById("share-site-btn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      if (navigator.share) {
        navigator.share({ title: cfg.clinicName, url: window.location.href });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert("تم نسخ رابط العيادة بنجاح!");
      }
    });
  }

});
