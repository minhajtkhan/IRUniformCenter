/* ==========================================================================
   IR Uniform Center — Interactive Frontend Controller
   ========================================================================== */

(() => {
  const {
    navigation,
    heroSlides,
    products,
    homepageCollections,
    brands,
    testimonials,
    shopShowcase,
    instagramPosts
  } = window.IRData;
  const P = window.IRPlaceholders;

  const FREE_SHIPPING_THRESHOLD = 7499;

  // ---------- Persistent State ----------
  const loadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const state = {
    cart: loadJSON("ir_uniform_cart_v1", []),
    wishlist: loadJSON("ir_uniform_wishlist_v1", []),
    promoCode: null,
    heroIndex: 0,
    heroTimer: null,
    testIndex: 0,
    activeCollection: "all"
  };

  const saveState = () => {
    try {
      localStorage.setItem("ir_uniform_cart_v1", JSON.stringify(state.cart));
      localStorage.setItem("ir_uniform_wishlist_v1", JSON.stringify(state.wishlist));
    } catch {
      // Ignore storage quota issues in private mode
    }
  };

  // ---------- Utilities ----------
  const formatPKR = (amount) =>
    "Rs." + Number(amount).toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const findProduct = (id) => products.find((p) => p.id === id);

  let toastTimer = null;
  const showToast = (msg) => {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  };

  // ---------- Overlay Management ----------
  const backdrop = document.getElementById("backdrop");
  const overlays = [
    document.getElementById("mobileMenuDrawer"),
    document.getElementById("cartDrawer"),
    document.getElementById("wishlistDrawer"),
    document.getElementById("searchOverlay"),
    document.getElementById("quickViewModal"),
    document.getElementById("collectionModal"),
    document.getElementById("welcomeModal")
  ];

  const closeAllOverlays = () => {
    overlays.forEach((el) => el && el.classList.remove("is-open"));
    backdrop.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  };

  const openOverlay = (el) => {
    closeAllOverlays();
    if (!el) return;
    el.classList.add("is-open");
    backdrop.classList.add("is-open");
    document.body.classList.add("no-scroll");
  };

  backdrop.addEventListener("click", closeAllOverlays);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  // ---------- 1. Render Navigation (Desktop Mega Menu + Mobile Drawer) ----------
  const renderNavigation = () => {
    const desktopNav = document.getElementById("desktopNavList");
    const mobileNav = document.getElementById("mobileNavList");

    desktopNav.innerHTML = navigation
      .map((item) => {
        const chevron = item.mega
          ? `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>`
          : "";
        const megaHtml = item.mega
          ? `<div class="mega-menu">
               <div class="mega-menu__grid">
                 ${item.mega
                   .map(
                     (col) => `
                   <div>
                     <h4 class="mega-menu__title">${col.title}</h4>
                     <ul class="mega-menu__links">
                       ${col.links
                         .map(
                           (lnk) =>
                             `<li><a href="javascript:void(0)" data-open-collection="${lnk.collection}">${lnk.label}</a></li>`
                         )
                         .join("")}
                     </ul>
                   </div>`
                   )
                   .join("")}
               </div>
             </div>`
          : "";

        return `
          <li class="nav-item">
            <a href="javascript:void(0)" class="nav-link ${item.isSale ? "nav-link--sale" : ""}" data-open-collection="${item.collection}">
              <span>${item.label}</span>${chevron}
            </a>
            ${megaHtml}
          </li>`;
      })
      .join("");

    mobileNav.innerHTML = navigation
      .map(
        (item) => `
        <li>
          <a href="javascript:void(0)" data-open-collection="${item.collection}" class="${item.isSale ? "nav-link--sale" : ""}">
            <span>${item.label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
          </a>
        </li>`
      )
      .join("");
  };

  // ---------- 2. Render & Control Hero Slideshow ----------
  const renderHero = () => {
    const slidesWrap = document.getElementById("heroSlides");
    const dotsWrap = document.getElementById("heroDots");

    slidesWrap.innerHTML = heroSlides
      .map(
        (s, i) => `
        <article class="hero-slide" aria-label="Slide ${i + 1}">
          <img src="${s.img}" alt="${s.title}" class="hero-slide__img" />
          <div class="hero-slide__overlay"></div>
          <div class="hero-slide__content">
            <span class="hero-slide__eyebrow">${s.eyebrow}</span>
            <h2 class="hero-slide__title">${s.title}</h2>
            <p class="hero-slide__subtitle">${s.subtitle}</p>
            <div class="hero-slide__actions">
              <button class="btn btn--secondary" data-open-collection="${s.btn1.collection}">${s.btn1.label}</button>
              <button class="btn btn--secondary" data-open-collection="${s.btn2.collection}">${s.btn2.label}</button>
            </div>
          </div>
        </article>`
      )
      .join("");

    dotsWrap.innerHTML = heroSlides
      .map(
        (_, i) =>
          `<button class="hero-dot ${i === 0 ? "is-active" : ""}" data-hero-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`
      )
      .join("");

    const goToSlide = (idx) => {
      state.heroIndex = (idx + heroSlides.length) % heroSlides.length;
      slidesWrap.style.transform = `translateX(-${state.heroIndex * 100}%)`;
      dotsWrap.querySelectorAll(".hero-dot").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === state.heroIndex);
      });
    };

    const startAutoplay = () => {
      clearInterval(state.heroTimer);
      state.heroTimer = setInterval(() => goToSlide(state.heroIndex + 1), 4200);
    };

    document.getElementById("heroPrev").addEventListener("click", () => {
      goToSlide(state.heroIndex - 1);
      startAutoplay();
    });
    document.getElementById("heroNext").addEventListener("click", () => {
      goToSlide(state.heroIndex + 1);
      startAutoplay();
    });
    dotsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hero-dot]");
      if (!btn) return;
      goToSlide(Number(btn.dataset.heroDot));
      startAutoplay();
    });

    const sliderEl = document.getElementById("heroSlider");
    sliderEl.addEventListener("mouseenter", () => clearInterval(state.heroTimer));
    sliderEl.addEventListener("mouseleave", startAutoplay);
    startAutoplay();
  };

  // ---------- 3. Product Card Template (Minimog Style 1) ----------
  const productCardHTML = (p) => {
    const isWished = state.wishlist.includes(p.id);
    const discountPct =
      p.compareAt && p.compareAt > p.price ? Math.round(((p.compareAt - p.price) / p.compareAt) * 100) : 0;

    const badgeHTML =
      p.badge === "SALE" && discountPct > 0
        ? `<span class="badge badge--sale">-${discountPct}%</span>`
        : p.badge === "NEW"
        ? `<span class="badge badge--new">NEW</span>`
        : "";

    const swatchesHTML =
      p.colors && p.colors.length > 1
        ? `<div class="product-card__swatches" aria-label="Available colors">
             ${p.colors
               .map(
                 (c, idx) => `
               <button class="swatch ${idx === 0 ? "is-selected" : ""}" title="${c.name}" aria-label="${c.name}" data-swatch-btn>
                 <span class="swatch__dot" style="background:${c.hex};"></span>
               </button>`
               )
               .join("")}
           </div>`
        : "";

    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-card__media">
          <div class="product-card__badges">${badgeHTML}</div>
          <img src="${p.img}" alt="${p.title}" class="product-card__img" data-quick-view="${p.id}" loading="lazy" />

          <div class="product-card__floating">
            <button class="card-circle-btn ${isWished ? "is-active" : ""}" data-toggle-wishlist="${p.id}" title="Add to wishlist" aria-label="Toggle wishlist">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <button class="card-circle-btn" data-quick-view="${p.id}" title="Quick view" aria-label="Quick view">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          </div>

          <div class="product-card__quickbar">
            <button class="product-card__quickbtn" ${
              p.hasOptions ? `data-quick-view="${p.id}"` : `data-quick-add="${p.id}"`
            }>
              ${p.hasOptions ? "Select options" : "Quick Add"}
            </button>
          </div>
        </div>

        <span class="product-card__category">${p.category}</span>
        <h3 class="product-card__title" data-quick-view="${p.id}">${p.title}</h3>
        <div class="product-card__price">
          <span class="${p.compareAt ? "price--sale" : "price--current"}">${formatPKR(p.price)}</span>
          ${p.compareAt ? `<span class="price--compare">${formatPKR(p.compareAt)}</span>` : ""}
        </div>
        ${swatchesHTML}
      </article>`;
  };

  // ---------- 4. Render All Homepage Collection Sections ----------
  const renderHomepageCollections = () => {
    homepageCollections.forEach((col) => {
      const mount = document.querySelector(`[data-collection-mount="${col.id}"]`);
      if (!mount) return;
      const items = products.filter((p) => p.collections.includes(col.id)).slice(0, col.limit);
      mount.innerHTML = `
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${col.title}</h2>
            <a href="javascript:void(0)" class="section-view-all" data-open-collection="${col.id}">View All</a>
          </div>
          <div class="product-grid">
            ${items.map(productCardHTML).join("")}
          </div>
        </div>`;
    });
  };

  // ---------- 5. Render Marquees, Promo Banners, Shop Showcase, Testimonials, Instagram, Brands ----------
  const renderStaticSections = () => {
    // Brand Scrolling Marquee (doubled for seamless loop)
    const brandPills = brands
      .map((b) => `<div class="brand-pill"><img src="${P.brandBadge(b.name, b.color)}" alt="${b.name}" /></div>`)
      .join("");
    document.getElementById("brandMarqueeTrack").innerHTML = brandPills + brandPills;

    // Navy Gradient Trust Marquee
    const trustPhrases = [
      "FREE SHIPPING ABOVE PKR 7,499",
      "100% SECURE PAYMENTS",
      "EASY CHECKOUT",
      "PREMIUM QUALITY STITCHING",
      "7-DAY EASY SIZE EXCHANGE",
      "NATIONWIDE DELIVERY"
    ];
    const trustHTML = trustPhrases
      .map((t) => `<span class="trust-item"><span class="trust-item__dot"></span>${t}</span>`)
      .join("");
    document.getElementById("trustMarqueeTrack").innerHTML = trustHTML + trustHTML;

    // Mid-page & Gift Promo Banner Dummy Images
    document.getElementById("midPromoImg").src = P.heroBanner({
      bg1: "#0c1c4f",
      bg2: "#1b3380",
      accent: "#fbde00",
      tag: "BULK ORDERS",
      label: "DUMMY PROMO BANNER 01"
    });
    document.getElementById("giftPromoImg").src = P.heroBanner({
      bg1: "#181f38",
      bg2: "#2d3b66",
      accent: "#60a5fa",
      tag: "UNIFORM BUNDLES",
      label: "DUMMY PROMO BANNER 02"
    });

    // Our Shop Showcase
    document.getElementById("shopShowcaseGrid").innerHTML = shopShowcase
      .map(
        (tile) => `
        <div class="shop-tile">
          <img src="${tile.img}" alt="${tile.title}" loading="lazy" />
          <div class="shop-tile__caption">
            <h4>${tile.title}</h4>
            <p>${tile.subtitle}</p>
          </div>
        </div>`
      )
      .join("");

    // Testimonials Carousel
    const track = document.getElementById("testimonialsTrack");
    track.innerHTML = testimonials
      .map(
        (t) => `
        <article class="testimonial-card">
          <div>
            <div class="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <h3 class="testimonial-title">${t.title}</h3>
            <p class="testimonial-text">“${t.text}”</p>
          </div>
          <div class="testimonial-author">
            <strong>${t.author}</strong>
            <span class="testimonial-verified">✓ Verified Buyer</span>
          </div>
        </article>`
      )
      .join("");

    const updateTestimonials = () => {
      const visible = window.innerWidth <= 600 ? 1 : window.innerWidth <= 1140 ? 2 : 3;
      const maxIdx = Math.max(0, testimonials.length - visible);
      if (state.testIndex > maxIdx) state.testIndex = 0;
      if (state.testIndex < 0) state.testIndex = maxIdx;
      const card = track.querySelector(".testimonial-card");
      const shift = card ? (card.offsetWidth + 22) * state.testIndex : 0;
      track.style.transform = `translateX(-${shift}px)`;
      document.getElementById("testFraction").textContent = `${state.testIndex + 1} / ${maxIdx + 1}`;
    };

    document.getElementById("testPrev").addEventListener("click", () => {
      state.testIndex -= 1;
      updateTestimonials();
    });
    document.getElementById("testNext").addEventListener("click", () => {
      state.testIndex += 1;
      updateTestimonials();
    });
    window.addEventListener("resize", updateTestimonials);
    setTimeout(updateTestimonials, 50);

    // Instagram Gallery
    document.getElementById("instagramGrid").innerHTML = instagramPosts
      .map(
        (post) => `
        <a href="javascript:void(0)" class="insta-tile" data-toast="Viewing @iruniformcenter — ${post.title}">
          <img src="${P.galleryTile(post.title, post.subtitle, post.bg, post.accent)}" alt="${post.title}" loading="lazy" />
          <div class="insta-tile__overlay">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            <span>@iruniformcenter</span>
          </div>
        </a>`
      )
      .join("");

    // Bottom Brands Grid
    document.getElementById("bottomBrandsGrid").innerHTML = brands
      .slice(0, 6)
      .map(
        (b) => `
        <div class="brands-grid__item">
          <img src="${P.brandBadge(b.name, b.color)}" alt="${b.name}" loading="lazy" />
        </div>`
      )
      .join("");
  };

  // ---------- 6. Live Sale Countdown Timer ----------
  const startCountdown = () => {
    // 2 days, 14 hrs, 38 mins from initial page load
    const target = Date.now() + (2 * 86400 + 14 * 3600 + 38 * 60 + 45) * 1000;
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      document.getElementById("cdDays").textContent = pad(days);
      document.getElementById("cdHours").textContent = pad(hours);
      document.getElementById("cdMins").textContent = pad(mins);
      document.getElementById("cdSecs").textContent = pad(secs);
    };
    tick();
    setInterval(tick, 1000);
  };

  // ---------- 7. Cart Logic & Rendering ----------
  const addToCart = (productId, size, color, qty = 1) => {
    const p = findProduct(productId);
    if (!p) return;
    const chosenSize = size || (p.sizes ? p.sizes[0] : "Standard");
    const chosenColor = color || (p.colors ? p.colors[0].name : "Default");
    const key = `${p.id}__${chosenSize}__${chosenColor}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: p.id,
        title: p.title,
        price: p.price,
        img: p.img,
        size: chosenSize,
        color: chosenColor,
        qty
      });
    }
    saveState();
    renderCart();
    openOverlay(document.getElementById("cartDrawer"));
    showToast(`Added "${p.title}" to cart`);
  };

  const renderCart = () => {
    const totalCount = state.cart.reduce((acc, i) => acc + i.qty, 0);
    const subtotal = state.cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    const discount = state.promoCode === "WELCOME10" ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal - discount);

    // Update header & mobile badges
    const badge = document.getElementById("cartBadge");
    badge.textContent = totalCount;
    badge.classList.toggle("is-empty", totalCount === 0);
    document.getElementById("cartDrawerCount").textContent = totalCount;
    document.getElementById("mobileCartCount").textContent = totalCount;

    // Free Shipping Bar
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    document.getElementById("shippingProgressFill").style.width = `${pct}%`;
    document.getElementById("shippingText").innerHTML =
      remaining === 0
        ? `🎉 Congratulations! You unlocked <strong>FREE SHIPPING</strong>!`
        : `Add <strong>${formatPKR(remaining)}</strong> more to unlock <strong>FREE SHIPPING</strong>!`;

    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="1.5" style="margin: 0 auto;">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <p>Your IR Uniform Center cart is currently empty.</p>
          <button class="btn btn--primary" data-open-collection="best-sellers">Browse Best Sellers</button>
        </div>`;
      footer.style.display = "none";
      return;
    }

    footer.style.display = "block";
    body.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.title}" class="cart-item__img" />
          <div>
            <h4 class="cart-item__title">${item.title}</h4>
            <p class="cart-item__meta">Size: ${item.size} • Color: ${item.color}</p>
            <p class="cart-item__price">${formatPKR(item.price * item.qty)}</p>
            <div class="cart-item__controls">
              <div class="qty-stepper">
                <button data-cart-dec="${item.key}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button data-cart-inc="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-link" data-cart-remove="${item.key}">Remove</button>
            </div>
          </div>
        </div>`
      )
      .join("");

    document.getElementById("cartSubtotal").textContent = formatPKR(subtotal);
    const discRow = document.getElementById("cartDiscountRow");
    if (discount > 0) {
      discRow.style.display = "flex";
      document.getElementById("cartDiscountVal").textContent = `- ${formatPKR(discount)}`;
    } else {
      discRow.style.display = "none";
    }
    document.getElementById("cartTotal").textContent = formatPKR(total);
  };

  // ---------- 8. Wishlist Logic & Rendering ----------
  const toggleWishlist = (productId) => {
    const idx = state.wishlist.indexOf(productId);
    const p = findProduct(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed from wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved "${p ? p.title : "item"}" to wishlist`);
    }
    saveState();
    renderWishlist();
    syncWishlistButtons();
  };

  const syncWishlistButtons = () => {
    document.querySelectorAll("[data-toggle-wishlist]").forEach((btn) => {
      const wished = state.wishlist.includes(btn.dataset.toggleWishlist);
      btn.classList.toggle("is-active", wished);
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", wished ? "currentColor" : "none");
    });
  };

  const renderWishlist = () => {
    const count = state.wishlist.length;
    const badge = document.getElementById("wishlistBadge");
    badge.textContent = count;
    badge.classList.toggle("is-empty", count === 0);
    document.getElementById("wishlistDrawerCount").textContent = count;

    const body = document.getElementById("wishlistDrawerBody");
    if (count === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <p>No items saved to your wishlist yet.</p>
          <button class="btn btn--outline" data-close-all>Continue Shopping</button>
        </div>`;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => findProduct(id))
      .filter(Boolean)
      .map(
        (p) => `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.title}" class="cart-item__img" />
          <div>
            <h4 class="cart-item__title">${p.title}</h4>
            <p class="cart-item__price">${formatPKR(p.price)}</p>
            <div class="cart-item__controls">
              <button class="btn btn--primary" style="padding: 6px 12px; font-size: 12.5px;" data-quick-view="${p.id}">Select &amp; Add</button>
              <button class="remove-link" data-toggle-wishlist="${p.id}">Remove</button>
            </div>
          </div>
        </div>`
      )
      .join("");
  };

  // ---------- 9. Quick View Modal ----------
  const openQuickView = (productId) => {
    const p = findProduct(productId);
    if (!p) return;

    let selectedSize = p.sizes ? p.sizes[0] : "Standard";
    let selectedColor = p.colors ? p.colors[0].name : "Default";
    let qty = 1;

    const container = document.getElementById("quickViewContent");
    container.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-media">
          <img src="${p.img}" alt="${p.title}" />
        </div>
        <div class="quickview-info">
          <p class="quickview-sku">${p.category} • SKU: ${p.sku}</p>
          <h2 class="quickview-title">${p.title}</h2>
          <div class="product-card__price" style="font-size: 20px;">
            <span class="${p.compareAt ? "price--sale" : "price--current"}">${formatPKR(p.price)}</span>
            ${p.compareAt ? `<span class="price--compare" style="font-size: 16px;">${formatPKR(p.compareAt)}</span>` : ""}
          </div>
          <p class="quickview-desc">${p.desc}</p>

          ${
            p.colors && p.colors.length
              ? `<div class="option-group">
                   <span class="option-group__label">Color: <strong id="qvColorLabel">${selectedColor}</strong></span>
                   <div class="product-card__swatches" id="qvColors">
                     ${p.colors
                       .map(
                         (c, i) => `
                       <button class="swatch ${i === 0 ? "is-selected" : ""}" data-qv-color="${c.name}" title="${c.name}" style="width:26px;height:26px;">
                         <span class="swatch__dot" style="background:${c.hex};"></span>
                       </button>`
                       )
                       .join("")}
                   </div>
                 </div>`
              : ""
          }

          ${
            p.sizes && p.sizes.length
              ? `<div class="option-group">
                   <span class="option-group__label">Size: <strong id="qvSizeLabel">${selectedSize}</strong></span>
                   <div class="size-pills" id="qvSizes">
                     ${p.sizes
                       .map(
                         (sz, i) =>
                           `<button class="size-pill ${i === 0 ? "is-selected" : ""}" data-qv-size="${sz}">${sz}</button>`
                       )
                       .join("")}
                   </div>
                 </div>`
              : ""
          }

          <div style="display:flex; gap:12px; align-items:center; margin-top:22px;">
            <div class="qty-stepper" style="height:44px;">
              <button id="qvDec" style="height:44px;width:36px;">−</button>
              <span id="qvQty" style="min-width:34px;">1</span>
              <button id="qvInc" style="height:44px;width:36px;">+</button>
            </div>
            <button class="btn btn--navy" id="qvAddBtn" style="flex:1; height:44px;">Add to Cart</button>
          </div>
        </div>
      </div>`;

    const qvColors = container.querySelector("#qvColors");
    if (qvColors) {
      qvColors.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-qv-color]");
        if (!btn) return;
        selectedColor = btn.dataset.qvColor;
        container.querySelector("#qvColorLabel").textContent = selectedColor;
        qvColors.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("is-selected", s === btn));
      });
    }

    const qvSizes = container.querySelector("#qvSizes");
    if (qvSizes) {
      qvSizes.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-qv-size]");
        if (!btn) return;
        selectedSize = btn.dataset.qvSize;
        container.querySelector("#qvSizeLabel").textContent = selectedSize;
        qvSizes.querySelectorAll(".size-pill").forEach((s) => s.classList.toggle("is-selected", s === btn));
      });
    }

    container.querySelector("#qvDec").addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      container.querySelector("#qvQty").textContent = qty;
    });
    container.querySelector("#qvInc").addEventListener("click", () => {
      qty += 1;
      container.querySelector("#qvQty").textContent = qty;
    });
    container.querySelector("#qvAddBtn").addEventListener("click", () => {
      addToCart(p.id, selectedSize, selectedColor, qty);
    });

    openOverlay(document.getElementById("quickViewModal"));
  };

  // ---------- 10. Collection Browser & Sorting Modal ----------
  const collectionLabels = {
    all: "All Uniform Products",
    "best-sellers": "Best Sellers",
    "new-arrivals": "New Arrivals",
    sale: "Clearance & Live Sale",
    "school-uniforms": "School Uniforms",
    "medical-scrubs": "Medical Scrubs & Lab Coats",
    "winter-wear": "Winter Uniforms & Blazers",
    "sports-kits": "Sports & PE Kits",
    "corporate-wear": "Corporate & Hospitality Wear",
    "school-bags": "School Bags & Trolley Sets",
    accessories: "Ties, Belts, Socks & Badges"
  };

  const renderCollectionModal = (collectionId, sortMode = "featured") => {
    state.activeCollection = collectionId;
    let list =
      collectionId === "all"
        ? [...products]
        : collectionId === "sale"
        ? products.filter((p) => p.compareAt && p.compareAt > p.price)
        : products.filter((p) => p.collections.includes(collectionId));

    if (sortMode === "best-selling") {
      list.sort((a, b) => (b.collections.includes("best-sellers") ? 1 : 0) - (a.collections.includes("best-sellers") ? 1 : 0));
    } else if (sortMode === "alpha-asc") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortMode === "alpha-desc") {
      list.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortMode === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    document.getElementById("collectionModalTitle").textContent = collectionLabels[collectionId] || "Collection";
    document.getElementById("collectionModalCount").textContent = `Showing ${list.length} item${list.length === 1 ? "" : "s"}`;
    document.getElementById("collectionModalGrid").innerHTML = list.map(productCardHTML).join("");
  };

  document.getElementById("collectionSort").addEventListener("change", (e) => {
    renderCollectionModal(state.activeCollection, e.target.value);
  });

  // ---------- 11. Live Predictive Search Overlay ----------
  const searchInput = document.getElementById("searchInput");
  const renderSearch = (query = "") => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? products.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q)
        )
      : products.filter((p) => p.collections.includes("best-sellers")).slice(0, 4);

    document.getElementById("searchMeta").textContent = q
      ? `${matches.length} result${matches.length === 1 ? "" : "s"} found for "${query.trim()}"`
      : "Popular products at IR Uniform Center";

    document.getElementById("searchResultsGrid").innerHTML = matches.length
      ? matches.slice(0, 8).map(productCardHTML).join("")
      : `<p style="grid-column:1/-1; color:#666; padding:18px 0;">No uniforms matched "${query.trim()}". Try searching "shirt", "scrub", "blazer", or "bag".</p>`;
  };

  searchInput.addEventListener("input", (e) => renderSearch(e.target.value));

  const openSearch = () => {
    openOverlay(document.getElementById("searchOverlay"));
    renderSearch(searchInput.value);
    setTimeout(() => searchInput.focus(), 80);
  };

  // ---------- 12. Global Delegated Click Events ----------
  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close-all]");
    if (closeBtn) {
      closeAllOverlays();
      return;
    }

    const colTrigger = e.target.closest("[data-open-collection]");
    if (colTrigger) {
      e.preventDefault();
      document.getElementById("collectionSort").value = "featured";
      renderCollectionModal(colTrigger.dataset.openCollection, "featured");
      openOverlay(document.getElementById("collectionModal"));
      return;
    }

    const qvTrigger = e.target.closest("[data-quick-view]");
    if (qvTrigger) {
      openQuickView(qvTrigger.dataset.quickView);
      return;
    }

    const qaTrigger = e.target.closest("[data-quick-add]");
    if (qaTrigger) {
      addToCart(qaTrigger.dataset.quickAdd);
      return;
    }

    const wishTrigger = e.target.closest("[data-toggle-wishlist]");
    if (wishTrigger) {
      toggleWishlist(wishTrigger.dataset.toggleWishlist);
      return;
    }

    const swatchBtn = e.target.closest("[data-swatch-btn]");
    if (swatchBtn) {
      const parent = swatchBtn.parentElement;
      parent.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("is-selected", s === swatchBtn));
      return;
    }

    const inc = e.target.closest("[data-cart-inc]");
    if (inc) {
      const item = state.cart.find((i) => i.key === inc.dataset.cartInc);
      if (item) {
        item.qty += 1;
        saveState();
        renderCart();
      }
      return;
    }

    const dec = e.target.closest("[data-cart-dec]");
    if (dec) {
      const idx = state.cart.findIndex((i) => i.key === dec.dataset.cartDec);
      if (idx >= 0) {
        if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
        else state.cart.splice(idx, 1);
        saveState();
        renderCart();
      }
      return;
    }

    const rem = e.target.closest("[data-cart-remove]");
    if (rem) {
      state.cart = state.cart.filter((i) => i.key !== rem.dataset.cartRemove);
      saveState();
      renderCart();
      return;
    }

    const toastTrigger = e.target.closest("[data-toast]");
    if (toastTrigger) {
      showToast(toastTrigger.dataset.toast);
    }
  });

  // Header & Floating Buttons
  document.getElementById("openMobileMenuBtn").addEventListener("click", () =>
    openOverlay(document.getElementById("mobileMenuDrawer"))
  );
  document.getElementById("openSearchBtn").addEventListener("click", openSearch);
  document.getElementById("openSearchMobileBtn").addEventListener("click", openSearch);
  document.getElementById("openCartBtn").addEventListener("click", () =>
    openOverlay(document.getElementById("cartDrawer"))
  );
  document.getElementById("mobileCartBtn").addEventListener("click", () =>
    openOverlay(document.getElementById("cartDrawer"))
  );
  document.getElementById("openWishlistBtn").addEventListener("click", () =>
    openOverlay(document.getElementById("wishlistDrawer"))
  );
  document.getElementById("mobileWishlistBtn").addEventListener("click", () =>
    openOverlay(document.getElementById("wishlistDrawer"))
  );
  document.getElementById("accountBtn").addEventListener("click", () =>
    showToast("Customer Account & Order Portal — Frontend Demo")
  );
  document.getElementById("openWelcomeOfferBtn").addEventListener("click", () =>
    openOverlay(document.getElementById("welcomeModal"))
  );
  document.getElementById("floatingWhatsappBtn").addEventListener("click", () =>
    showToast("WhatsApp IR Uniform Center: 0300-1401299")
  );
  document.getElementById("footerWhatsappLink").addEventListener("click", () =>
    showToast("WhatsApp IR Uniform Center: 0300-1401299")
  );

  // Promo Code & Simulated Checkout
  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    if (code === "WELCOME10") {
      state.promoCode = "WELCOME10";
      renderCart();
      showToast("Promo code WELCOME10 applied — 10% OFF!");
    } else {
      showToast("Try code WELCOME10 for 10% off your first order");
    }
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    showToast("Frontend Demo: Order summary ready! Thank you for shopping at IR Uniform Center.");
    state.cart = [];
    state.promoCode = null;
    saveState();
    renderCart();
    closeAllOverlays();
  });

  // Footer Newsletter
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    const msg = document.getElementById("newsletterMsg");
    msg.textContent = `Subscribed ${input.value}! Use code WELCOME10 at checkout for 10% off.`;
    input.value = "";
    showToast("Subscribed to IR Uniform Center newsletter!");
  });

  // Welcome 10% Off Popup Form
  document.getElementById("welcomeOfferForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("welcomeModalBody").innerHTML = `
      <span class="welcome-badge">You are in!</span>
      <h2 style="font-size: 26px; font-weight: 600; margin-bottom: 8px;">Here is your 10% off code</h2>
      <p style="font-size: 14.5px; color: #555;">Enter this code inside your shopping cart for an instant 10% discount.</p>
      <div class="welcome-code-box">WELCOME10</div>
      <button class="btn btn--navy" id="applyWelcomeCodeBtn" style="width:100%;">Apply &amp; Start Shopping</button>`;
    document.getElementById("applyWelcomeCodeBtn").addEventListener("click", () => {
      state.promoCode = "WELCOME10";
      renderCart();
      closeAllOverlays();
      showToast("WELCOME10 activated for your cart!");
    });
  });

  // Sticky Header Shadow on Scroll
  window.addEventListener(
    "scroll",
    () => {
      document.getElementById("siteHeader").classList.toggle("is-scrolled", window.scrollY > 20);
    },
    { passive: true }
  );

  // ---------- Initialize Storefront ----------
  renderNavigation();
  renderHero();
  renderHomepageCollections();
  renderStaticSections();
  startCountdown();
  renderCart();
  renderWishlist();
})();
