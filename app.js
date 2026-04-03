const MODE_KEY = "juice-curry-chai-order-mode";
const CART_KEY = "juice-curry-chai-cart";

const modeCopy = {
  pickup: {
    chip: "Pickup available now",
    primaryCta: "Order Pickup Menu",
    label: "Pickup",
    time: "Ready in 20 minutes",
    note: "Pickup is usually ready in about 20 minutes from the kitchen.",
    planHeading: "Pickup plans keep weekday meals easy.",
    planNote: "Pickup plans are prepared for weekday pickup and help regulars settle into a routine.",
    planSectionTitle: "Pickup meal plans",
    checkoutMode: "Pickup checkout",
    checkoutNote:
      "Pickup orders are generally ready in about 20 minutes. This checkout is a front-end ordering flow and can be connected to your live ordering backend later.",
  },
  delivery: {
    chip: "Delivery available now",
    primaryCta: "Order Delivery Menu",
    label: "Delivery",
    time: "Arrives in about 30 minutes",
    note: "Delivery starts around $4.99 and scales by distance up to $8.99.",
    planHeading: "Delivery plans support weekday meals at home or work.",
    planNote:
      "Delivery plans include weekday drop-off and the storefront notes ask customers to include name, phone number, and address in their request.",
    planSectionTitle: "Delivery meal plans",
    checkoutMode: "Delivery checkout",
    checkoutNote:
      "Delivery typically starts around 30 minutes and requires a valid address. This checkout is a front-end flow and can be connected to your live ordering backend later.",
  },
};

const menuSections = [
  {
    id: "juices",
    title: "Fresh Juices",
    description: "Cold, bright, fruit-and-veg blends pulled from the live storefront menu.",
    items: [
      { id: "abc-juice", name: "ABC Juice", description: "Apple, beetroot, and carrot blended fresh.", price: 4.99, badge: "12oz, 16oz, 20oz" },
      { id: "aoc-juice", name: "AOC Juice", description: "Apple, orange, and carrot for a lighter citrus lift.", price: 4.99, badge: "Fresh made" },
      { id: "mango-juice", name: "Mango Juice", description: "Sweet mango-forward refreshment for any time of day.", price: 5.99, badge: "Seasonal favorite" },
      { id: "pineapple-juice", name: "Pineapple Juice", description: "Tropical and sharp with a clean finish.", price: 4.99, badge: "Popular" },
    ],
  },
  {
    id: "combos",
    title: "Combos and Bowls",
    description: "Simple everyday meals that move fast for both pickup and delivery.",
    items: [
      { id: "nonveg-rice-combo", name: "Non-Veg Rice Combo", description: "Rice served with two non-veg curries from the combo menu.", price: 6.99, badge: "Daily staple" },
      { id: "veg-rice-combo", name: "Veg Rice Combo", description: "Rice with two vegetarian curry choices.", price: 4.99, badge: "Comfort food" },
      { id: "paneer-rice-bowl", name: "Paneer Butter Masala Rice Bowl", description: "Paneer in creamy butter sauce over rice.", price: 5.99, badge: "Bowl" },
      { id: "butter-chicken-bowl", name: "Butter Chicken Rice Bowl", description: "Butter chicken served over a warm rice base.", price: 6.99, badge: "Best seller" },
    ],
  },
  {
    id: "curries",
    title: "Curries and Breads",
    description: "Vegetarian and non-vegetarian curries with rice, naan, roti, and chapati add-ons.",
    items: [
      { id: "paneer-butter-masala", name: "Paneer Butter Masala", description: "Paneer in a rich, velvety sauce.", price: 4.99, badge: "Veg" },
      { id: "chana-masala", name: "Chana Masala", description: "Chickpeas in a spiced tomato gravy.", price: 3.99, badge: "Veg" },
      { id: "chicken-curry", name: "Chicken Curry", description: "Traditional chicken curry with classic spice and depth.", price: 4.99, badge: "Non-veg" },
      { id: "mutton-curry", name: "Mutton Curry", description: "Slow-cooked mutton curry with bold savory warmth.", price: 4.99, badge: "Non-veg" },
    ],
  },
  {
    id: "drinks",
    title: "Chai, Coffee, and Bubble Tea",
    description: "Tea house comfort mixed with café and bubble tea favorites.",
    items: [
      { id: "masala-chai", name: "Masala Chai", description: "Freshly brewed Indian spiced tea.", price: 1.49, badge: "Chai point" },
      { id: "filter-coffee", name: "Filter Coffee", description: "South Indian filter coffee with depth and aroma.", price: 2.49, badge: "Coffee" },
      { id: "brown-sugar-bubble-tea", name: "Brown Sugar Bubble Tea", description: "Creamy bubble tea with chewy tapioca pearls.", price: 4.99, badge: "Bubble tea" },
      { id: "taro-bubble-tea", name: "Taro Bubble Tea", description: "Creamy taro bubble tea with a smooth finish.", price: 4.99, badge: "Bubble tea" },
    ],
  },
];

