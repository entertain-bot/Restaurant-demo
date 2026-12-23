/* =========================================================
   RESTAURANT TEMPLATE - SCRIPT
   You do NOT need to edit this file. Edit config.js instead.
   ========================================================= */
(function () {
  "use strict";
  var C = CONFIG;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var money = function (n) {
    return C.currency + " " + Number(n).toLocaleString("en-GB", { maximumFractionDigits: 2 });
  };

  /* ---------- Icons (inline SVG) ---------- */
  var svg = function (inner, size) {
    size = size || 20;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  };
  var ICON = {
    sun: svg('<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'),
    moon: svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
    bag: svg('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>', 18),
    menu: svg('<path d="M3 6h18M3 12h18M3 18h18"/>'),
    close: svg('<path d="M18 6L6 18M6 6l12 12"/>'),
    chat: svg('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>', 26)
  };

  /* ---------- Look: accent color, font style ---------- */
  (function () {
    var m = /^#?([0-9a-f]{6})$/i.exec(C.accent || "");
    if (m) {
      var n = parseInt(m[1], 16);
      var lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
      root.style.setProperty("--accent", "#" + m[1]);
      root.style.setProperty("--on-accent", lum > 0.6 ? "#1a1a1a" : "#ffffff");
    }
    if (C.fontStyle === "modern") {
      root.classList.add("font-modern");
      root.style.setProperty("--font-head", 'var(--font-body)');
    }
  })();

  /* ---------- Theme ---------- */
  var theme = root.getAttribute("data-theme") || "light";
  function applyTheme(t) {
    theme = t;
    root.setAttribute("data-theme", t);
    $("themeBtn").innerHTML = t === "dark" ? ICON.sun : ICON.moon;
    $("metaTheme").setAttribute("content", t === "dark" ? "#14110F" : "#FAF7F2");
  }
  $("themeBtn").addEventListener("click", function () {
    var t = theme === "dark" ? "light" : "dark";
    applyTheme(t);
    try { localStorage.setItem("rt_theme", t); } catch (e) {}
  });
  applyTheme(theme);

  /* ---------- Static content ---------- */
  document.title = C.name + " | Order online";
  $("metaDesc").setAttribute("content", C.tagline);
  $("brandName").textContent = C.name;
  $("heroEyebrow").textContent = C.eyebrow;
  $("heroTitle").textContent = C.name;
  $("heroTag").textContent = C.tagline;
  $("stripAddress").textContent = C.address;
  $("stripPhone").textContent = C.phone;
  $("stripPhone").href = "tel:" + C.phone.replace(/[^\d+]/g, "");
  $("stripService").textContent = C.deliveryNote;
  $("aboutTitle").textContent = C.aboutTitle || "About us";
  $("aboutText").textContent = C.about;
  $("addressText").textContent = C.address;
  $("callLink").textContent = "Call " + C.phone;
  $("callLink").href = "tel:" + C.phone.replace(/[^\d+]/g, "");
  $("mapLink").href = C.mapLink;
  if (C.instagram) { $("socialLink").href = C.instagram; } else { $("socialLink").parentNode.hidden = true; }
  $("footerText").textContent = "© " + new Date().getFullYear() + " " + C.name;

  $("bagIcon").innerHTML = ICON.bag;
  $("burger").innerHTML = ICON.menu;
  $("closeCart").innerHTML = ICON.close;
  $("fabWhatsapp").innerHTML = ICON.chat;

  var waBase = "https://wa.me/" + C.whatsapp;
  var greet = waBase + "?text=" + encodeURIComponent("Hello " + C.name + ", I would like to place an order.");
  $("heroWhatsapp").href = greet;
  $("fabWhatsapp").href = greet;
  $("waLink").href = greet;

  /* Hero photo */
  if (C.heroImage) {
    var hi = $("heroImg");
    hi.src = C.heroImage;
    hi.hidden = false;
    $("home").classList.add("has-img");
  }

  /* About photo */
  if (C.aboutImage) {
    var ai = $("aboutImg");
    ai.src = C.aboutImage;
    ai.alt = C.name;
    ai.hidden = false;
    $("aboutGrid").classList.remove("no-img");
  }

  /* Stats */
  $("stats").innerHTML = (C.stats || []).map(function (s) {
    return '<div class="stat"><strong>' + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></div>";
  }).join("");

  /* Hours */
  $("hoursList").innerHTML = (C.hours || []).map(function (h) {
    return "<li><span>" + esc(h.day) + "</span><span>" + esc(h.time) + "</span></li>";
  }).join("");

  /* Map */
  if (C.mapEmbed) {
    $("mapFrame").src = C.mapEmbed;
    $("mapBox").hidden = false;
  }

  /* Reviews */
  if (C.testimonials && C.testimonials.length) {
    $("quotes").innerHTML = C.testimonials.map(function (t) {
      return '<blockquote class="quote"><p>“' + esc(t.quote) + "”</p><cite>" + esc(t.name) + "</cite></blockquote>";
    }).join("");
    $("reviews").hidden = false;
  }

  /* Gallery */
  if (C.gallery && C.gallery.length) {
    $("galleryGrid").innerHTML = C.gallery.map(function (src, i) {
      return '<figure><img src="' + esc(src) + '" alt="' + esc(C.name) + " photo " + (i + 1) + '" loading="lazy" decoding="async" data-kind="gallery"></figure>';
    }).join("");
    $("gallery").hidden = false;
  }

  /* If a photo file is missing or misspelled, quietly fall back */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG") return;
    var k = t.getAttribute("data-kind");
    if (k === "dish") { t.closest(".dish").classList.add("no-img"); t.remove(); }
    else if (k === "gallery") {
      t.closest("figure").remove();
      if (!$("galleryGrid").children.length) $("gallery").hidden = true;
    }
    else if (k === "hero") { $("home").classList.remove("has-img"); t.hidden = true; }
    else if (k === "about") { $("aboutGrid").classList.add("no-img"); t.hidden = true; }
  }, true);

  /* ---------- Menu ---------- */
  var items = C.items || [];
  var byName = {};
  items.forEach(function (it) { byName[it.name] = it; });
  var activeCat = "All";

  function renderTabs() {
    var cats = ["All"];
    items.forEach(function (i) { if (cats.indexOf(i.category) < 0) cats.push(i.category); });
    $("menuFilters").innerHTML = cats.length > 2 ? cats.map(function (c) {
      return '<button class="tab' + (c === activeCat ? " active" : "") + '" role="tab" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("") : "";
  }

  function renderMenu() {
    $("menuGrid").innerHTML = items.map(function (it, idx) {
      if (activeCat !== "All" && it.category !== activeCat) return "";
      var img = it.image
        ? '<img class="dish-img" src="' + esc(it.image) + '" alt="' + esc(it.name) + '" loading="lazy" decoding="async" data-kind="dish">'
        : "";
      return '<article class="dish' + (it.image ? "" : " no-img") + '">' + img +
        '<div class="dish-main"><h3 class="dish-name">' + esc(it.name) +
        (it.popular ? '<span class="tag">Popular</span>' : "") + "</h3>" +
        '<p class="dish-desc">' + esc(it.desc) + "</p></div>" +
        '<div class="dish-side"><span class="dish-price">' + money(it.price) + "</span>" +
        '<button class="add" data-add="' + idx + '" aria-label="Add ' + esc(it.name) + ' to order">+</button></div></article>';
    }).join("");
  }

  $("menuFilters").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.getAttribute("data-cat");
    renderTabs(); renderMenu();
  });

  $("menuGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    var it = items[+b.getAttribute("data-add")];
    cart[it.name] = (cart[it.name] || 0) + 1;
    saveCart(); renderCart();
    toast(it.name + " added");
  });

  /* ---------- Order basket ---------- */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("rt_cart") || "{}") || {}; } catch (e) { cart = {}; }
  function saveCart() { try { localStorage.setItem("rt_cart", JSON.stringify(cart)); } catch (e) {} }
  function cartNames() { return Object.keys(cart).filter(function (n) { return cart[n] > 0 && byName[n]; }); }

  function renderCart() {
    var names = cartNames(), total = 0, count = 0;
    if (!names.length) {
      $("cartItems").innerHTML = '<p class="empty">Your order is empty.<br>Add a dish from the menu to get started.</p>';
    } else {
      $("cartItems").innerHTML = names.map(function (n) {
        var it = byName[n], q = cart[n];
        total += it.price * q; count += q;
        return '<div class="line"><div><div class="line-name">' + esc(n) + '</div><div class="line-price">' + money(it.price) + ' each</div></div>' +
          '<div class="qty"><button data-dec="' + esc(n) + '" aria-label="Remove one">−</button><span>' + q +
          '</span><button data-inc="' + esc(n) + '" aria-label="Add one">+</button></div></div>';
      }).join("");
    }
    $("cartCount").textContent = count;
    $("cartTotal").textContent = money(total);
    $("checkoutBtn").disabled = !names.length;
    $("orderBarCount").textContent = count + (count === 1 ? " item" : " items") + " · View order";
    $("orderBarTotal").textContent = money(total);
    $("orderBar").classList.toggle("show", count > 0);
  }

  $("cartItems").addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) cart[inc.getAttribute("data-inc")]++;
    if (dec) { var n = dec.getAttribute("data-dec"); cart[n] = Math.max(0, cart[n] - 1); }
    saveCart(); renderCart();
  });
  $("clearCart").addEventListener("click", function () { cart = {}; saveCart(); renderCart(); });

  $("checkoutBtn").addEventListener("click", function () {
    var names = cartNames();
    if (!names.length) return;
    var total = 0;
    var msg = "Hello " + C.name + ", I would like to order:\n\n";
    names.forEach(function (n) {
      var it = byName[n], q = cart[n];
      total += it.price * q;
      msg += "- " + q + " x " + n + " (" + money(it.price * q) + ")\n";
    });
    msg += "\nTotal: " + money(total);
    var who = $("custName").value.trim(), note = $("custNote").value.trim();
    if (who) msg += "\nName: " + who;
    if (note) msg += "\nDelivery / note: " + note;
    window.open(waBase + "?text=" + encodeURIComponent(msg), "_blank");
  });

  /* ---------- Drawer, nav, toast ---------- */
  function openCart() {
    $("drawer").classList.add("open"); $("drawer").setAttribute("aria-hidden", "false");
    $("overlay").classList.add("show"); document.body.classList.add("lock");
  }
  function closeCart() {
    $("drawer").classList.remove("open"); $("drawer").setAttribute("aria-hidden", "true");
    $("overlay").classList.remove("show"); document.body.classList.remove("lock");
  }
  $("cartBtn").addEventListener("click", openCart);
  $("orderBar").addEventListener("click", openCart);
  $("closeCart").addEventListener("click", closeCart);
  $("overlay").addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  $("burger").addEventListener("click", function () {
    var open = $("nav").classList.toggle("open");
    $("burger").setAttribute("aria-expanded", open);
    $("burger").innerHTML = open ? ICON.close : ICON.menu;
  });
  $("nav").addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      $("nav").classList.remove("open");
      $("burger").setAttribute("aria-expanded", "false");
      $("burger").innerHTML = ICON.menu;
    }
  });

  function toast(text) {
    var old = document.querySelector(".toast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast"; t.textContent = text;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1900);
  }

  /* ---------- Start ---------- */
  renderTabs(); renderMenu(); renderCart();
})();
