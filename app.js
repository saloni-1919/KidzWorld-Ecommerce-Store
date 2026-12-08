
const products = [
    ['book1', 'This Was Our Pact', 'Ryan Andrews', 749, 'books', 'book1.png'],
    ['book2', 'The Famous Five', 'Enid Blyton', 459, 'books', 'book2.png'],
    ['book3', 'Matilda', 'Roald Dahl', 680, 'books', 'book3.png'],
    ['book4', 'Harry Potter', 'J. K. Rowling', 1000, 'books', 'book4.png'],
    ['book5', 'For Young Readers', 'Ruskin Bond', 729, 'books', 'book5.png'],
    ['book6', 'Wimpy Kid - DIY', 'Jeff Kinney', 499, 'books', 'book6.png'],
    ['game1', 'Dart Board', 'Wooden board, 16 inches', 1749, 'games', 'dart-board.png'],
    ['game2', 'Connect 4', 'Board game, multiplayer', 1999, 'games', 'connect-four.png'],
    ['game3', 'Jenga', 'Wooden blocks, 54 pieces', 2099, 'games', 'jenga.png'],
    ['game4', 'Monopoly', '1.61 x 15.75 x 10.51 inches', 1949, 'games', 'monopoly.png'],
    ['craft1', 'Bookmarks', 'Handmade with love', 1249, 'crafts', 'bookmarks.png'],
    ['craft2', 'Birthday Card', 'Handmade with love', 1999, 'crafts', 'birthday-card.png'],
    ['craft3', 'Stuffed Toys', 'Handmade with love', 1599, 'crafts', 'stuffed-toy.png'],
    ['craft4', 'Dream Catcher Drawing', 'Handmade with love', 1849, 'crafts', 'dream-catcher.png']
].map(([id, name, description, cents, category, image]) => ({
    id, name, description, cents, category, image
}));

const findProduct = id => products.find(p => p.id === id);

const money = cents => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
}).format(cents / 100);

const normalizeCart = raw => Object.fromEntries(
    products.flatMap(p => {
        const q = raw && Object.hasOwn(raw, p.id) ? raw[p.id] : 0;
        return Number.isInteger(q) && q > 0
            ? [[p.id, Math.min(q, 99)]]
            : [];
    })
);

function changeQuantity(cart, id, delta) {
    const next = normalizeCart(cart);

    if (!findProduct(id) || !Number.isInteger(delta)) {
        return next;
    }

    const q = Math.max(0, Math.min(99, (next[id] || 0) + delta));

    if (q) {
        next[id] = q;
    } else {
        delete next[id];
    }

    return next;
}

function summarize(cart) {
    return Object.entries(normalizeCart(cart)).reduce(
        (summary, [id, quantity]) => ({
            count: summary.count + quantity,
            cents: summary.cents + findProduct(id).cents * quantity
        }),
        { count: 0, cents: 0 }
    );
}

