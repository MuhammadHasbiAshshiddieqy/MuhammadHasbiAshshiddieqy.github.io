/**
 * Pondok Assunah — app.js (Template Edition)
 * Merender seluruh konten dari data/villas.js (variabel global SITE_DATA).
 */

(function () {
  "use strict";

  var data = window.SITE_DATA;
  var ICON = window.ICON;
  if (!data) {
    console.error("SITE_DATA tidak ditemukan — pastikan data/villas.js dimuat sebelum js/app.js");
    return;
  }

  function esc(text) {
    var div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
  }

  function priceNumber(price) {
    var n = parseInt(String(price || "").replace(/[^\d]/g, ""), 10);
    return isNaN(n) ? null : n;
  }

  function formatIDR(num) {
    return "Rp " + Math.round(num).toLocaleString("id-ID");
  }

  /* ---------------- Helper: WhatsApp link ---------------- */
  function buildWaLink(villa, customMsg) {
    var number = (villa && villa.whatsapp) ? villa.whatsapp : data.site.whatsapp;
    var villaName = villa ? villa.name : data.site.name;
    var msg = customMsg || data.site.whatsappMessageTemplate.replace("{villa}", villaName);
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(msg);
  }

  function setWaLink(el, villa) {
    el.href = buildWaLink(villa);
    el.target = "_blank";
    el.rel = "noopener";
  }

  /* ---------------- Helper: kapasitas -> daftar spesifikasi berikon ---------------- */
  function parseSpecs(capacity) {
    return String(capacity || "")
      .split("·")
      .map(function (s) { return s.trim(); })
      .filter(Boolean)
      .map(function (text) {
        var t = text.toLowerCase();
        var icon = "check";
        if (/orang|tamu|pax/.test(t)) icon = "tamu";
        else if (/kamar tidur|bed/.test(t)) icon = "kamar";
        else if (/kamar mandi|toilet|wc/.test(t)) icon = "kamar-mandi";
        return { icon: icon, text: text };
      });
  }

  function specListHtml(capacity) {
    return parseSpecs(capacity)
      .map(function (s) { return "<li>" + ICON.svg(s.icon) + "<span>" + esc(s.text) + "</span></li>"; })
      .join("");
  }

  /* ---------------- Ilustrasi SVG Arsitektural Vila (per unit) ---------------- */
  var THEMES = {
    melati: { sky1: "#c7dce0", sky2: "#f6efe0", sun: "#f9e3ad", hill1: "#8aa693", hill2: "#557947", roof: "#324937", wall: "#f8f3e8", trim: "#c1953f" },
    kenanga: { sky1: "#d5e0d4", sky2: "#faf0db", sun: "#f5d79b", hill1: "#95a88d", hill2: "#5e7f4b", roof: "#42563c", wall: "#fbf5ea", trim: "#b78b3a" },
    anggrek: { sky1: "#cad8df", sky2: "#f1ebd9", sun: "#f7dfb1", hill1: "#7f9990", hill2: "#4b6f47", roof: "#2c4034", wall: "#f5f0e5", trim: "#c8a04d" },
  };

  function placeholderDataUri(label, themeKey, idx) {
    var th = THEMES[themeKey] || THEMES.melati;
    var variant = (idx || 0) % 3;
    var sunX = variant === 1 ? 210 : variant === 2 ? 410 : 600;
    var villaShift = variant === 1 ? 28 : variant === 2 ? -28 : 0;
    var shortName = String(label || "Vila").replace(/^.*—\s*/, "");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">' +
      '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + th.sky1 + '"/><stop offset="0.72" stop-color="' + th.sky2 + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + th.hill2 + '"/><stop offset="1" stop-color="#2f4a35"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="800" height="600" fill="url(#sky)"/>' +
      '<circle cx="' + sunX + '" cy="155" r="56" fill="' + th.sun + '" opacity="0.78"/>' +
      '<circle cx="' + sunX + '" cy="155" r="92" fill="' + th.sun + '" opacity="0.22"/>' +
      '<path d="M0 365 110 265l90 65 140-125 115 95 100-75 155 115 90-55v315H0z" fill="#a8bcb8" opacity="0.7"/>' +
      '<path d="M0 415 140 340l110 45 150-80 120 75 130-50 150 65v205H0z" fill="' + th.hill1 + '" opacity="0.85"/>' +
      '<path d="M0 468c190-46 370-50 560-20s170 25 240 0v152H0z" fill="url(#lawn)"/>' +
      // Stylized botanical villa architecture
      '<g transform="translate(' + villaShift + ', 0)">' +
      '<rect x="235" y="340" width="330" height="145" rx="6" fill="' + th.wall + '" stroke="#d9cfba" stroke-width="2"/>' +
      '<polygon points="205,346 400,248 595,346" fill="' + th.roof + '"/>' +
      '<polygon points="222,346 400,260 578,346" fill="none" stroke="' + th.trim + '" stroke-width="2" opacity="0.55"/>' +
      // Terrace porch
      '<rect x="255" y="405" width="290" height="80" fill="#e7dec9"/>' +
      '<rect x="275" y="352" width="6" height="133" fill="' + th.roof + '"/>' +
      '<rect x="397" y="352" width="6" height="133" fill="' + th.roof + '"/>' +
      '<rect x="519" y="352" width="6" height="133" fill="' + th.roof + '"/>' +
      // Warm glowing windows & doorway
      '<rect x="298" y="366" width="76" height="58" rx="4" fill="#f7dfa4" stroke="' + th.roof + '" stroke-width="3"/>' +
      '<line x1="336" y1="366" x2="336" y2="424" stroke="' + th.roof + '" stroke-width="2"/>' +
      '<rect x="424" y="366" width="76" height="119" rx="4" fill="#6f4f2b" stroke="' + th.roof + '" stroke-width="3"/>' +
      '<circle cx="486" cy="430" r="4" fill="#e9d6ab"/>' +
      // Stone garden path
      '<path d="M432 485 L492 485 L525 600 L395 600 Z" fill="#dfd5bf" opacity="0.72"/>' +
      // Trees
      '<ellipse cx="165" cy="410" rx="46" ry="58" fill="#3a5d3f"/>' +
      '<rect x="160" y="458" width="10" height="36" fill="#4f3e2d"/>' +
      '<ellipse cx="645" cy="418" rx="40" ry="50" fill="#436a46"/>' +
      '<rect x="641" y="460" width="8" height="34" fill="#4f3e2d"/>' +
      '</g>' +
      // Soft architectural label pill
      '<rect x="260" y="520" width="280" height="38" rx="19" fill="rgba(30,50,35,0.72)"/>' +
      '<text x="400" y="544" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="600" fill="#f8f3e8" text-anchor="middle">Vila ' + esc(shortName) + ' · Pratinjau Ilustrasi</text>' +
      '</svg>';
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function imgWithFallback(src, alt, themeKey, idx) {
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    img.addEventListener(
      "error",
      function () {
        img.onerror = null;
        img.src = placeholderDataUri(alt, themeKey, idx);
      },
      { once: true }
    );
    return img;
  }

  /* ---------------- Static Content ---------------- */
  function renderStaticContent() {
    document.title = data.site.name + " — " + data.site.tagline;
    var heroLoc = document.getElementById("heroLocation");
    var heroTitle = document.getElementById("heroTitle");
    var heroTag = document.getElementById("heroTagline");
    if (heroLoc) heroLoc.textContent = data.site.locationText.split("—")[0].trim();
    if (heroTitle) heroTitle.textContent = data.site.name;
    if (heroTag) heroTag.textContent = data.site.tagline;

    var aboutText = document.getElementById("aboutText");
    if (aboutText) aboutText.textContent = data.site.about;

    var locationText = document.getElementById("locationText");
    if (locationText) locationText.textContent = data.site.locationText;

    var mapFrame = document.getElementById("mapFrame");
    if (mapFrame && data.site.mapsEmbedUrl) mapFrame.src = data.site.mapsEmbedUrl;

    var mapLinkBtn = document.getElementById("mapLinkBtn");
    if (mapLinkBtn) {
      if (data.site.mapsLinkUrl) mapLinkBtn.href = data.site.mapsLinkUrl;
      else mapLinkBtn.parentNode.style.display = "none";
    }

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    ["headerWaBtn", "heroWaBtn", "footerWaBtn", "floatWaBtn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) setWaLink(el, null);
    });

    var cheapest = null;
    (data.villas || []).forEach(function (v) {
      var n = priceNumber(v.pricePerNight);
      if (n !== null && (cheapest === null || n < cheapest.n)) cheapest = { n: n, text: v.pricePerNight };
    });
    var msb = document.getElementById("msbPriceText");
    if (msb && cheapest) msb.innerHTML = esc(cheapest.text) + " <small>/malam</small>";
  }

  /* ---------------- Hero Chips & Trust Strip ---------------- */
  function renderHeroChips() {
    var list = document.getElementById("heroChips");
    if (!list) return;
    var villas = data.villas || [];
    var cheapest = null;
    villas.forEach(function (v) {
      var n = priceNumber(v.pricePerNight);
      if (n !== null && (cheapest === null || n < cheapest.n)) cheapest = { n: n, text: v.pricePerNight };
    });
    var chips = [];
    if (villas.length) chips.push({ icon: "home", text: villas.length + " pilihan vila" });
    if (cheapest) chips.push({ icon: "tag", text: "Mulai " + cheapest.text + " / malam" });
    chips.push({ icon: "musholla", text: "Area sholat di setiap vila" });
    list.innerHTML = chips
      .map(function (c) { return "<li>" + ICON.svg(c.icon) + "<span>" + esc(c.text) + "</span></li>"; })
      .join("");
  }

  function renderTrustStrip() {
    var grid = document.getElementById("trustGrid");
    if (!grid) return;
    (data.trustStats || []).forEach(function (s) {
      var el = document.createElement("div");
      el.className = "trust-item";
      el.innerHTML =
        '<div class="trust-icon">' + ICON.svgOrText(s.icon) + "</div>" +
        '<div><div class="trust-value">' + esc(s.value) + '</div><div class="trust-label">' + esc(s.label) + "</div></div>";
      grid.appendChild(el);
    });
  }

  /* ---------------- Quick Booking Calculator Bar ---------------- */
  function initQuickBooking() {
    var form = document.getElementById("quickBookingForm");
    var selVilla = document.getElementById("qbVilla");
    var inDate = document.getElementById("qbCheckIn");
    var outDate = document.getElementById("qbCheckOut");
    var selGuests = document.getElementById("qbGuests");
    var nightsEl = document.getElementById("qbNights");
    var totalEl = document.getElementById("qbTotal");
    if (!form || !selVilla) return;

    (data.villas || []).forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v.id;
      opt.textContent = v.name.replace(/^.*—\s*/, "") + " (" + v.pricePerNight + ")";
      selVilla.appendChild(opt);
    });

    // Default dates: next Saturday → Sunday
    var d1 = new Date();
    var daysUntilSat = (6 - d1.getDay() + 7) % 7 || 7;
    d1.setDate(d1.getDate() + daysUntilSat);
    var d2 = new Date(d1);
    d2.setDate(d2.getDate() + 1);
    function iso(d) { return d.toISOString().slice(0, 10); }
    inDate.value = iso(d1);
    outDate.value = iso(d2);
    inDate.min = iso(new Date());

    function getState() {
      var villa = (data.villas || []).find(function (v) { return v.id === selVilla.value; }) || data.villas[0];
      var start = new Date(inDate.value + "T00:00:00");
      var end = new Date(outDate.value + "T00:00:00");
      var nights = Math.round((end - start) / 86400000);
      if (!nights || nights < 1) nights = 1;
      var unit = priceNumber(villa.pricePerNight) || 0;
      return { villa: villa, nights: nights, total: unit * nights, checkin: inDate.value, checkout: outDate.value, guests: selGuests.value };
    }

    function updateEstimate() {
      if (outDate.value <= inDate.value && inDate.value) {
        var nd = new Date(inDate.value + "T00:00:00");
        nd.setDate(nd.getDate() + 1);
        outDate.value = iso(nd);
      }
      var st = getState();
      nightsEl.textContent = st.nights + " malam · Estimasi";
      totalEl.textContent = formatIDR(st.total);
    }

    [selVilla, inDate, outDate, selGuests].forEach(function (el) {
      el.addEventListener("change", updateEstimate);
    });
    updateEstimate();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var st = getState();
      var msg =
        "Assalamu'alaikum, saya ingin cek ketersediaan & booking *" + st.villa.name + "* di " + data.site.name + ".\n\n" +
        "Check-in: " + st.checkin + "\n" +
        "Check-out: " + st.checkout + " (" + st.nights + " malam)\n" +
        "Jumlah tamu: " + st.guests + " orang\n" +
        "Estimasi biaya: " + formatIDR(st.total) + "\n\n" +
        "Mohon info ketersediaan & cara DP. Terima kasih.";
      window.open(buildWaLink(st.villa, msg), "_blank", "noopener");
    });
  }

  /* ---------------- Facilities, Nearby & FAQ ---------------- */
  function renderFacilities() {
    var grid = document.getElementById("facilityGrid");
    if (!grid) return;
    (data.commonFacilities || []).forEach(function (f) {
      var item = document.createElement("div");
      item.className = "facility-item";
      item.innerHTML =
        '<div class="facility-icon">' + ICON.svgOrText(f.icon) + "</div>" +
        '<div><div class="facility-label">' + esc(f.label) + "</div>" +
        (f.desc ? '<div class="facility-desc">' + esc(f.desc) + "</div>" : "") +
        "</div>";
      grid.appendChild(item);
    });
  }

  function renderNearby() {
    var list = document.getElementById("nearbyList");
    if (!list) return;
    (data.nearby || []).forEach(function (n) {
      var li = document.createElement("li");
      li.className = "nearby-item";
      li.innerHTML =
        ICON.svgOrText(n.icon) +
        '<div><div class="nearby-name">' + esc(n.name) + '</div><div class="nearby-dist">' + esc(n.distance) + "</div></div>";
      list.appendChild(li);
    });
  }

  function renderFaqs() {
    var list = document.getElementById("faqList");
    if (!list) return;
    (data.faqs || []).forEach(function (f, i) {
      var det = document.createElement("details");
      det.className = "faq-item";
      if (i === 0) det.open = true;
      det.innerHTML =
        "<summary><span>" + esc(f.q) + "</span>" + ICON.svg("chevron-down") + "</summary>" +
        '<div class="faq-answer">' + esc(f.a) + "</div>";
      list.appendChild(det);
    });
  }

  /* ---------------- Villa Filter & Cards ---------------- */
  var activeCategory = "all";

  function renderFilters() {
    var bar = document.getElementById("villaFilters");
    var cats = data.categories || [];
    if (!bar || !cats.length) return;
    bar.innerHTML = "";
    cats.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (c.id === activeCategory ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", c.id === activeCategory ? "true" : "false");
      btn.textContent = c.label;
      btn.addEventListener("click", function () {
        activeCategory = c.id;
        renderFilters();
        renderVillas();
      });
      bar.appendChild(btn);
    });
  }

  function renderVillas() {
    var grid = document.getElementById("villaGrid");
    if (!grid) return;
    grid.innerHTML = "";

    var villas = (data.villas || []).filter(function (v) {
      return activeCategory === "all" || v.category === activeCategory;
    });

    villas.forEach(function (villa) {
      var card = document.createElement("article");
      card.className = "villa-card";

      var media = document.createElement("button");
      media.type = "button";
      media.className = "villa-card-media";
      media.setAttribute("aria-label", "Lihat detail " + villa.name);
      var imgs = villa.images && villa.images.length ? villa.images : [placeholderDataUri(villa.name, villa.illustrationTheme || villa.id, 0)];
      var img = imgWithFallback(imgs[0], villa.name, villa.illustrationTheme || villa.id, 0);
      img.className = "villa-card-img";
      media.appendChild(img);

      if (villa.badge) {
        var bTag = document.createElement("span");
        bTag.className = "villa-badge";
        bTag.textContent = villa.badge;
        media.appendChild(bTag);
      }
      var pCount = document.createElement("span");
      pCount.className = "villa-photo-count";
      pCount.innerHTML = ICON.svg("camera") + " " + imgs.length;
      media.appendChild(pCount);

      var badge = document.createElement("span");
      badge.className = "price-badge";
      badge.innerHTML = esc(villa.pricePerNight) + "<small>/malam</small>";
      media.appendChild(badge);
      media.addEventListener("click", function () { openModal(villa); });
      card.appendChild(media);

      var body = document.createElement("div");
      body.className = "villa-card-body";
      var hiHtml = "";
      if (villa.highlights && villa.highlights.length) {
        hiHtml = '<ul class="villa-highlights">' +
          villa.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") +
          "</ul>";
      }
      body.innerHTML =
        "<h3>" + esc(villa.name) + "</h3>" +
        '<ul class="spec-list">' + specListHtml(villa.capacity) + "</ul>" +
        '<p class="villa-desc">' + esc(villa.shortDescription) + "</p>" +
        hiHtml;

      var actions = document.createElement("div");
      actions.className = "villa-card-actions";
      var detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn btn-outline";
      detailBtn.textContent = "Lihat Detail";
      detailBtn.addEventListener("click", function () { openModal(villa); });
      var waBtn = document.createElement("a");
      waBtn.className = "btn btn-wa";
      waBtn.innerHTML = ICON.svg("whatsapp") + " Booking";
      setWaLink(waBtn, villa);

      actions.appendChild(detailBtn);
      actions.appendChild(waBtn);
      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------------- Modal Detail + Multi-Photo Carousel ---------------- */
  var backdrop, mainImgEl, thumbsEl, prevBtnEl, nextBtnEl, counterEl, badgeEl, titleEl, descEl, metaEl, priceEl, facilitiesEl, waBtnEl, closeBtn, lastFocused;
  var currentImgs = [], currentVilla = null, slideIdx = 0;

  function initModalRefs() {
    backdrop = document.getElementById("modalBackdrop");
    mainImgEl = document.getElementById("modalMainImg");
    thumbsEl = document.getElementById("modalThumbs");
    prevBtnEl = document.getElementById("modalPrev");
    nextBtnEl = document.getElementById("modalNext");
    counterEl = document.getElementById("modalCounter");
    badgeEl = document.getElementById("modalBadge");
    titleEl = document.getElementById("modalTitle");
    descEl = document.getElementById("modalDesc");
    metaEl = document.getElementById("modalMeta");
    priceEl = document.getElementById("modalPrice");
    facilitiesEl = document.getElementById("modalFacilities");
    waBtnEl = document.getElementById("modalWaBtn");
    closeBtn = document.getElementById("modalClose");

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (prevBtnEl) prevBtnEl.addEventListener("click", function () { setSlide(slideIdx - 1); });
    if (nextBtnEl) nextBtnEl.addEventListener("click", function () { setSlide(slideIdx + 1); });
    if (backdrop) {
      backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeModal(); });
    }
    document.addEventListener("keydown", function (e) {
      if (!backdrop || !backdrop.classList.contains("open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") setSlide(slideIdx - 1);
      if (e.key === "ArrowRight") setSlide(slideIdx + 1);
    });
  }

  function setSlide(idx) {
    if (!currentImgs.length) return;
    slideIdx = (idx + currentImgs.length) % currentImgs.length;
    var theme = currentVilla ? (currentVilla.illustrationTheme || currentVilla.id) : "melati";
    mainImgEl.onerror = function () {
      mainImgEl.onerror = null;
      mainImgEl.src = placeholderDataUri(currentVilla ? currentVilla.name : "Vila", theme, slideIdx);
    };
    mainImgEl.src = currentImgs[slideIdx];
    mainImgEl.alt = (currentVilla ? currentVilla.name : "Vila") + " — foto " + (slideIdx + 1);
    counterEl.textContent = (slideIdx + 1) + " / " + currentImgs.length;
    thumbsEl.querySelectorAll(".modal-thumb").forEach(function (t, i) {
      t.classList.toggle("active", i === slideIdx);
    });
  }

  function openModal(villa) {
    currentVilla = villa;
    var theme = villa.illustrationTheme || villa.id;
    currentImgs = (villa.images && villa.images.length) ? villa.images : [placeholderDataUri(villa.name, theme, 0)];
    var multi = currentImgs.length > 1;
    prevBtnEl.classList.toggle("hidden", !multi);
    nextBtnEl.classList.toggle("hidden", !multi);
    thumbsEl.style.display = multi ? "flex" : "none";
    thumbsEl.innerHTML = "";
    currentImgs.forEach(function (src, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modal-thumb";
      btn.setAttribute("aria-label", "Lihat foto " + (i + 1));
      btn.appendChild(imgWithFallback(src, villa.name, theme, i));
      btn.addEventListener("click", function () { setSlide(i); });
      thumbsEl.appendChild(btn);
    });
    setSlide(0);

    if (villa.badge) {
      badgeEl.textContent = villa.badge;
      badgeEl.style.display = "inline-block";
    } else {
      badgeEl.style.display = "none";
    }
    titleEl.textContent = villa.name;
    descEl.textContent = villa.shortDescription || "";
    metaEl.innerHTML = specListHtml(villa.capacity);
    priceEl.innerHTML = esc(villa.pricePerNight) + " <small>/ malam</small>";

    facilitiesEl.innerHTML = "";
    (villa.facilities || []).forEach(function (f) {
      var li = document.createElement("li");
      li.innerHTML = ICON.svg("check") + "<span>" + esc(f) + "</span>";
      facilitiesEl.appendChild(li);
    });

    setWaLink(waBtnEl, villa);
    lastFocused = document.activeElement;
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  /* ---------------- Scroll Header, Mobile Nav & Reveal ---------------- */
  function initHeaderScroll() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    function update() { header.classList.toggle("scrolled", window.scrollY > 24); }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initNavToggle() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    var header = document.getElementById("siteHeader");
    if (!toggle || !nav) return;
    function setOpen(open) {
      nav.classList.toggle("open", open);
      if (header) header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      toggle.innerHTML = ICON.svg(open ? "close" : "menu");
    }
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
  }

  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in-view");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    ICON.hydrate();
    renderStaticContent();
    renderHeroChips();
    renderTrustStrip();
    initQuickBooking();
    renderFilters();
    renderVillas();
    renderFacilities();
    renderNearby();
    renderFaqs();
    initModalRefs();
    initHeaderScroll();
    initNavToggle();
    initReveal();
  });
})();
