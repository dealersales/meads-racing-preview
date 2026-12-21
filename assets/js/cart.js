/* Basket for the Meads Racing preview shop.
   Shopify stays the till: the basket is kept in localStorage and the
   checkout button posts it to the store's own cart permalink, so payment,
   stock and shipping are all still Shopify's. */
(function () {
  var SHOP = "https://meads-racing.myshopify.com";
  var BASE = location.pathname.indexOf("/shop/") > -1 ? "../" : "";
  var KEY = "meads_basket_v1";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function write(cart) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    render();
  }
  function gbp(n) {
    return "\u00a3" + (Math.round(n * 100) / 100).toLocaleString("en-GB", {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
  }

  var drawer = document.getElementById("cartDrawer");
  var itemsEl = document.getElementById("cartItems");
  var totalEl = document.getElementById("cartTotal");
  var countEl = document.getElementById("cartCount");
  var checkoutEl = document.getElementById("cartCheckout");
  var btn = document.getElementById("cartBtn");
  var closeBtn = document.getElementById("cartClose");

  function count(cart) {
    return Object.keys(cart).reduce(function (n, k) { return n + cart[k].qty; }, 0);
  }

  function render() {
    var cart = read();
    var keys = Object.keys(cart);
    if (countEl) countEl.textContent = count(cart);
    if (!itemsEl) return;
    if (!keys.length) {
      itemsEl.innerHTML = '<p class="cart-empty">Your basket is empty. <a href="' + BASE + 'shop.html">Browse the shop</a>.</p>';
      totalEl.textContent = "\u00a30";
      checkoutEl.removeAttribute("href");
      checkoutEl.classList.add("is-disabled");
      return;
    }
    var total = 0, rows = [], parts = [];
    keys.sort().forEach(function (id) {
      var it = cart[id];
      total += it.price * it.qty;
      parts.push(id + ":" + it.qty);
      rows.push(
        '<div class="cart-row">' +
          '<img src="' + BASE + it.image.replace(/^(\.\.\/)+/, "") + '" alt="" width="64" height="64">' +
          '<div class="cart-row-body">' +
            '<a class="cart-row-title" href="' + BASE + 'shop/' + it.handle + '.html">' + it.title + '</a>' +
            (it.variant ? '<span class="muted small">' + it.variant + '</span>' : '') +
            '<div class="cart-row-controls">' +
              '<button type="button" class="qty" data-id="' + id + '" data-d="-1" aria-label="Decrease quantity">&minus;</button>' +
              '<span>' + it.qty + '</span>' +
              '<button type="button" class="qty" data-id="' + id + '" data-d="1" aria-label="Increase quantity">+</button>' +
              '<button type="button" class="cart-remove" data-id="' + id + '">Remove</button>' +
            '</div>' +
          '</div>' +
          '<b>' + gbp(it.price * it.qty) + '</b>' +
        '</div>');
    });
    itemsEl.innerHTML = rows.join("");
    totalEl.textContent = gbp(total);
    checkoutEl.href = SHOP + "/cart/" + parts.join(",");
    checkoutEl.classList.remove("is-disabled");
  }

  function add(payload) {
    var cart = read();
    var id = String(payload.id);
    if (cart[id]) {
      cart[id].qty += 1;
    } else {
      cart[id] = {qty: 1, title: payload.title, price: payload.price, image: payload.image,
                  handle: payload.handle || "", variant: payload.variant || ""};
    }
    write(cart);
    open();
  }

  function open() {
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
  function close() {
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".js-add") : null;
    if (t && !t.disabled) {
      var sel = document.getElementById("variantSel");
      var opt = sel ? sel.options[sel.selectedIndex] : null;
      var path = (t.dataset.image || "").replace(/^(\.\.\/)+/, "");
      var p = {
        id: t.dataset.variant,
        price: parseFloat(t.dataset.price || "0"),
        title: t.dataset.title,
        image: path,
        handle: location.pathname.indexOf("/shop/") > -1 ? location.pathname.split("/").pop().replace(".html", "") : "",
        variant: t.dataset.variantLabel || (opt && opt.value === t.dataset.variant ? opt.textContent.replace(" — out of stock", "") : "")
      };
      add(p);
      return;
    }
    var q = e.target.closest ? e.target.closest(".qty") : null;
    if (q) {
      var cart = read(), id = q.dataset.id;
      if (cart[id]) {
        cart[id].qty += parseInt(q.dataset.d, 10);
        if (cart[id].qty < 1) delete cart[id];
        write(cart);
      }
      return;
    }
    var r = e.target.closest ? e.target.closest(".cart-remove") : null;
    if (r) {
      var c = read();
      delete c[r.dataset.id];
      write(c);
      return;
    }
    if (e.target === drawer) close();
  });

  if (btn) btn.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  render();
})();