const mealPlans = {
  pickup: [
    { id: "veg-weekly-pickup", name: "Veg Curries Weekly (Mon - Fri)", description: "Five weekday vegetarian curries for pickup.", price: 45, duration: "Weekly", type: "Veg" },
    { id: "veg-rice-roti-weekly-pickup", name: "Veg Curries with Rice and Roti Weekly (Mon - Fri)", description: "Vegetarian curries plus rice and roti for weekday pickup.", price: 55, duration: "Weekly", type: "Veg" },
    { id: "nonveg-weekly-pickup", name: "Non Veg Curries Weekly (Mon - Fri)", description: "Weekday non-veg curries prepared for pickup.", price: 55, duration: "Weekly", type: "Non-veg" },
    { id: "nonveg-rice-roti-weekly-pickup", name: "Non Veg Curries with Rice and Roti Weekly (Mon - Fri)", description: "Weekday non-veg curries with rice and roti.", price: 65, duration: "Weekly", type: "Non-veg" },
    { id: "veg-4week-pickup", name: "Veg Curries 4 Weeks (Mon - Fri)", description: "A four-week weekday vegetarian plan.", price: 160, duration: "4 weeks", type: "Veg" },
    { id: "veg-rice-roti-4week-pickup", name: "Veg Curries with Rice and Roti 4 Weeks (Mon - Fri)", description: "Four weeks of vegetarian curries with sides.", price: 200, duration: "4 weeks", type: "Veg" },
    { id: "nonveg-4week-pickup", name: "Non Veg Curries 4 Weeks (Mon - Fri)", description: "A four-week weekday non-veg plan.", price: 200, duration: "4 weeks", type: "Non-veg" },
    { id: "nonveg-rice-roti-4week-pickup", name: "Non Veg Curries with Rice and Roti 4 Weeks (Mon - Fri)", description: "Four weeks of non-veg curries with rice and roti.", price: 240, duration: "4 weeks", type: "Non-veg" },
  ],
  delivery: [
    { id: "veg-weekly-delivery", name: "Veg Curries Weekly (Mon - Fri)", description: "Five weekday vegetarian curries with delivery.", price: 65, duration: "Weekly", type: "Veg" },
    { id: "veg-rice-roti-weekly-delivery", name: "Veg Curries with Rice and Roti Weekly (Mon - Fri)", description: "Vegetarian curries plus rice and roti delivered weekday.", price: 75, duration: "Weekly", type: "Veg" },
    { id: "nonveg-weekly-delivery", name: "Non Veg Curries Weekly (Mon - Fri)", description: "Weekday non-veg curries delivered to your address.", price: 75, duration: "Weekly", type: "Non-veg" },
    { id: "nonveg-rice-roti-weekly-delivery", name: "Non Veg Curries with Rice and Roti Weekly (Mon - Fri)", description: "Weekday non-veg curries with rice and roti delivered.", price: 85, duration: "Weekly", type: "Non-veg" },
    { id: "veg-4week-delivery", name: "Veg Curries 4 Weeks (Mon - Fri)", description: "A four-week vegetarian weekday delivery plan.", price: 250, duration: "4 weeks", type: "Veg" },
    { id: "veg-rice-roti-4week-delivery", name: "Veg Curries with Rice and Roti 4 Weeks (Mon - Fri)", description: "Four weeks of vegetarian curries and sides delivered.", price: 290, duration: "4 weeks", type: "Veg" },
    { id: "nonveg-4week-delivery", name: "Non Veg Curries 4 Weeks (Mon - Fri)", description: "A four-week non-veg weekday delivery plan.", price: 290, duration: "4 weeks", type: "Non-veg" },
    { id: "nonveg-rice-roti-4week-delivery", name: "Non Veg Curries with Rice and Roti 4 Weeks (Mon - Fri)", description: "Four weeks of non-veg curries with rice and roti delivered.", price: 330, duration: "4 weeks", type: "Non-veg" },
  ],
};

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
});