function filterProducts({
    query = '',
    category = 'all',
    sort = 'default',
    favorites = null
} = {}) {
    const term = query.trim().toLowerCase();

    const result = products.filter(p =>
        (category === 'all' || p.category === category) &&
        (!favorites || favorites.includes(p.id)) &&
        `${p.name} ${p.description} ${p.category}`
            .toLowerCase()
            .includes(term)
    );

    if (sort === 'low') {
        result.sort((a, b) => a.cents - b.cents);
    }

    if (sort === 'high') {
        result.sort((a, b) => b.cents - a.cents);
    }

    if (sort === 'name') {
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
}

function normalizeWishlist(raw) {
    return Array.isArray(raw)
        ? [...new Set(raw.filter(id => findProduct(id)))]
        : [];
}

function startStore() {
    const $ = id => document.getElementById(id);

    const read = (key, fallback) => {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    };

    const write = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Continue using in-memory state.
        }
    };

    let cart = normalizeCart(read('kidzworld.cart.v1', {}));
    let wishlist = normalizeWishlist(read('kidzworld.wishlist.v1', []));

    let onlyFavorites = false;
    let noticeTimer;

    const headings = {
        books: 'Discover New Books',
        games: 'Discover New Games',
        crafts: 'Handmade with Love'
    };

    const notify = message => {
        $('notice').textContent = message;
        $('notice').classList.add('visible');

        clearTimeout(noticeTimer);

        noticeTimer = setTimeout(() => {
            $('notice').classList.remove('visible');
        }, 2200);
    };

    const productCard = p => `
        <article class="product">
            <button
                class="heart"
                data-wish="${p.id}"
                aria-label="${wishlist.includes(p.id) ? 'Remove' : 'Save'} ${p.name} ${wishlist.includes(p.id) ? 'from' : 'to'} wishlist"
                aria-pressed="${wishlist.includes(p.id)}">
                ${wishlist.includes(p.id) ? '♥' : '♡'}
            </button>

            <div class="product-image ${p.category}">
                <img src="assets/${p.image}" alt="${p.name}" loading="lazy">
            </div>

            <div class="product-info">
                <span class="category-label">
                    ${p.category === 'crafts' ? 'Handmade' : p.category}
                </span>

                <h3>${p.name}</h3>
                <p>${p.description}</p>

                <div class="buy">
                    <strong>${money(p.cents)}</strong>

                    <button class="primary" data-add="${p.id}">
                        Add
                        <img src="assets/cart-icon-white.png" alt="">
                    </button>
                </div>
            </div>
        </article>
    `;

    function renderCatalog() {
        const sort = $('sort').value;

        const list = filterProducts({
            query: $('search').value,
            category: $('category').value,
            sort,
            favorites: onlyFavorites ? wishlist : null
        });

        $('results').textContent =
            `${list.length} ${list.length === 1 ? 'product' : 'products'}${onlyFavorites ? ' in your wishlist' : ''}`;

        const section = (title, items) => `
            <section class="collection">
                <h2>${title}</h2>
                <div class="product-grid">
                    ${items.map(productCard).join('')}
                </div>
            </section>
        `;

        $('catalog').innerHTML = !list.length
            ? '<div class="empty">No products found. Try another search or category.</div>'
            : sort !== 'default'
                ? section('Your selection', list)
                : Object.keys(headings)
                    .filter(c => list.some(p => p.category === c))
                    .map(c => section(
                        headings[c],
                        list.filter(p => p.category === c)
                    ))
                    .join('');
    }

    function renderCart(focusId, focusAction) {
        const { count, cents } = summarize(cart);

        $('cart-value').textContent = count;
        $('total').textContent = money(cents);
        $('checkout').disabled = !count;

        $('cart-items').innerHTML = count
            ? Object.entries(cart).map(([id, q]) => {
                const p = findProduct(id);

                return `
                    <article class="cart-row">
                        <img src="assets/${p.image}" alt="">

                        <div>
                            <h3>${p.name}</h3>
                            <p>${money(p.cents * q)}</p>

                            <div class="quantity">
                                <button
                                    data-id="${id}"
                                    data-action="minus"
                                    aria-label="Decrease ${p.name}">
                                    −
                                </button>

                                <span>${q}</span>

                                <button
                                    data-id="${id}"
                                    data-action="plus"
                                    aria-label="Increase ${p.name}"
                                    ${q === 99 ? 'disabled' : ''}>
                                    +
                                </button>

                                <button
                                    class="remove"
                                    data-id="${id}"
                                    data-action="remove">
                                    Remove
                                </button>
                            </div>
                        </div>
                    </article>
                `;
            }).join('')
            : '<div class="empty">Your cart is empty. Discover something you love!</div>';

        if (focusId) {
            const target = $('cart-items').querySelector(
                `[data-id="${focusId}"][data-action="${focusAction}"]`
            );

            (target && !target.disabled
                ? target
                : $('close-cart')).focus();
        }

        write('kidzworld.cart.v1', cart);
    }

    function renderWishlist() {
        $('wish-count').textContent = wishlist.length;

        $('wishlist').setAttribute(
            'aria-pressed',
            String(onlyFavorites)
        );

        write('kidzworld.wishlist.v1', wishlist);
        renderCatalog();
    }

    $('catalog').addEventListener('click', e => {
        const button = e.target.closest('button');

        if (!button) return;

        const { add, wish } = button.dataset;

        if (add) {
            if (cart[add] === 99) {
                notify('Maximum quantity reached.');
                return;
            }

            cart = changeQuantity(cart, add, 1);

            renderCart();

            notify(`${findProduct(add).name} added to cart`);
        }

        if (wish) {
            wishlist = wishlist.includes(wish)
                ? wishlist.filter(id => id !== wish)
                : [...wishlist, wish];

            renderWishlist();

            (
                $('catalog').querySelector(`[data-wish="${wish}"]`)
                || $('wishlist')
            ).focus();
        }
    });

    $('cart-items').addEventListener('click', e => {
        const button = e.target.closest('[data-action]');

        if (!button) return;

        const { id, action } = button.dataset;

        cart = changeQuantity(
            cart,
            id,
            action === 'plus'
                ? 1
                : action === 'minus'
                    ? -1
                    : -cart[id]
        );

        renderCart(id, action);
    });

    $('wishlist').addEventListener('click', () => {
        onlyFavorites = !onlyFavorites;
        renderWishlist();
    });

    $('search').addEventListener('input', renderCatalog);
    $('category').addEventListener('change', renderCatalog);
    $('sort').addEventListener('change', renderCatalog);

    $('cart').addEventListener('click', () => {
        renderCart();
        $('cart-dialog').showModal();
    });

    $('close-cart').addEventListener('click', () => {
        $('cart-dialog').close();
    });

    $('checkout').addEventListener('click', () => {
        const { count, cents } = summarize(cart);

        if (!count) return;

        $('order-reference').textContent =
            `Reference: KW-${Date.now().toString(36).toUpperCase()}`;

        $('order-summary').innerHTML = Object.entries(cart)
            .map(([id, q]) => `
                <p>
                    ${findProduct(id).name} × ${q}
                    — ${money(findProduct(id).cents * q)}
                </p>
            `)
            .join('') +
            `<p><strong>${count} items · ${money(cents)}</strong></p>`;

        cart = {};

        renderCart();

        $('cart-dialog').close();
        $('confirmation').showModal();
    });

    $('continue-shopping').addEventListener('click', () => {
        $('confirmation').close();
    });

    renderCart();
    renderWishlist();
}
    startStore();

