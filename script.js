const products = [];

document.querySelectorAll(".catalog-item").forEach((item) => {
    const product = {
        id: item.dataset.id,
        name: item.dataset.name,
        price: Number(item.dataset.price),
        category: item.dataset.category
    };
    products.push(product);
});

const CART_STORAGE_KEY = "cart";

let cart = [];

const savedCart = localStorage.getItem(CART_STORAGE_KEY);
if (savedCart) {
    try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
            cart = parsed;
        }
    } catch {
        /* ignore invalid JSON */
    }
}

const cartList = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const clearCartButton = document.querySelector("#clear-cart");
const payButton = document.querySelector("#pay-button");
const filterSelect = document.querySelector("#category-filter");


const calculateTotal = () => cart.reduce((sum, item) => sum + item.price, 0);

const persistCart = () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

const renderCart = () => {
    cartList.innerHTML = "";


    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} — ${item.price} ₽`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Удалить";
        removeButton.addEventListener("click", () => {
            cart.splice(index, 1);
            renderCart();
        });

        li.appendChild(removeButton);
        cartList.appendChild(li);
    });

    const total = calculateTotal();
    cartTotal.textContent = `Итого: ${total} ₽`;

    persistCart();
};


const addToCart = (productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    cart.push(product);
    renderCart();
};

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const catalogItem = button.closest(".catalog-item");
        const id = catalogItem.dataset.id;
        addToCart(id);
    });
});

clearCartButton.addEventListener("click", () => {
    cart = [];
    renderCart();
});


payButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Корзина пуста");
        return;
    }

    alert("Покупка прошла успешно!");
    cart = [];
    renderCart();
});

const applyFilter = () => {
    const selectedCategory = filterSelect.value;

    document.querySelectorAll(".catalog-item").forEach((item) => {
        const itemCategory = item.dataset.category;

        if (selectedCategory === "all" || selectedCategory === itemCategory) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
};

filterSelect.addEventListener("change", applyFilter);


renderCart();
applyFilter();