function getMode() {
  return window.localStorage.getItem(MODE_KEY) || "pickup";
}

function setMode(mode) {
  const selectedMode = modeCopy[mode] ? mode : "pickup";
  window.localStorage.setItem(MODE_KEY, selectedMode);
  applyMode(selectedMode);
}

function getCart() {
  try {
    return JSON.parse(window.localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function setCart(cart) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
  renderMiniCart();
  renderCartPage();
}

function formatPrice(value) {
  return currency.format(value);
}

function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mode = getMode();
  const fulfillmentFee = mode === "delivery" && subtotal > 0 ? 4.99 : 0;
  const total = subtotal + fulfillmentFee;
  return { subtotal, fulfillmentFee, total, items: cart.length };
}

function addToCart(item) {
  const cart = getCart();
  const existingItem = cart.find((entry) => entry.id === item.id && entry.mode === item.mode);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  setCart(cart);
}

function updateQuantity(id, mode, delta) {
  const cart = getCart();
  const target = cart.find((item) => item.id === id && item.mode === mode);

  if (!target) {
    return;
  }

  target.quantity += delta;

  const nextCart = cart.filter((item) => item.quantity > 0);
  setCart(nextCart);
}

function clearCart() {
  setCart([]);
}

function renderCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((element) => {
    element.textContent = String(count);
  });
}

