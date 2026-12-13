// ===== EDIT THIS SECTION FOR EACH BRAND =====
    const WHATSAPP_NUMBER = "";   // e.g. country code + number, digits only
    const CURRENCY = "KSh";
    const SIZES = ["S", "M", "L", "XL"];
    // image: leave "" for a placeholder, or use a file path such as "images/tee.jpg"
    const PRODUCTS = [
      { name: "Loop Logo Tee",    type: "Tops",        price: 1500, colour: "#33415c", image: "" },
      { name: "Heavy Hoodie",     type: "Tops",        price: 3800, colour: "#5b3a29", image: "" },
      { name: "Cargo Pants",      type: "Bottoms",     price: 3200, colour: "#4a5a3a", image: "" },
      { name: "Relaxed Shorts",   type: "Bottoms",     price: 1800, colour: "#6b2d5c", image: "" },
      { name: "Six Panel Cap",    type: "Accessories", price: 900,  colour: "#a33b20", image: "", sizes: ["One size"] },
      { name: "Canvas Tote",      type: "Accessories", price: 1100, colour: "#1f6f6b", image: "", sizes: ["One size"] }
    ];

    // ===== STORE LOGIC =====
    const $ = (id) => document.getElementById(id);
    const money = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;
    let bag = [];

    function showProducts(type) {
      $("grid").innerHTML = PRODUCTS.map((p, i) => ({ p, i }))
        .filter(({ p }) => type === "All" || p.type === type)
        .map(({ p, i }) => `
          <article class="product">
            ${p.image
              ? `<img class="pic" src="${p.image}" alt="${p.name}">`
              : `<div class="pic" style="background:${p.colour}" aria-hidden="true">NL / 0${i + 1}</div>`}
            <h3>${p.name}</h3>
            <p>${money(p.price)}</p>
            <div class="row">
              <select id="size${i}" aria-label="Size for ${p.name}">
                ${(p.sizes || SIZES).map(s => `<option>${s}</option>`).join("")}
              </select>
              <button data-add="${i}">Add to bag</button>
            </div>
          </article>`).join("");
    }

    function showBag() {
      $("count").textContent = bag.reduce((n, x) => n + x.qty, 0);
      $("items").innerHTML = bag.length
        ? bag.map((x, i) => `
            <div class="line">
              <span>${x.qty} × ${x.name} (${x.size})<br>${money(x.price * x.qty)}</span>
              <button class="link" data-remove="${i}">Remove</button>
            </div>`).join("")
        : "<p>Your bag is empty.</p>";
      $("total").textContent = "Total: " + money(bag.reduce((n, x) => n + x.price * x.qty, 0));
      $("status").textContent = "";
    }

    const types = ["All", ...new Set(PRODUCTS.map(p => p.type))];
    $("filters").innerHTML = types.map((t, i) => `<button class="${i ? "" : "active"}">${t}</button>`).join("");
    $("filters").addEventListener("click", (e) => {
      if (e.target.tagName !== "BUTTON") return;
      [...$("filters").children].forEach(b => b.classList.toggle("active", b === e.target));
      showProducts(e.target.textContent);
    });

    $("grid").addEventListener("click", (e) => {
      const i = e.target.dataset.add;
      if (i === undefined) return;
      const p = PRODUCTS[i], size = $("size" + i).value;
      const found = bag.find(x => x.name === p.name && x.size === size);
      found ? found.qty++ : bag.push({ name: p.name, price: p.price, size, qty: 1 });
      showBag();
      $("bag").showModal();
    });

    $("items").addEventListener("click", (e) => {
      if (e.target.dataset.remove === undefined) return;
      bag.splice(e.target.dataset.remove, 1);
      showBag();
    });

    $("openBag").addEventListener("click", () => $("bag").showModal());
    $("closeBag").addEventListener("click", () => $("bag").close());

    $("checkout").addEventListener("click", () => {
      if (!bag.length) { $("status").textContent = "Add an item first."; return; }
      if (!WHATSAPP_NUMBER) { $("status").textContent = "Demo mode: add a WhatsApp number in the code to send orders."; return; }
      const lines = bag.map(x => `${x.qty} x ${x.name}, size ${x.size}: ${money(x.price * x.qty)}`);
      const text = `Hello, I would like to order:\n${lines.join("\n")}\n${$("total").textContent}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
    });

    $("year").textContent = new Date().getFullYear();
    showProducts("All");
    showBag();