function renderMiniCart() {
  const container = document.querySelector("[data-mini-cart]");

  if (!container) {
    return;
  }

  const cart = getCart();
  const totals = getCartTotals();

  if (!cart.length) {
    container.innerHTML = `
      <div class="summary-row">
        <span>No items yet</span>
        <strong>${getMode() === "pickup" ? "Pickup" : "Delivery"}</strong>
      </div>
      <p class="supporting-copy">Add items from the menu or meal plan pages to begin.</p>
    `;
    return;
  }

  const lines = cart
    .slice(0, 4)
    .map(
      (item) => `
        <div class="summary-row">
          <span>${item.quantity} x ${item.name}</span>
          <strong>${formatPrice(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");

  container.innerHTML = `
    ${lines}
    <div class="summary-row">
      <span>Subtotal</span>
      <strong>${formatPrice(totals.subtotal)}</strong>
    </div>
  `;
}

function applyMode(mode) {
  const content = modeCopy[mode];

  document.querySelectorAll("[data-mode-chip]").forEach((element) => {
    element.textContent = content.chip;
  });

  document.querySelectorAll("[data-primary-cta]").forEach((element) => {
    element.textContent = content.primaryCta;
  });

  document.querySelectorAll("[data-mode-label]").forEach((element) => {
    element.textContent = content.label;
  });

  document.querySelectorAll("[data-mode-time]").forEach((element) => {
    element.textContent = content.time;
  });

  document.querySelectorAll("[data-mode-note]").forEach((element) => {
    element.textContent = content.note;
  });

  document.querySelectorAll("[data-mode-plan-heading]").forEach((element) => {
    element.textContent = content.planHeading;
  });

  document.querySelectorAll("[data-mode-plan-note]").forEach((element) => {
    element.textContent = content.planNote;
  });

  document.querySelectorAll("[data-plan-section-title]").forEach((element) => {
    element.textContent = content.planSectionTitle;
  });

  document.querySelectorAll("[data-checkout-mode]").forEach((element) => {
    element.textContent = content.checkoutMode;
  });

  document.querySelectorAll("[data-checkout-note]").forEach((element) => {
    element.textContent = content.checkoutNote;
  });

  document.querySelectorAll("[data-mode-choice]").forEach((button) => {
    const active = button.dataset.modeChoice === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll(".toggle-option").forEach((button) => {
    const active = button.dataset.modeChoice === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-plan-filter]").forEach((button) => {
    const active = button.dataset.planFilter === mode;
    button.classList.toggle("is-active", active);
  });

  const addressField = document.querySelector("[data-address-field]");
  if (addressField) {
    addressField.hidden = mode !== "delivery";
  }

  renderMealPlans();
  renderMiniCart();
  renderCartPage();
}

function openModal() {
  const modal = document.querySelector("[data-mode-modal]");
  if (!modal) {
    return;
  }
  modal.classList.remove("is-hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  const modal = document.querySelector("[data-mode-modal]");
  if (!modal) {
    return;
  }
  modal.classList.add("is-hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderMenu() {
  const root = document.querySelector("[data-menu-root]");

  if (!root) {
    return;
  }

  const mode = getMode();

  root.innerHTML = menuSections
    .map(
      (section) => `
        <section class="catalog-section" id="${section.id}">
          <div class="section-intro">
            <div>
              <p class="eyebrow">${section.title}</p>
              <h2>${section.title}</h2>
            </div>
            <p>${section.description}</p>
          </div>
          <div class="catalog-items">
            ${section.items
              .map(
                (item) => `
                  <article class="menu-card">
                    <div class="meta-line">
                      <span>${item.badge}</span>
                      <span>${mode === "pickup" ? "Pickup or delivery available" : "Delivery or pickup available"}</span>
                    </div>
                    <div>
                      <h3>${item.name}</h3>
                      <p>${item.description}</p>
                    </div>
                    <div class="card-actions">
                      <span class="price-tag">${formatPrice(item.price)}</span>
                      <button
                        class="add-button"
                        type="button"
                        data-add-item
                        data-item-id="${item.id}"
                        data-item-name="${item.name}"
                        data-item-description="${item.description}"
                        data-item-price="${item.price}"
                        data-item-type="menu"
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
      `
    )
    .join("");
}

function renderMealPlans() {
  const root = document.querySelector("[data-meal-plan-root]");

  if (!root) {
    return;
  }

  const activeMode = getMode();
  const plans = mealPlans[activeMode];

  root.innerHTML = plans
    .map(
      (plan) => `
        <article class="menu-card">
          <div class="meta-line">
            <span>${plan.type}</span>
            <span>${plan.duration}</span>
          </div>
          <div>
            <h3>${plan.name}</h3>
            <p>${plan.description}</p>
          </div>
          <div class="card-actions">
            <span class="price-tag">${formatPrice(plan.price)}</span>
            <button
              class="add-button"
              type="button"
              data-add-item
              data-item-id="${plan.id}"
              data-item-name="${plan.name}"
              data-item-description="${plan.description}"
              data-item-price="${plan.price}"
              data-item-type="meal-plan"
            >
              Add plan
            </button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCartPage() {
  const itemsRoot = document.querySelector("[data-cart-items]");
  const summaryRoot = document.querySelector("[data-cart-summary]");

  if (!itemsRoot || !summaryRoot) {
    return;
  }

  const cart = getCart();
  const totals = getCartTotals();
  const mode = getMode();
  const emptyState = document.querySelector("[data-empty-cart]");

  if (!cart.length) {
    itemsRoot.innerHTML = "";
    summaryRoot.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <strong>${formatPrice(0)}</strong>
      </div>
      <div class="summary-row">
        <span>${mode === "pickup" ? "Pickup" : "Delivery"} fee</span>
        <strong>${formatPrice(0)}</strong>
      </div>
      <div class="summary-row">
        <span>Total</span>
        <strong class="summary-total">${formatPrice(0)}</strong>
      </div>
    `;
    if (emptyState) {
      emptyState.hidden = false;
    }
    return;
  }

  if (emptyState) {
    emptyState.hidden = true;
  }

  itemsRoot.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-line">
            <div>
              <div class="cart-line-title">
                <h3>${item.name}</h3>
                <span class="cart-pill">${item.type === "meal-plan" ? "Meal plan" : "Menu item"}</span>
                <span class="cart-pill">${item.mode}</span>
              </div>
              <p class="cart-line-copy">${item.description}</p>
            </div>
            <strong>${formatPrice(item.price * item.quantity)}</strong>
          </div>
          <div class="cart-controls">
            <button class="quantity-button" type="button" data-cart-change="${item.id}" data-cart-mode="${item.mode}" data-cart-delta="-1">-</button>
            <span class="quantity-value">${item.quantity}</span>
            <button class="quantity-button" type="button" data-cart-change="${item.id}" data-cart-mode="${item.mode}" data-cart-delta="1">+</button>
          </div>
        </article>
      `
    )
    .join("");

  summaryRoot.innerHTML = `
    <div class="summary-row">
      <span>Items</span>
      <strong>${totals.items}</strong>
    </div>
    <div class="summary-row">
      <span>Subtotal</span>
      <strong>${formatPrice(totals.subtotal)}</strong>
    </div>
    <div class="summary-row">
      <span>${mode === "pickup" ? "Pickup" : "Delivery"} fee</span>
      <strong>${formatPrice(totals.fulfillmentFee)}</strong>
    </div>
    <div class="summary-row">
      <span>Total</span>
      <strong class="summary-total">${formatPrice(totals.total)}</strong>
    </div>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-mode-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      setMode(button.dataset.modeChoice);
      closeModal();
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((target) => {
    target.addEventListener("click", closeModal);
  });

  document.querySelectorAll("[data-open-mode-modal]").forEach((button) => {
    button.addEventListener("click", openModal);
  });

  document.querySelectorAll("[data-plan-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      setMode(button.dataset.planFilter);
    });
  });

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-item]");
    if (addButton) {
      addToCart({
        id: addButton.dataset.itemId,
        name: addButton.dataset.itemName,
        description: addButton.dataset.itemDescription,
        price: Number(addButton.dataset.itemPrice),
        type: addButton.dataset.itemType,
        mode: getMode(),
      });
      return;
    }

    const changeButton = event.target.closest("[data-cart-change]");
    if (changeButton) {
      updateQuantity(
        changeButton.dataset.cartChange,
        changeButton.dataset.cartMode,
        Number(changeButton.dataset.cartDelta)
      );
    }
  });

  document.querySelectorAll(".toggle-option").forEach((button) => {
    button.addEventListener("click", () => {
      setMode(button.dataset.modeChoice);
    });
  });

  const clearButton = document.querySelector("[data-clear-cart]");
  if (clearButton) {
    clearButton.addEventListener("click", clearCart);
  }

  const form = document.querySelector("[data-checkout-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const cart = getCart();
      const success = document.querySelector("[data-checkout-success]");

      if (!cart.length) {
        if (success) {
          success.hidden = false;
          success.textContent = "Add something to the cart before placing an order request.";
        }
        return;
      }

      const data = new FormData(form);
      const name = data.get("customerName");
      const mode = getMode();

      if (success) {
        success.hidden = false;
        success.textContent =
          `${name}, your ${mode} order request has been staged. ` +
          `This demo saves the request locally in the UI and is ready for real backend integration next.`;
      }

      form.reset();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function init() {
  renderCartCount();
  renderMenu();
  renderMealPlans();
  renderMiniCart();
  renderCartPage();
  bindEvents();

  const mode = getMode();
  applyMode(mode);

  if (!window.localStorage.getItem(MODE_KEY)) {
    openModal();
  } else {
    closeModal();
  }
}

init();
