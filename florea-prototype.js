        // ============ REAL MENU DATA ============
        const CATEGORY_IMAGES = {
            'Coffee': 'assets/Pasted Image 5.jpe',
            'Matcha': 'assets/Pasted Image 3.jpe',
            'Refreshers': 'assets/Pasted Image 2.jpe',
            'Cakes & Pastries': 'assets/Pasted Image 5.jpe'
        };

        function getProductImage(item, category) {
            if (item && typeof item.image === 'string') {
                const image = item.image.trim();
                const isAsset = image.startsWith('assets/') && !image.split('/').includes('..');
                const isStoredImage = /^\/api\/product-images\/[0-9a-f-]{36}$/i.test(image);
                const isLocalImage = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(image);
                if (isAsset) return encodeURI(image);
                if (isStoredImage) return FloreaOrderSync.resolveImageUrl(image);
                if (isLocalImage) return image;
            }
            if (!item || !category) return '';
            const categoryItems = PRODUCTS[category] || [];
            const isFeaturedItem = categoryItems.length > 0 && categoryItems[0].n === item.n;
            return isFeaturedItem ? encodeURI(CATEGORY_IMAGES[category] || '') : '';
        }

        const PRODUCTS = {
            'Coffee': [
                ['Americano', 'A bold, smooth coffee for a simple, satisfying pick-me-up.', 'M79 · L99 · Hot79', 'coffee-americano.png'],
                ['Spanish Latte', 'Espresso with milk and condensed milk.', 'M129 · L139 · Hot129', 'coffee-spanish-latte.png'],
                ['Caramel Macchiato', 'Espresso with caramel syrup, milk, and cold foam.', 'M139 · L149 · Hot129', 'coffee-caramel-macchiato.png'],
                ['Vietnamese Coffee', 'Espresso with condensed milk and water.', 'M109 · L119 · Hot109', 'coffee-vietnamese-coffee.png'],
                ['Vanilla Cinnamon Latte', 'Espresso with vanilla, cinnamon, and milk.', 'M139 · L149 · Hot129', 'coffee-vanilla-cinnamon-latte.png'],
                ['Mocha Latte', 'Espresso with chocolate and milk.', 'M139 · L149 · Hot139', 'coffee-mocha-latte.png'],
                ['Dalgona Coffee', 'Whipped coffee with milk and sugar.', 'M129 · L139 · Hot129', 'coffee-dalgona-coffee.png'],
                ['Mojito Mint Cream Coffee', 'Espresso with mojito and mint (no alcohol).', 'M149 · L169 · Hot159', 'coffee-mojito-mint-cream-coffee.png'],
                ['White Choco Latte', 'Espresso with white chocolate and milk.', 'M149 · L169 · Hot159', 'coffee-white-choco-latte.png'],
                ['French Vanilla Latte', 'Espresso with French vanilla and milk.', 'M149 · L169 · Hot159', 'coffee-french-vanilla-latte.png']
            ].map(([name, description, price, image]) => ({
                e: '☕',
                n: name,
                d: description,
                p: price,
                stock: 'In Stock',
                image: `assets/products/${image}`
            })),
            'Flavored Coffee': [
                ['Strawberry Coffee', 'Espresso with strawberry and milk.', 'M139 · L149 · Hot129', 'milk-strawberry-latte.png'],
                ['Taro Coffee', 'Espresso with taro and milk.', 'M139 · L149 · Hot129', 'coffee-taro-coffee.png'],
                ['Orange Espresso', 'Espresso with squeezed orange and water.', 'M129 · L139', 'coffee-orange-espresso.png'],
                ['Lemonade Coffee', 'Espresso with squeezed lemon and water.', 'M129 · L139', 'coffee-mojito-mint-cream-coffee.png'],
                ['Dirty Matcha', 'Espresso with matcha and milk.', 'M139 · L149 · Hot129', 'milk-dirty-matcha.png']
            ].map(([name, description, price, image]) => ({
                e: '☕',
                n: name,
                d: description,
                p: price,
                stock: 'In Stock',
                ...(image ? { image: `assets/products/${image}` } : {})
            })),
            'Premium Latte': [
                ['Nutella Latte', 'A creamy latte with rich Nutella chocolate.', 'M139 · L149 · Hot129', 'milk-chocolate-latte.png'],
                ['Biscoff Latte', 'A creamy caramelized biscuit latte.', 'M139 · L149 · Hot129', 'coffee-cinnamon-roll-latte.png'],
                ['Salted Caramel Latte', 'A smooth caramel latte with a lightly salted finish.', 'M89 · L99 · Hot99', 'coffee-salted-caramel-latte.png'],
                ['Strawberry Nutella Latte', 'A creamy latte with strawberry and Nutella.', 'M129 · L139 · Hot99', 'milk-strawberry-choco-latte.png']
            ].map(([name, description, price, image]) => ({
                e: '☕',
                n: name,
                d: description,
                p: price,
                stock: 'In Stock',
                image: `assets/products/${image}`
            })),
            'Matcha': [{
                e: '🍵',
                n: 'Matcha Latte',
                d: 'A smooth matcha favorite with an earthy, mellow finish.',
                p: 'M129 · L139 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-latte.png'
            }, {
                e: '🍵',
                n: 'Mango Matcha',
                d: 'A vibrant matcha favorite with a bright mango twist.',
                p: 'M149 · L159 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-mango.png'
            }, {
                e: '🍵',
                n: 'Choco Matcha',
                d: 'A rich matcha favorite with a smooth, chocolatey finish.',
                p: 'M139 · L149 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-choco.png'
            }, {
                e: '🍵',
                n: 'Caramel Matcha',
                d: 'Mellow matcha with buttery caramel notes and a sweet finish.',
                p: 'M139 · L149 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-caramel.png'
            }, {
                e: '🍵',
                n: 'Blueberry Matcha',
                d: 'A smooth matcha favorite with a sweet blueberry finish.',
                p: 'M149 · L159 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-blueberry.png'
            }, {
                e: '🍵',
                n: 'Strawberry Matcha',
                d: 'A smooth matcha favorite with a sweet strawberry finish.',
                p: 'M149 · L159 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-strawberry.png'
            }, {
                e: '🍵',
                n: 'Mint Matcha',
                d: 'A cool, refreshing matcha with a gentle minty finish.',
                p: 'M139 · L149 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-mint.png'
            }, {
                e: '🍵',
                n: 'White Choco Matcha',
                d: 'A mellow matcha drink with a touch of sweet white chocolate.',
                p: 'M139 · L149 · Hot129',
                stock: 'In Stock',
                image: 'assets/products/matcha-white-choco.png'
            }, ],
            'Refreshers': [
                ...['Lemon', 'Strawberry', 'Green Apple', 'Lychee', 'Mixed Berries', 'Blueberry', 'Mango', 'Cola Soda', 'Passion Fruit'].map(flavor => ({
                    e: '🥤',
                    n: `Soda Refresher — ${flavor}`,
                    d: `A bright, bubbly refresher with a lively ${flavor.toLowerCase()} twist.`,
                    p: '₱ 69',
                    sizePrices: { Medium: 69, Large: 79 },
                    stock: 'In Stock',
                    image: `assets/products/refresher-${flavor.toLowerCase().replace(/ /g, '-')}.png`
                })),
                {
                    e: '🥤',
                    n: 'Coke Float',
                    d: 'A chilled cola float.',
                    p: '₱ 99',
                    sizePrices: { Medium: 99 },
                    stock: 'In Stock',
                    image: 'assets/products/refresher-cola-soda.png'
                },
                ...[
                    ['Chocolate Latte', 'Chocolate', 'milk-chocolate-latte.png'],
                    ['Strawberry Latte', 'Strawberry', 'milk-strawberry-latte.png'],
                    ['Green Apple Latte', 'Green apple', 'refresher-green-apple.png'],
                    ['Lychee Latte', 'Lychee', 'refresher-lychee.png'],
                    ['Blueberry Latte', 'Blueberry', 'milk-blueberry-latte.png'],
                    ['Mixed Berries Latte', 'Mixed berries', 'refresher-mixed-berries.png'],
                    ['Mango Latte', 'Mango', 'refresher-mango.png']
                ].map(([name, flavor, image]) => ({
                    e: '🧋',
                    n: name,
                    d: `A smooth milk-based latte with ${flavor.toLowerCase()}.`,
                    p: 'Media ₱79 · Grande ₱89',
                    sizePrices: { Medium: 79, Large: 89 },
                    stock: 'In Stock',
                    image: `assets/products/${image}`
                }))
            ],
            'Frappe': [
                ...[
                    ['Matcha', 129, 149, 'assets/products/frappe-matcha-cutout.png'],
                    ['Salted Caramel', 129, 149, 'assets/products/frappe-salted-caramel-cutout.png'],
                    ['Cheesecake', 129, 149, 'assets/products/frappe-cheesecake-cutout.png'],
                    ['Red Velvet', 129, 149, 'assets/products/frappe-red-velvet-cutout.png'],
                    ['Nutella Triple Choco', 149, 169, 'assets/products/frappe-nutella-triple-choco-cutout.png'],
                    ['Biscoff', 149, 169, 'assets/products/frappe-biscoff-cutout.png'],
                    ['Mango', 129, 149, 'assets/products/frappe-mango-cutout.png'],
                    ['Strawberry', 129, 149, 'assets/products/frappe-strawberry-cutout.png'],
                    ['Blueberry', 129, 149, 'assets/products/frappe-blueberry-cutout.png']
                ].map(([name, medium, large, image]) => ({
                    e: '🥤',
                    n: name,
                    d: `A creamy blended ${name.toLowerCase()} frappe.`,
                    p: `Media ₱${medium} · Grande ₱${large}`,
                    sizePrices: { Medium: medium, Large: large },
                    stock: 'In Stock',
                    image
                }))
            ],
            'Rice Meals': [{
                e: '🍖',
                n: 'Liempo Kare',
                d: 'A hearty pork favorite with rich, comforting kare-inspired flavor.',
                p: '₱ 179',
                stock: 'In Stock',
                badge: 'NEW',
                image: 'assets/products/rice-liempo-kare.png'
            }, {
                e: '🍗',
                n: 'Honey Butter Chicken',
                d: 'A golden chicken favorite with a sweet-and-savory finish.',
                p: '₱ 159',
                stock: 'In Stock',
                image: 'assets/products/rice-honey-butter-chicken.png'
            }, {
                e: '🍚',
                n: 'Sizzling Breaded Liempo',
                d: 'A hearty sizzling favorite with a satisfying golden crunch.',
                p: '₱ 169',
                stock: 'In Stock',
                image: 'assets/products/rice-sizzling-breaded-liempo.png'
            }, {
                e: '🍜',
                n: 'Pancit Guisado',
                d: 'A classic noodle favorite made for a comforting meal.',
                p: '₱ 129',
                stock: 'In Stock',
                badge: 'NEW',
                image: 'assets/products/rice-pancit-guisado.png'
            }, {
                e: '🍛',
                n: 'Chicken in White Onion Creme',
                d: 'Tender chicken with a creamy, savory finish.',
                p: '₱ 149',
                stock: 'In Stock',
                badge: 'NEW',
                image: 'assets/products/rice-chicken-in-white-onion-creme.png'
            }, {
                e: '🍤',
                n: 'Shrimp Fritter and Veggies',
                d: 'Crispy shrimp fritters paired with a fresh, balanced side.',
                p: '₱ 169',
                stock: 'In Stock',
                badge: 'NEW',
                image: 'assets/products/rice-shrimp-fritter-and-veggies.png'
            }, {
                e: '🍲',
                n: 'Chicken Tonkotsu',
                d: 'A comforting chicken favorite with rich, savory flavor.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/rice-chicken-tonkotsu.png'
            }, {
                e: '🥩',
                n: 'Sizzling Bulalo Kare',
                d: 'A hearty sizzling favorite with deep, savory kare-inspired flavor.',
                p: '₱ 169',
                stock: 'In Stock',
                image: 'assets/products/rice-sizzling-bulalo-kare.png'
            }, {
                e: '🦑',
                n: 'Sizzling Sweet n Sour Pusit',
                d: 'Tender squid with a lively sweet-and-tangy finish.',
                p: '₱ 139',
                stock: 'In Stock',
                image: 'assets/products/rice-sizzling-sweet-n-sour-pusit.png'
            }, {
                e: '🍖',
                n: 'Breaded Sizzling Pork Chop',
                d: 'A hearty pork chop with a golden crust, served sizzling.',
                p: '₱ 149',
                stock: 'In Stock',
                image: 'assets/products/rice-breaded-sizzling-pork-chop.png'
            }, {
                e: '🍗',
                n: 'Breaded Chicken Wings',
                d: 'Crispy, savory chicken wings for a satisfying meal.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/rice-breaded-chicken-wings.png'
            }, {
                e: '🍤',
                n: 'Shrimp Fritters Rice',
                d: 'A crisp, savory shrimp favorite paired with rice.',
                p: '₱ 139',
                stock: 'In Stock',
                image: 'assets/products/rice-shrimp-fritters-rice.png'
            }, {
                e: '🐟',
                n: 'Salmon Steak',
                d: 'A satisfying salmon favorite with a rich, savory finish.',
                p: '₱ 119',
                stock: 'In Stock',
                image: 'assets/products/rice-salmon-steak.png'
            }, {
                e: '🍱',
                n: 'Pork Katsudon',
                d: 'A comforting Japanese-inspired pork favorite served over rice.',
                p: '₱ 139',
                stock: 'In Stock',
                image: 'assets/products/rice-pork-katsudon.png'
            }, {
                e: '🍗',
                n: 'Chicken Shawarma Rice',
                d: 'A flavorful shawarma-inspired chicken meal served with rice.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/rice-chicken-shawarma-rice.png'
            }, {
                e: '🍛',
                n: 'Crispy Chicken Kare',
                d: 'A crunchy chicken favorite with comforting kare-inspired flavor.',
                p: '₱ 149',
                stock: 'In Stock',
                image: 'assets/products/rice-crispy-chicken-kare.png'
            }, {
                e: '🍗',
                n: 'Crispy Chicken Rice',
                d: 'A golden, satisfying chicken meal served with rice.',
                p: '₱ 149',
                stock: 'In Stock',
                image: 'assets/products/rice-crispy-chicken-rice.png'
            }, {
                e: '🍗',
                n: 'Chicken Ala King',
                d: 'A comforting chicken favorite with a rich, creamy finish.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/rice-chicken-ala-king.png'
            }],
            'Finger Foods': [{
                e: '🍟',
                n: 'Chicken Shawarma Fries',
                d: 'Crispy fries with a bold, savory shawarma-inspired twist.',
                p: '₱ 119',
                stock: 'In Stock',
                image: 'assets/products/finger-chicken-shawarma-fries.png'
            }, {
                e: '🌯',
                n: 'Chicken Burrito Wrap',
                d: 'A hearty, flavor-packed wrap for an easy, satisfying bite.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/finger-chicken-burrito-wrap.png'
            }, {
                e: '🍤',
                n: 'Shrimp Fritters',
                d: 'Golden, crispy shrimp bites with a savory finish.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/finger-shrimp-fritters.png'
            }, {
                e: '🥔',
                n: 'Potato Wedges',
                d: 'Golden potato wedges, crisp outside and fluffy inside.',
                p: '₱ 99',
                stock: 'In Stock',
                image: 'assets/products/finger-potato-wedges.png'
            }, {
                e: '🥪',
                n: 'Clubhouse With Fries',
                d: 'A satisfying café classic served with golden fries.',
                p: '₱ 149',
                stock: 'In Stock',
                image: 'assets/products/finger-clubhouse-with-fries.png'
            }, {
                e: '🍔',
                n: 'Double Patty Burger with Fries',
                d: 'A hearty double-patty favorite served with fries.',
                p: '₱ 179',
                stock: 'In Stock',
                image: 'assets/products/finger-double-patty-burger-with-fries.png'
            }, {
                e: '🥗',
                n: 'Veggies Salad',
                d: 'A fresh, colorful choice for a lighter bite.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/finger-veggies-salad.png'
            }, {
                e: '🧅',
                n: 'Chicken Onion Rings',
                d: 'Crunchy, savory bites with a satisfying golden finish.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/finger-chicken-onion-rings.png'
            }, {
                e: '🥟',
                n: 'Chicken Dumplings',
                d: 'A comforting favorite with a tender, savory filling.',
                p: '₱ 119',
                stock: 'In Stock',
                image: 'assets/products/finger-chicken-dumplings.png'
            }],
            'Pasta': [{
                e: '🍝',
                n: 'Chicken Alfredo Pasta',
                d: 'A creamy, comforting pasta favorite with a savory finish.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/pasta-chicken-alfredo-pasta.png'
            }, {
                e: '🍝',
                n: 'Aglio e Olio',
                d: 'A simple, aromatic pasta with a light, savory finish.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/pasta-aglio-e-olio.png'
            }, {
                e: '🍝',
                n: 'Binagoongan Pasta',
                d: 'A bold, savory pasta favorite with a Filipino-inspired twist.',
                p: '₱ 129',
                stock: 'In Stock',
                image: 'assets/products/pasta-binagoongan-pasta.png'
            }],
            'Cakes & Pastries': [{
                e: '🍰',
                n: 'Lavender Basque Cake',
                d: 'A rich, creamy cake with a delicate lavender-inspired finish.',
                p: '₱ 195',
                stock: 'In Stock',
                image: 'assets/Pasted%20Image%205.jpe'
            }, {
                e: '🧁',
                n: 'Rose Vanilla Cupcake',
                d: 'A charming cupcake with a soft, sweet vanilla finish.',
                p: '₱ 85',
                stock: 'In Stock'
            }, ],
        };
        const CATALOG_ORDER = ['Coffee', 'Flavored Coffee', 'Premium Latte', 'Matcha', 'Refreshers', 'Frappe', 'Rice Meals', 'Finger Foods', 'Pasta', 'Cakes & Pastries'];
        const HIDDEN_CATALOG_CATEGORIES = new Set(['Flowers', 'Bouquets', 'Cakes & Pastries']);
        let CUSTOMER_CATALOG_ORDER = CATALOG_ORDER.filter(category => !HIDDEN_CATALOG_CATEGORIES.has(category));
        const DRINK_CATEGORIES = ['Coffee', 'Flavored Coffee', 'Premium Latte', 'Matcha', 'Refreshers', 'Frappe'];
        const HOT_DRINK_CATEGORIES = ['Coffee', 'Flavored Coffee', 'Premium Latte', 'Matcha'];
        let currentCategory = 'Coffee';
        window.selectedProduct = null;

        function escapeCatalogText(value) {
            return String(value ?? '').replace(/[&<>"']/g, character => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            })[character]);
        }

        function renderFeaturedToday() {
            const container = document.querySelector('#qr-landing .customer-featured-items');
            const fullMenu = document.getElementById('customer-full-menu-grid');
            if (!container && !fullMenu) return;

            const products = CUSTOMER_CATALOG_ORDER.flatMap(category =>
                (PRODUCTS[category] || []).map(product => ({ category, product }))
            );
            const renderCards = items => items.map(({ category, product }) => {
                const image = getProductImage(product, category);
                const imageMarkup = image ?
                    `<img src="${escapeCatalogText(image)}" alt="${escapeCatalogText(product.n)}" loading="lazy" decoding="async">` :
                    `<span aria-hidden="true">${escapeCatalogText(product.e || '')}</span>`;
                return `<article class="customer-featured-card" data-product-name="${escapeCatalogText(product.n)}" data-product-category="${escapeCatalogText(category)}">
            <div class="customer-featured-card__image">${imageMarkup}</div>
            <p class="customer-featured-card__name">${escapeCatalogText(product.n)}</p>
            <p class="customer-featured-card__category">${escapeCatalogText(category)}</p>
            <p class="customer-featured-card__price">${escapeCatalogText(getCatalogPriceRange(product, category))}</p>
            ${renderCustomerStockBadge(product)}
        </article>`;
            }).join('');
            const featuredProducts = CUSTOMER_CATALOG_ORDER
                .map(category => products.find(item =>
                    item.category === category && item.product.n !== 'Strawberry Coffee'
                ))
                .filter(Boolean);
            if (container) container.innerHTML = renderCards(featuredProducts);
            if (fullMenu) fullMenu.innerHTML = renderCards(products);
        }

        renderFeaturedToday();

        function openFeaturedMenu() {
            const dialog = document.getElementById('customer-full-menu-dialog');
            if (!dialog || typeof dialog.showModal !== 'function') {
                console.error('The full menu dialog is unavailable in this browser.');
                return;
            }
            if (!dialog.open) dialog.showModal();
            window.FloreaCustomerSession.update({ fullMenuOpen: true });
        }

        function closeFeaturedMenu() {
            const dialog = document.getElementById('customer-full-menu-dialog');
            if (dialog?.open) dialog.close();
            window.FloreaCustomerSession.update({ fullMenuOpen: false });
        }

        function renderCatalogChips() {
            const wrap = document.getElementById('catalog-chips');
            if (!wrap) return;
            wrap.innerHTML = CUSTOMER_CATALOG_ORDER.map(cat =>
                `<button type="button" class="chip${cat===currentCategory?' active':''}" data-category="${escapeCatalogText(cat)}">${escapeCatalogText(cat)}</button>`
            ).join('');
            if (!wrap.dataset.clickBound) {
                wrap.addEventListener('click', event => {
                    const chip = event.target.closest('[data-category]');
                    if (!chip || !wrap.contains(chip)) return;
                    if (document.getElementById('catalog')?.classList.contains('active')) {
                        document.querySelectorAll('.customer-menu-search input').forEach(input => { input.value = ''; });
                        renderCatalogProducts(chip.dataset.category || null, '');
                        scrollCatalogToFirstProduct();
                        return;
                    }
                    if (chip.dataset.category) setCategory(chip.dataset.category);
                });
                wrap.dataset.clickBound = 'true';
            }
        }

        function renderProductThumb(item, width = '100%', category = '', loading = 'lazy') {
            const activeCategory = category || currentCategory;
            const src = getProductImage(item, activeCategory);
            const imageHeight = '224px';
            if (!src) return `<div class="thumb customer-catalog-card__image" style="height:${imageHeight};width:${width};">${item ? escapeCatalogText(item.e) : ''}</div>`;
            return `<div class="thumb customer-catalog-card__image" style="height:${imageHeight};width:${width};overflow:hidden;">
        <img src="${escapeCatalogText(src)}" alt="${escapeCatalogText(item ? item.n : category || 'Menu item')}" class="thumb-image" loading="${loading}" decoding="async" style="width:100%;height:100%;object-fit:contain;display:block;" />
    </div>`;
        }

        const productRatings = new Map();
        const ratingVisitorStorageKey = 'florea-rating-visitor-id';
        const ratingSnapshotStorageKey = 'florea-product-ratings';
        let ratingsReady = false;
        let ratingsLoadInProgress = false;
        let lastRatingLoadError = '';

        function saveRatingSnapshot() {
            try {
                localStorage.setItem(ratingSnapshotStorageKey, JSON.stringify(Object.fromEntries(productRatings)));
            } catch (error) {
                console.warn('Unable to save the local rating snapshot.', error);
            }
        }

        function readRatingSnapshot() {
            try {
                const savedRatings = JSON.parse(localStorage.getItem(ratingSnapshotStorageKey) || '{}');
                if (!savedRatings || typeof savedRatings !== 'object' || Array.isArray(savedRatings)) return;
                Object.entries(savedRatings).forEach(([name, value]) => {
                    if (typeof name === 'string' && value && Number.isFinite(value.average) &&
                        Number.isInteger(value.count) && Number.isInteger(value.myRating)) {
                        productRatings.set(name, value);
                    }
                });
            } catch (error) {
                console.warn('Unable to read the saved rating snapshot.', error);
            }
        }

        function mergeProductRatings(ratings) {
            let changed = false;
            Object.entries(ratings).forEach(([name, value]) => {
                if (!name || !value || !Number.isFinite(value.average) ||
                    !Number.isInteger(value.count) || value.count < 1 ||
                    !Number.isInteger(value.myRating) || value.myRating < 0 || value.myRating > 5) {
                    return;
                }
                const previous = productRatings.get(name);
                if (!previous || previous.average !== value.average ||
                    previous.count !== value.count || previous.myRating !== value.myRating) {
                    productRatings.set(name, value);
                    changed = true;
                }
            });
            return changed;
        }

        function renderRating(productName, compact = false) {
            const rating = productRatings.get(productName) || { average: 0, count: 0, myRating: 0 };
            if (compact) {
                if (!rating.count) {
                    return `<div class="product-rating catalog-rating" data-product-name="${escapeCatalogText(productName)}"><div class="rating-main"><span class="rating-review-count">No reviews yet</span></div></div>`;
                }
                const average = rating.average.toFixed(1);
                const reviewCount = `${rating.count} ${rating.count === 1 ? 'review' : 'reviews'}`;
                return `<div class="product-rating catalog-rating" data-product-name="${escapeCatalogText(productName)}"><div class="rating-main"><span class="rating-star is-selected" aria-hidden="true">★</span><span class="rating-summary">${average}</span><span class="rating-review-count">(${reviewCount})</span></div></div>`;
            }
            const selectedRating = rating.myRating;
            const stars = Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;
                return `<button type="button" class="rating-star${value <= selectedRating ? ' is-selected' : ''}" data-rating-product="${escapeCatalogText(productName)}" data-rating-value="${value}" aria-label="Rate ${escapeCatalogText(productName)} ${value} out of 5 stars" aria-pressed="${rating.myRating === value}" ${ratingsReady ? '' : 'disabled'}>★</button>`;
            }).join('');
            const average = rating.count ? rating.average.toFixed(1) : '';
            const reviewCount = rating.count ?
                `${rating.count} ${rating.count === 1 ? 'review' : 'reviews'}` :
                'No reviews yet';
            return `<div class="product-rating" data-product-name="${escapeCatalogText(productName)}">
                <div class="rating-main">
                    <div class="rating-stars" role="group" aria-label="Rate ${escapeCatalogText(productName)}">${stars}</div>
                    ${rating.count
                        ? `<span class="rating-summary" aria-label="Average rating ${average} out of 5">★ ${average}</span><span class="rating-review-count">(${reviewCount})</span>`
                        : `<span class="rating-review-count">No reviews yet</span>`}
                </div>
            </div>`;
        }

        function renderFeaturedRatings() {
            document.querySelectorAll('[data-featured-rating]').forEach(container => {
                container.innerHTML = renderRating(container.dataset.featuredRating, true);
            });
            document.querySelectorAll('[data-catalog-price]').forEach(priceElement => {
                const name = priceElement.dataset.catalogPrice;
                const category = priceElement.dataset.catalogCategory;
                const product = (PRODUCTS[category] || []).find(item => item.n === name);
                if (product) priceElement.textContent = getCatalogPriceRange(product, category);
            });
        }

        function refreshRatingWidgets(productName = null) {
            document.querySelectorAll('.product-rating[data-product-name]').forEach(widget => {
                const name = widget.dataset.productName;
                if (!productName || name === productName) {
                    widget.outerHTML = renderRating(name, widget.classList.contains('catalog-rating'));
                }
            });
            renderBestSellerCards();
            renderFeaturedRatings();
        }

        function getRatingVisitorId() {
            let visitorId = localStorage.getItem(ratingVisitorStorageKey);
            if (!visitorId) {
                visitorId = typeof crypto.randomUUID === 'function'
                    ? crypto.randomUUID()
                    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
                        const random = Math.floor(Math.random() * 16);
                        const value = character === 'x' ? random : (random & 0x3) | 0x8;
                        return value.toString(16);
                    });
                localStorage.setItem(ratingVisitorStorageKey, visitorId);
            }
            return visitorId;
        }

        function showRatingNotice(message, isError = false) {
            let notice = document.getElementById('rating-notice');
            if (!notice) {
                notice = document.createElement('div');
                notice.id = 'rating-notice';
                notice.className = 'rating-notice';
                notice.setAttribute('role', 'status');
                notice.setAttribute('aria-live', 'polite');
                document.body.appendChild(notice);
            }
            notice.textContent = message;
            notice.classList.toggle('is-error', isError);
            notice.hidden = false;
            clearTimeout(notice.timeoutId);
            notice.timeoutId = setTimeout(() => { notice.hidden = true; }, 3500);
        }

        async function loadProductRatings(showErrors = true) {
            if (ratingsLoadInProgress) return;
            ratingsLoadInProgress = true;
            try {
                const response = await FloreaOrderSync.fetchRatingsApi(
                    `/api/ratings?visitorId=${encodeURIComponent(getRatingVisitorId())}&cacheBust=${Date.now()}`,
                    { cache: 'no-store' }
                );
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || `Rating service returned ${response.status}.`);
                if (!result.ratings || typeof result.ratings !== 'object' || Array.isArray(result.ratings)) {
                    throw new Error('The rating service returned invalid data.');
                }
                const ratingsChanged = mergeProductRatings(result.ratings);
                if (ratingsChanged) saveRatingSnapshot();
                const needsInitialRender = !ratingsReady;
                ratingsReady = true;
                lastRatingLoadError = '';
                if (ratingsChanged || needsInitialRender) refreshRatingWidgets();
            } catch (error) {
                if (productRatings.size === 0) readRatingSnapshot();
                const needsInitialRender = !ratingsReady;
                ratingsReady = true;
                if (needsInitialRender) refreshRatingWidgets();
                if (lastRatingLoadError !== error.message) {
                    console.error('Unable to load product ratings.', error);
                }
                lastRatingLoadError = error.message;
                if (showErrors) showRatingNotice(`Ratings are unavailable: ${error.message}`, true);
            } finally {
                ratingsLoadInProgress = false;
            }
        }

        async function submitProductRating(productName, value) {
            if (!Number.isInteger(value) || value < 1 || value > 5) return;
            const buttons = [...document.querySelectorAll('[data-rating-product]')]
                .filter(button => button.dataset.ratingProduct === productName);
            buttons.forEach(button => { button.disabled = true; });
            try {
                const response = await FloreaOrderSync.fetchRatingsApi(`/api/ratings?cacheBust=${Date.now()}`, {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify({ productName, rating: value, visitorId: getRatingVisitorId() })
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || `Rating service returned ${response.status}.`);
                const updatedRating = result.rating;
                if (!updatedRating || !Number.isFinite(updatedRating.average) ||
                    !Number.isInteger(updatedRating.count) || updatedRating.myRating !== value) {
                    throw new Error('The rating service returned invalid data.');
                }
                productRatings.set(productName, updatedRating);
                saveRatingSnapshot();
                refreshRatingWidgets(productName);
                await loadProductRatings(false);
                showRatingNotice(`Thanks for rating ${productName}!`);
            } catch (error) {
                console.error('Unable to save product rating.', error);
                buttons.forEach(button => { button.disabled = false; });
                showRatingNotice(`Your rating could not be saved: ${error.message}`, true);
            }
        }

        document.addEventListener('click', event => {
            const ratingButton = event.target.closest('[data-rating-value]');
            if (!ratingButton) return;
            event.preventDefault();
            event.stopPropagation();
            submitProductRating(ratingButton.dataset.ratingProduct, Number(ratingButton.dataset.ratingValue));
        });

        function renderCatalogGrid() {
            const items = HIDDEN_CATALOG_CATEGORIES.has(currentCategory) ? [] : PRODUCTS[currentCategory] || [];
            document.getElementById('catalog-count').innerHTML = `${items.length} items in <b style="color:var(--ink);">${escapeCatalogText(currentCategory)}</b>`;
            document.getElementById('catalog-grid').innerHTML = items.map((it, index) => {
                        const newTag = it.badge ? `<span class="badge badge-blush" style="font-size:9px;padding:2px 7px;margin-left:6px;">${escapeCatalogText(it.badge)}</span>` : '';
                        return `<div class="card customer-catalog-card" data-product-index="${index}" data-product-category="${escapeCatalogText(currentCategory)}">
      ${renderProductThumb(it, '100%', currentCategory)}
      <p class="customer-catalog-card__name">${escapeCatalogText(it.n)}${newTag}</p>
      ${it.d ? `<p class="customer-catalog-card__description">${escapeCatalogText(it.d)}</p>` : '<p class="customer-catalog-card__description"></p>'}
      <div class="customer-catalog-card__rating">${renderRating(it.n, true)}</div>
      <div class="customer-catalog-card__footer">
<span class="customer-catalog-card__price">${escapeCatalogText(getCatalogPriceRange(it, currentCategory))}</span>
${renderCustomerStockBadge(it)}
${renderCatalogQuickAddButton(it, currentCategory)}
      </div>
    </div>`;
  }).join('');
    revealScrollElements(document.getElementById('catalog-grid'));
    const grid = document.getElementById('catalog-grid');
    if (!grid.dataset.clickBound) {
        grid.addEventListener('click', event => {
            if (event.target.closest('[data-rating-value]')) return;
            const card = event.target.closest('[data-product-index]');
            if (!card || !grid.contains(card)) return;
            selectProduct(card.dataset.productCategory, Number(card.dataset.productIndex));
        });
        grid.dataset.clickBound = 'true';
    }
}

function getCustomerProductStock(product) {
    const quantity = Number.isFinite(product?.quantity) ? product.quantity : null;
    const outOfStock = product?.stock === 'Sold Out' || (quantity !== null && quantity <= 0);
    if (outOfStock) return { label: 'Out of Stock', badgeClass: 'badge-danger', outOfStock: true, quantity };
    const lowStock = product?.stock === 'Low Stock' ||
        (quantity !== null && Number.isFinite(product?.reorderLevel) && quantity <= product.reorderLevel);
    return {
        label: lowStock ? 'Low Stock' : 'In Stock',
        badgeClass: lowStock ? 'badge-gold' : 'badge-sage',
        outOfStock: false,
        quantity
    };
}

function renderCustomerStockBadge(product) {
    const stock = getCustomerProductStock(product);
    return `<span class="badge ${stock.badgeClass} customer-stock-badge" aria-label="Availability: ${stock.label}">${stock.label}</span>`;
}

function refreshCustomerStockIndicators() {
    document.querySelectorAll('.customer-catalog-card, .customer-featured-card').forEach(card => {
        const quickAddButton = card.querySelector('.customer-quick-add');
        const productName = card.dataset.productName ||
            quickAddButton?.dataset.productName ||
            card.querySelector('.customer-catalog-card__name, .customer-featured-card__name')?.textContent.trim();
        const category = card.dataset.productCategory || quickAddButton?.dataset.productCategory;
        const product = (PRODUCTS[category] || []).find(item => item.n === productName);
        if (!product) return;

        const stock = getCustomerProductStock(product);
        let badge = card.querySelector('.customer-stock-badge');
        if (!badge && quickAddButton) {
            quickAddButton.insertAdjacentHTML('beforebegin', renderCustomerStockBadge(product));
            badge = card.querySelector('.customer-stock-badge');
        }
        if (badge) {
            badge.className = `badge ${stock.badgeClass} customer-stock-badge`;
            badge.textContent = stock.label;
            badge.setAttribute('aria-label', `Availability: ${stock.label}`);
        }
        if (quickAddButton) {
            if (!quickAddButton.dataset.availableAriaLabel) {
                quickAddButton.dataset.availableAriaLabel = quickAddButton.getAttribute('aria-label') || `Add ${product.n} to cart`;
                quickAddButton.dataset.availableTitle = quickAddButton.title;
            }
            quickAddButton.disabled = stock.outOfStock;
            quickAddButton.setAttribute('aria-label', stock.outOfStock
                ? `${product.n} is out of stock`
                : quickAddButton.dataset.availableAriaLabel);
            quickAddButton.title = stock.outOfStock ? 'Out of stock' : quickAddButton.dataset.availableTitle;
        }
    });
}

window.getCustomerProductStock = getCustomerProductStock;

function setCategory(cat){
  if (!CUSTOMER_CATALOG_ORDER.includes(cat)) return;
  currentCategory = cat;
  renderCatalogChips();
  renderCatalogGrid();
}
function openCatalog(cat){
  if(cat) setCategory(cat);
  go('catalog');
}
renderCatalogChips();
renderCatalogGrid();

const customerScreens = [
  {id:'qr-landing', label:'QR Landing Page'},
  {id:'menu-home', label:'Digital Menu / Home'},
  {id:'catalog', label:'Product Catalog'},
  {id:'product-details', label:'Product Details'},
];
const customerJourneyScreenIds = new Set([
  ...customerScreens.map(screen => screen.id),
  'selection',
  'sent-confirmation'
]);
const adminScreens = [
  {id:'admin-dashboard', label:'Dashboard'},
  {id:'order-management', label:'Order Management'},
  {id:'sales-automation', label:'Sales Automation'},
  {id:'inventory-control', label:'Inventory Control'},
  {id:'product-management', label:'Product Management'},
  {id:'customer-management', label:'Customer Management'},
  {id:'analytics', label:'Sales Analytics'},
  {id:'reports', label:'Reports'},
  {id:'notifications', label:'Notifications'},
];
const adminProtectedScreenIds = new Set(adminScreens.map(screen => screen.id));
const adminNavigationGroups = [
  {
    label: 'Main Menu',
    items: [
      ['admin-dashboard', 'Dashboard', 'dashboard'],
      ['order-management', 'Order Management', 'orders'],
      ['product-management', 'Product Management', 'products'],
      ['inventory-control', 'Inventory Control', 'inventory'],
      ['customer-management', 'Customer Management', 'customers'],
    ]
  },
  {
    label: 'Business Management',
    items: [
      ['analytics', 'Sales Analytics', 'analytics'],
      ['reports', 'Reports', 'reports'],
    ]
  },
  {
    label: 'System Management',
    items: [
      ['notifications', 'Notifications', 'notifications'],
      ['settings', 'Settings', 'settings'],
    ]
  },
];
const adminIconPaths = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  orders: '<path d="M7 3h10l2 3v15H5V6l2-3Z"/><path d="M9 10h6M9 14h6M9 18h4"/>',
  products: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9"/>',
  inventory: '<path d="M4 7h16v13H4zM3 4h18v3H3z"/><path d="M9 11h6"/>',
  customers: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.5 3.5 0 0 1 0 6.8M18 14a5 5 0 0 1 3.5 6"/>',
  analytics: '<path d="M3 20h18"/><path d="M6 16v-5M12 16V4M18 16V8"/>',
  reports: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
  notifications: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
};

function renderAdminNavigation(activeScreen) {
  const activeItem = activeScreen === 'sales-automation' ? 'analytics' : activeScreen;
  document.querySelectorAll('.admin-sidenav').forEach(nav => {
    nav.setAttribute('aria-label', 'Admin navigation');
    const groups = adminNavigationGroups.map(group => `
      <div class="admin-sidebar-group">
        <p class="admin-sidebar-label">${group.label}</p>
        ${group.items.map(([id, label, icon]) => `
          <a href="#" class="admin-nav-link${activeItem === id ? ' active' : ''}" ${id === 'settings' ? 'data-ui-action="settings"' : `data-admin-screen="${id}"`}${activeItem === id ? ' aria-current="page"' : ''}>
            <svg class="admin-nav-icon" viewBox="0 0 24 24" aria-hidden="true">${adminIconPaths[icon]}</svg>
            <span>${label}</span>
            ${id === 'notifications' ? '<span class="admin-notification-count" hidden></span>' : ''}
          </a>`).join('')}
      </div>`).join('');
    nav.innerHTML = `
      <div class="admin-sidebar-brand">
        <img src="/florea-logo-192.png" alt="">
        <span><strong>FLORÉA</strong><small>ADMIN PANEL</small></span>
      </div>
      <div class="admin-sidebar-scroll">${groups}</div>
      <div class="admin-sidebar-profile">
        <span class="admin-profile-avatar" aria-hidden="true">A</span>
        <span><strong>Admin account</strong><small>Administrator</small></span>
        <button type="button" class="admin-logout" data-admin-logout aria-label="Log out" title="Log out">
          <svg class="admin-nav-icon" viewBox="0 0 24 24" aria-hidden="true">${adminIconPaths.logout}</svg>
        </button>
      </div>`;
  });

  document.querySelectorAll('.screen[id] .admin-topbar').forEach(topbar => {
    const screen = topbar.closest('.screen');
    if (!screen || !adminProtectedScreenIds.has(screen.id)) return;
    if (topbar.querySelector('[data-admin-menu-toggle]')) return;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'admin-sidebar-toggle';
    toggle.dataset.adminMenuToggle = '';
    toggle.setAttribute('aria-label', 'Open admin navigation');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    topbar.insertBefore(toggle, topbar.firstChild);
  });
  document.querySelectorAll('.admin-body.admin-nav-open').forEach(adminBody => adminBody.classList.remove('admin-nav-open'));
  document.querySelectorAll('[data-admin-menu-toggle][aria-expanded="true"]').forEach(button => button.setAttribute('aria-expanded', 'false'));
}

document.addEventListener('click', event => {
  const toggle = event.target.closest('[data-admin-menu-toggle]');
  if (toggle) {
    const adminBody = toggle.closest('.screen')?.querySelector('.admin-body');
    if (adminBody) {
      const isOpen = adminBody.classList.toggle('admin-nav-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    }
    return;
  }
  const adminLink = event.target.closest('[data-admin-screen]');
  if (adminLink) {
    event.preventDefault();
    go(adminLink.dataset.adminScreen);
    return;
  }
  const logoutButton = event.target.closest('[data-admin-logout]');
  if (logoutButton) {
    logoutAdmin();
    go('admin-login');
    return;
  }
  if (!event.target.closest('.admin-sidenav, [data-admin-menu-toggle]')) {
    document.querySelectorAll('.admin-body.admin-nav-open').forEach(adminBody => adminBody.classList.remove('admin-nav-open'));
    document.querySelectorAll('[data-admin-menu-toggle][aria-expanded="true"]').forEach(button => button.setAttribute('aria-expanded', 'false'));
  }
});

const cashierScreens = [
  {id:'cashier-dashboard', label:'Orders Dashboard'},
];

const custRail = document.getElementById('customer-rail');
customerScreens.forEach((s,i)=>{
  const el = document.createElement('div');
  el.className='rail-item'; el.id='nav-'+s.id;
  el.innerHTML = `<div class="petal"><span class="num">${i+1}</span></div><span class="label">${s.label}</span><span class="check">✓</span>`;
  el.onclick=()=>go(s.id);
  custRail.appendChild(el);
});
const adminRail = document.getElementById('admin-rail');
adminScreens.forEach((s)=>{
  const el = document.createElement('div');
  el.className='rail-admin-item'; el.id='nav-'+s.id;
  el.innerHTML = `<span class="dot"></span><span class="label">${s.label}</span>`;
  el.onclick=()=>go(s.id);
  adminRail.appendChild(el);
});
const cashierRail = document.getElementById('cashier-rail');
cashierScreens.forEach((s)=>{
  const el = document.createElement('div');
  el.className='rail-admin-item'; el.id='nav-'+s.id;
  el.innerHTML = `<span class="dot"></span><span class="label">${s.label}</span>`;
  el.onclick=()=>go(s.id);
  cashierRail.appendChild(el);
});

const AUTH_KEYS = {
  admin: 'florea-admin-auth',
  cashier: 'florea-cashier-auth'
};
const staffScreenStateStorageKey = 'florea-staff-screen-v1';
let adminSessionVerified = false;

function readStaffScreenState() {
  try {
    const state = JSON.parse(sessionStorage.getItem(staffScreenStateStorageKey) || 'null');
    const validAdminScreen = state?.role === 'admin' && adminProtectedScreenIds.has(state.screen);
    const validCashierScreen = state?.role === 'cashier' && state.screen === 'cashier-dashboard';
    if (validAdminScreen || validCashierScreen) return state;
    clearStaffScreenState();
    return null;
  } catch (error) {
    console.warn('Unable to restore the saved staff screen.', error);
    clearStaffScreenState();
    return null;
  }
}

function saveStaffScreenState(role, screen) {
  try {
    sessionStorage.setItem(staffScreenStateStorageKey, JSON.stringify({ role, screen }));
  } catch (error) {
    console.warn('Unable to remember the current staff screen.', error);
  }
}

function clearStaffScreenState() {
  try {
    sessionStorage.removeItem(staffScreenStateStorageKey);
  } catch (error) {
    console.warn('Unable to clear the saved staff screen.', error);
  }
}

function isAuthenticated(role){
  if (role === 'admin' && !FloreaOrderSync.isLocal()) return adminSessionVerified;
  try {
    const storage = role === 'cashier' && !FloreaOrderSync.isLocal() ? sessionStorage : localStorage;
    return storage.getItem(AUTH_KEYS[role]) === 'true';
  } catch (e) {
    return false;
  }
}

function setAuthenticated(role, value){
  if (role === 'admin' && !FloreaOrderSync.isLocal()) adminSessionVerified = Boolean(value);
  try {
    const storage = role === 'cashier' && !FloreaOrderSync.isLocal() ? sessionStorage : localStorage;
    storage.setItem(AUTH_KEYS[role], value ? 'true' : 'false');
    if (role === 'cashier' && !value) sessionStorage.removeItem('florea-cashier-session-token');
  } catch (e) {}
}

function startCustomerJourney() {
  const field = document.getElementById('customer-name-input');
  const name = field ? field.value.trim() : '';
  if (!name) {
    if (field) field.focus();
    alert('Please enter your name first.');
    return;
  }

  customerNameForSession = name;
  try {
    localStorage.setItem('florea-customer-name', name);
  } catch (error) {
    console.warn('Unable to save customer name.', error);
  }
  try {
    sessionStorage.setItem(customerSessionNameStorageKey, name);
  } catch (error) {
    console.warn('Unable to retain the customer name for this session.', error);
  }
  loadCustomerFavorites(true);
  updateCustomerGreeting(name);
  openCatalog(null);
  loadProductRatings(false);
}

function updateCustomerGreeting(name) {
  const greeting = document.getElementById('customer-greeting');
  if (greeting) greeting.textContent = `Hi, ${name} 👋`;
}

const customerFeedbackStorageKey = 'florea-customer-feedback';
let customerFeedbackSuccessTimer = null;
let customerFeedbackSuccessToastTimer = null;
let customerFeedbackSuccessToastCleanupTimer = null;

function showCustomerFeedbackSuccessToast() {
  let toast = document.getElementById('customer-feedback-success-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'customer-feedback-success-toast';
    toast.className = 'customer-feedback-success-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.append(toast);
  }

  window.clearTimeout(customerFeedbackSuccessToastTimer);
  window.clearTimeout(customerFeedbackSuccessToastCleanupTimer);
  toast.textContent = 'Thank you! Your feedback was sent to the café.';
  toast.hidden = false;
  toast.classList.remove('is-visible');
  void toast.offsetWidth;
  toast.classList.add('is-visible');
  customerFeedbackSuccessToastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    customerFeedbackSuccessToastCleanupTimer = window.setTimeout(() => {
      if (!toast.classList.contains('is-visible')) toast.hidden = true;
    }, 220);
  }, 4000);
}

function openCustomerFeedback() {
  const dialog = document.getElementById('customer-feedback-dialog');
  const form = document.getElementById('customer-feedback-form');
  const fields = document.getElementById('customer-feedback-fields');
  const nameInput = document.getElementById('customer-feedback-name');
  const status = document.getElementById('customer-feedback-status');
  if (!dialog || !form || !fields || !nameInput || !status) {
    console.error('Customer feedback form is unavailable.');
    return;
  }

  window.clearTimeout(customerFeedbackSuccessTimer);
  customerFeedbackSuccessTimer = null;
  dialog.classList.remove('is-success-closing');
  form.reset();
  fields.hidden = false;
  fields.classList.remove('is-fading-out');
  fields.removeAttribute('aria-hidden');
  fields.querySelectorAll('input, textarea, button').forEach(control => {
    control.disabled = false;
  });
  status.hidden = true;
  status.classList.remove('is-error');
  try {
    nameInput.value = localStorage.getItem('florea-customer-name') || '';
  } catch (error) {
    console.warn('Unable to load the saved customer name for feedback.', error);
  }
  dialog.showModal();
  window.FloreaCustomerSession.update({
    feedbackOpen: true,
    feedbackDraft: { name: nameInput.value, message: '' }
  });
}

function closeCustomerFeedback() {
  document.getElementById('customer-feedback-dialog')?.close();
  window.FloreaCustomerSession.update({ feedbackOpen: false });
}

async function submitCustomerFeedback(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const nameInput = document.getElementById('customer-feedback-name');
  const messageInput = document.getElementById('customer-feedback-message');
  const status = document.getElementById('customer-feedback-status');
  const fields = document.getElementById('customer-feedback-fields');
  const submitButton = form.querySelector('button[type="submit"]');
  const customerName = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!customerName || !message) {
    status.textContent = 'Enter your name and feedback before sending.';
    status.classList.add('is-error');
    status.hidden = false;
    return;
  }

  submitButton.disabled = true;
  let submissionSucceeded = false;
  status.hidden = true;
  status.classList.remove('is-error');
  try {
    if (FloreaOrderSync.isLocal()) {
      const savedFeedback = JSON.parse(localStorage.getItem(customerFeedbackStorageKey) || '[]');
      if (!Array.isArray(savedFeedback)) {
        throw new Error('Saved feedback has an invalid format.');
      }
      savedFeedback.unshift({
        id: crypto.randomUUID(),
        customerName,
        message,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem(customerFeedbackStorageKey, JSON.stringify(savedFeedback));
    } else {
      const result = await FloreaOrderSync.request('/api/feedback', {
        method: 'POST',
        body: JSON.stringify({ customerName, message })
      });
      if (!result.feedback || typeof result.feedback.id !== 'string') {
        throw new Error('The feedback service returned an invalid response.');
      }
    }

    form.reset();
    submissionSucceeded = true;
    fields.setAttribute('aria-hidden', 'true');
    fields.classList.add('is-fading-out');
    fields.querySelectorAll('input, textarea, button').forEach(control => {
      control.disabled = true;
    });
    status.hidden = true;
    const dialog = document.getElementById('customer-feedback-dialog');
    dialog.classList.add('is-success-closing');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    customerFeedbackSuccessTimer = window.setTimeout(() => {
      fields.hidden = true;
      if (dialog.open) dialog.close();
      dialog.classList.remove('is-success-closing');
      customerFeedbackSuccessTimer = null;
      showCustomerFeedbackSuccessToast();
    }, reduceMotion ? 0 : 650);
    window.FloreaCustomerSession.update({
      feedbackOpen: false,
      feedbackDraft: { name: '', message: '' }
    });
  } catch (error) {
    console.error('Unable to send customer feedback.', error);
    status.textContent = `Your feedback could not be sent. ${error.message}`;
    status.classList.add('is-error');
    status.hidden = false;
  } finally {
    if (!submissionSucceeded) submitButton.disabled = false;
  }
}

document.getElementById('customer-feedback-form').addEventListener('submit', submitCustomerFeedback);

let selectedStaffLoginRole = 'admin';
let staffLoginSubmissionInProgress = false;
let cashierLoginSubmissionInProgress = false;
let staffLoginClockStarted = false;
let staffSystemStatusStarted = false;
let staffSystemStatusRequestInProgress = false;
const staffLoginRememberUsernameKeys = {
  admin: 'florea-admin-username',
  cashier: 'florea-cashier-username'
};

function restoreStaffLoginUsername(role) {
  const username = document.getElementById('admin-username-input');
  const remember = document.getElementById('admin-remember-username');
  if (!(username instanceof HTMLInputElement) || !(remember instanceof HTMLInputElement)) return;

  try {
    const savedUsername = localStorage.getItem(staffLoginRememberUsernameKeys[role]) || '';
    username.value = savedUsername;
    remember.checked = Boolean(savedUsername);
  } catch (storageError) {
    console.warn(`Unable to restore the remembered ${role} username.`, storageError);
    username.value = '';
    remember.checked = false;
  }
}

function rememberStaffLoginUsername() {
  const username = document.getElementById('admin-username-input');
  const remember = document.getElementById('admin-remember-username');
  if (!(username instanceof HTMLInputElement) || !(remember instanceof HTMLInputElement)) return;
  try {
    const key = staffLoginRememberUsernameKeys[selectedStaffLoginRole];
    if (remember.checked && username.value.trim()) {
      localStorage.setItem(key, username.value.trim());
    } else {
      localStorage.removeItem(key);
    }
  } catch (storageError) {
    console.warn(`Unable to remember the ${selectedStaffLoginRole} username.`, storageError);
  }
}

function selectStaffLoginRole(role) {
  if (staffLoginSubmissionInProgress) return;
  if (!['admin', 'cashier'].includes(role)) {
    console.error('Unsupported staff login role selected.');
    return;
  }

  if (role === selectedStaffLoginRole) return;
  rememberStaffLoginUsername();
  selectedStaffLoginRole = role;
  document.querySelectorAll('#admin-login [data-staff-role]').forEach(button => {
    const isSelected = button.dataset.staffRole === role;
    button.setAttribute('aria-pressed', String(isSelected));
    button.classList.toggle('is-selected', isSelected);
  });

  const heading = document.getElementById('staff-login-heading');
  const description = document.getElementById('staff-login-description');
  const username = document.getElementById('admin-username-input');
  const password = document.getElementById('admin-password-input');
  const message = document.getElementById('admin-login-error');
  if (heading) heading.textContent = role === 'admin' ? 'Admin Access' : 'Cashier Access';
  if (description) {
    description.textContent = role === 'admin'
      ? 'Administrator control · secure sign in'
      : 'Point-of-sale access · secure sign in';
  }
  document.querySelectorAll('#admin-login [data-role-icon]').forEach(icon => {
    icon.hidden = icon.dataset.roleIcon !== role;
  });
  if (username instanceof HTMLInputElement) {
    username.name = `${role}-username`;
    username.placeholder = role === 'admin' ? 'Enter admin username' : 'Enter cashier username';
  }
  if (password instanceof HTMLInputElement) {
    password.name = `${role}-password`;
    password.value = '';
    password.type = 'password';
    const toggle = document.querySelector('#admin-login .cashier-password-toggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', 'false');
      toggle.setAttribute('aria-label', 'Show password');
      toggle.querySelectorAll('[data-password-icon]').forEach(icon => {
        icon.hidden = icon.dataset.passwordIcon !== 'hidden';
      });
    }
  }
  if (message) {
    message.textContent = '';
    message.hidden = true;
    delete message.dataset.state;
  }
  restoreStaffLoginUsername(role);
}

async function loginAdminForm(event) {
  event?.preventDefault();
  if (staffLoginSubmissionInProgress) return;
  const usernameField = document.getElementById('admin-username-input');
  const passwordField = document.getElementById('admin-password-input');
  const username = usernameField instanceof HTMLInputElement ? usernameField.value.trim() : '';
  const password = passwordField instanceof HTMLInputElement ? passwordField.value : '';
  const role = selectedStaffLoginRole;
  const error = document.getElementById('admin-login-error');
  if (error) error.hidden = true;

  if (!username || password.length === 0) {
    setAdminLoginMessage('Enter your username and password to continue.');
    (!username ? usernameField : passwordField)?.focus();
    return;
  }

  staffLoginSubmissionInProgress = true;
  setAdminLoginLoading(true);
  try {
    const result = await FloreaOrderSync.request(
      role === 'admin' ? '/api/admin-auth' : '/api/cashier-auth',
      {
        method: 'POST',
        body: JSON.stringify({
          username: role === 'admin' ? username.toLowerCase() : username,
          password
        })
      }
    );
    if (result?.authenticated !== true) {
      throw new Error('The sign-in service did not verify your account.');
    }
    if (role === 'cashier' && typeof result?.sessionToken === 'string') {
      sessionStorage.setItem('florea-cashier-session-token', result.sessionToken);
    }
    setAuthenticated(role, true);
    if (passwordField) passwordField.value = '';
    setAdminLoginMessage(
      `${role === 'admin' ? 'Admin' : 'Cashier'} sign-in verified. Opening your dashboard…`,
      'success'
    );
    setAdminLoginLoading(true, 'Opening dashboard…');
    await new Promise(resolve => window.setTimeout(resolve, 350));
    go(role === 'admin' ? 'admin-dashboard' : 'cashier-dashboard');
  } catch (requestError) {
    if (requestError instanceof TypeError || !requestError.status || requestError.status >= 500) {
      console.error('Staff sign-in request failed.', requestError);
    }
    setAdminLoginMessage(requestError instanceof TypeError
      ? 'Unable to reach the secure sign-in service. Check your connection and try again.'
      : requestError.message || 'Sign-in failed. Check your details and try again.');
    passwordField?.focus();
  } finally {
    staffLoginSubmissionInProgress = false;
    setAdminLoginLoading(false);
  }
}

async function loginAdmin() {
  return loginAdminForm();
}

function setAdminLoginMessage(message, state = 'error') {
  const messageElement = document.getElementById('admin-login-error');
  if (!messageElement) return;
  messageElement.textContent = message;
  messageElement.dataset.state = state;
  messageElement.hidden = false;
}

function setAdminLoginLoading(isLoading, loadingLabel = 'Signing in…') {
  const button = document.getElementById('admin-login-submit');
  const label = document.getElementById('admin-login-submit-label');
  const spinner = document.getElementById('admin-login-spinner');
  const form = document.getElementById('admin-login-form');
  if (button) button.disabled = isLoading;
  if (label) label.textContent = isLoading ? loadingLabel : 'Sign In';
  if (spinner) spinner.hidden = !isLoading;
  if (form) form.setAttribute('aria-busy', String(isLoading));
  document.querySelectorAll('#admin-login [data-staff-role]').forEach(roleButton => {
    roleButton.disabled = isLoading;
  });
}

function updateStaffSystemIndicator(role, service, state, label) {
  const indicator = document.getElementById(`${role}-${service}-indicator`);
  const statusLabel = document.getElementById(`${role}-${service}-label`);
  if (!indicator || !statusLabel) return;
  indicator.dataset.state = state;
  statusLabel.textContent = label;
}

async function updateStaffSystemStatus() {
  if (!document.querySelector('#admin-login.active, #cashier-login.active')) return;
  if (staffSystemStatusRequestInProgress) return;
  staffSystemStatusRequestInProgress = true;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await FloreaOrderSync.fetchApi('/api/system-status', {
      cache: 'no-store',
      signal: controller.signal
    });
    const result = await response.json();
    if (typeof result?.backend !== 'boolean' ||
        typeof result?.database !== 'boolean' ||
        typeof result?.databaseConfigured !== 'boolean' ||
        typeof result?.storage !== 'boolean') {
      throw new Error('The system-status response is incomplete.');
    }
    for (const role of ['admin', 'cashier']) {
      updateStaffSystemIndicator(
        role,
        'backend',
        result.backend ? 'online' : 'offline',
        result.backend ? 'Backend: Online' : 'Backend: Unavailable'
      );
      let databaseState = 'unconfigured';
      let databaseLabel = 'Database: Not configured';
      if (result.database) {
        databaseState = 'online';
        databaseLabel = 'Database: Connected';
      } else if (result.databaseConfigured) {
        databaseState = 'offline';
        databaseLabel = 'Database: Unavailable';
      } else if (!result.storage) {
        databaseState = 'offline';
        databaseLabel = 'Data store: Unavailable';
      }
      updateStaffSystemIndicator(role, 'database', databaseState, databaseLabel);
    }
    if (!response.ok && result.backend !== true) {
      throw new Error(`System status returned ${response.status}.`);
    }
  } catch (error) {
    for (const role of ['admin', 'cashier']) {
      updateStaffSystemIndicator(role, 'backend', 'offline', 'Backend: Unavailable');
      updateStaffSystemIndicator(role, 'database', 'offline', 'Database: Unavailable');
    }
    console.warn('Unable to verify staff system connectivity.', error);
  } finally {
    window.clearTimeout(timeout);
    staffSystemStatusRequestInProgress = false;
  }
}

function initializeStaffLoginClockAndStatus() {
  if (!staffLoginClockStarted) {
    staffLoginClockStarted = true;
    const dateFormatter = new Intl.DateTimeFormat('en-PH', {
      timeZone: 'Asia/Manila',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    const timeFormatter = new Intl.DateTimeFormat('en-PH', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    const yearFormatter = new Intl.DateTimeFormat('en-PH', {
      timeZone: 'Asia/Manila',
      year: 'numeric'
    });
    const updateClock = () => {
      if (!document.querySelector('#admin-login.active, #cashier-login.active')) return;
      const now = new Date();
      for (const role of ['admin', 'cashier']) {
        const date = document.getElementById(`${role}-login-date`);
        const clock = document.getElementById(`${role}-login-clock`);
        const year = document.getElementById(role === 'admin' ? 'staff-login-year' : 'cashier-login-year');
        if (date) {
          date.dateTime = now.toISOString();
          date.textContent = dateFormatter.format(now);
        }
        if (clock) clock.textContent = timeFormatter.format(now);
        if (year) year.textContent = yearFormatter.format(now);
      }
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  if (!staffSystemStatusStarted) {
    staffSystemStatusStarted = true;
    updateStaffSystemStatus();
    window.setInterval(updateStaffSystemStatus, 30000);
    window.addEventListener('online', updateStaffSystemStatus);
    window.addEventListener('offline', updateStaffSystemStatus);
  }
}

function initializeAdminLogin() {
  const username = document.getElementById('admin-username-input');
  const remember = document.getElementById('admin-remember-username');
  if (username instanceof HTMLInputElement && remember instanceof HTMLInputElement) {
    restoreStaffLoginUsername(selectedStaffLoginRole);
    remember.addEventListener('change', rememberStaffLoginUsername);
    username.addEventListener('change', rememberStaffLoginUsername);
  }

  initializeStaffLoginClockAndStatus();
}

function togglePasswordVisibility(inputId, button) {
  const input = document.getElementById(inputId);
  if (!(input instanceof HTMLInputElement)) {
    console.error(`Password visibility control could not find "${inputId}".`);
    return;
  }
  const isVisible = input.type === 'password';
  input.type = isVisible ? 'text' : 'password';
  button.setAttribute('aria-pressed', String(isVisible));
  button.setAttribute('aria-label', isVisible ? 'Hide password' : 'Show password');
  button.querySelectorAll('[data-password-icon]').forEach(icon => {
    const shouldHide = icon.dataset.passwordIcon !== (isVisible ? 'visible' : 'hidden');
    if (shouldHide) icon.setAttribute('hidden', '');
    else icon.removeAttribute('hidden');
  });
}

function setCashierLoginMessage(message, state = 'error') {
  const messageElement = document.getElementById('cashier-login-error');
  if (!messageElement) return;
  messageElement.textContent = message;
  messageElement.dataset.state = state;
  messageElement.hidden = false;
}

function setCashierLoginLoading(isLoading) {
  const button = document.getElementById('cashier-login-submit');
  const label = document.getElementById('cashier-login-submit-label');
  const spinner = document.getElementById('cashier-login-spinner');
  const form = document.getElementById('cashier-login-form');
  if (button) button.disabled = isLoading;
  if (label) label.textContent = isLoading ? 'Signing in…' : 'Sign In';
  if (spinner) spinner.hidden = !isLoading;
  if (form) form.setAttribute('aria-busy', String(isLoading));
}

function rememberCashierUsername() {
  const username = document.getElementById('cashier-username-input');
  const remember = document.getElementById('cashier-remember-username');
  if (!(username instanceof HTMLInputElement) || !(remember instanceof HTMLInputElement)) return;
  try {
    if (remember.checked) localStorage.setItem('florea-cashier-username', username.value.trim());
    else localStorage.removeItem('florea-cashier-username');
  } catch (storageError) {
    console.warn('Unable to remember the cashier username.', storageError);
  }
}

function initializeCashierLogin() {
  const username = document.getElementById('cashier-username-input');
  const remember = document.getElementById('cashier-remember-username');
  if (username instanceof HTMLInputElement && remember instanceof HTMLInputElement) {
    try {
      const savedUsername = localStorage.getItem('florea-cashier-username');
      if (savedUsername) {
        username.value = savedUsername;
        remember.checked = true;
      }
    } catch (storageError) {
      console.warn('Unable to restore the remembered cashier username.', storageError);
    }
    remember.addEventListener('change', rememberCashierUsername);
    username.addEventListener('change', rememberCashierUsername);
  }

  initializeStaffLoginClockAndStatus();
}

async function loginCashier(event) {
  event?.preventDefault();
  if (cashierLoginSubmissionInProgress) return;
  const usernameField = document.getElementById('cashier-username-input');
  const passwordField = document.getElementById('cashier-password-input');
  const username = usernameField instanceof HTMLInputElement ? usernameField.value.trim() : '';
  const password = passwordField instanceof HTMLInputElement ? passwordField.value : '';
  const error = document.getElementById('cashier-login-error');
  if (error) error.hidden = true;

  if (!username || password.length === 0) {
    setCashierLoginMessage('Enter your username and password to continue.');
    (!username ? usernameField : passwordField)?.focus();
    return;
  }

  cashierLoginSubmissionInProgress = true;
  setCashierLoginLoading(true);
  try {
    const result = await FloreaOrderSync.request('/api/cashier-auth', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    if (result?.authenticated !== true) {
      throw new Error('The sign-in service did not verify your account.');
    }
    if (typeof result?.sessionToken === 'string') {
      sessionStorage.setItem('florea-cashier-session-token', result.sessionToken);
    }
    rememberCashierUsername();
    if (passwordField) passwordField.value = '';
    setCashierLoginMessage('Login successful. Opening your dashboard…', 'success');
    await new Promise(resolve => window.setTimeout(resolve, 300));
    setAuthenticated('cashier', true);
    go('cashier-dashboard');
  } catch (requestError) {
    if (requestError instanceof TypeError || !requestError.status || requestError.status >= 500) {
      console.error('Cashier sign-in request failed.', requestError);
    }
    setCashierLoginMessage(requestError instanceof TypeError
      ? 'Unable to reach the system. Check your connection and try again.'
      : requestError.message || 'System error. Please try again.');
    if (passwordField) passwordField.focus();
  } finally {
    cashierLoginSubmissionInProgress = false;
    setCashierLoginLoading(false);
  }
}

function logoutAdmin() {
  setAuthenticated('admin', false);
  clearStaffScreenState();
  if (!FloreaOrderSync.isLocal()) {
    FloreaOrderSync.request('/api/admin-auth', { method: 'DELETE' }).catch(error => {
      console.error('Unable to end the admin server session.', error);
    });
  }
}

async function logoutCashier() {
  let logoutError = null;
  if (!FloreaOrderSync.isLocal()) {
    try {
      await FloreaOrderSync.request('/api/cashier-auth', { method: 'DELETE' });
    } catch (error) {
      logoutError = error;
      console.error('Unable to close the cashier server session.', error);
    }
  }
  setAuthenticated('cashier', false);
  clearStaffScreenState();
  window.cashierInitialized = false;
  window.resetCashierDashboard?.();
  const loginMessage = document.getElementById('cashier-login-error');
  if (loginMessage) loginMessage.hidden = true;
  go('cashier-login');
  if (logoutError) alert(`The browser session was cleared, but the server logout request failed. ${logoutError.message}`);
}

const isPublicCustomerView = window.location.pathname === '/' ||
  /^\/menu\/?$/.test(window.location.pathname) ||
  new URLSearchParams(window.location.search).get('view') === 'customer';
const customerSessionStateStorageKey = 'florea-customer-session-v1';
window.FloreaCustomerSession = {
  read() {
    try {
      const savedState = sessionStorage.getItem(customerSessionStateStorageKey);
      if (!savedState) return {};
      const state = JSON.parse(savedState);
      if (!state || typeof state !== 'object' || Array.isArray(state)) {
        throw new Error('Saved customer session has an invalid format.');
      }
      return state;
    } catch (error) {
      console.warn('Unable to restore the customer session.', error);
      return {};
    }
  },
  update(updates) {
    try {
      sessionStorage.setItem(customerSessionStateStorageKey, JSON.stringify({
        ...this.read(),
        ...updates
      }));
    } catch (error) {
      console.warn('Unable to save the customer session.', error);
    }
  }
};
const customerSessionNameStorageKey = 'florea-customer-name-session';
let customerNameForSession = '';
try {
  customerNameForSession = sessionStorage.getItem(customerSessionNameStorageKey) || '';
  const nameInput = document.getElementById('customer-name-input');
  if (nameInput && customerNameForSession) nameInput.value = customerNameForSession;
} catch (error) {
  console.warn('Unable to restore the customer name for this session.', error);
}
const customerFavoritesStoragePrefix = 'florea-customer-favorites:';
const favoritesCatalogCategory = 'Favorites';
let customerFavorites = new Set();
let customerFavoritesStorageKey = null;
let customerFavoritesLoaded = false;

function getCustomerFavoritesStorageKey() {
  let customerName = customerNameForSession.trim();
  if (!customerName) {
    try {
      customerName = localStorage.getItem('florea-customer-name') || '';
    } catch (error) {
      console.error('Unable to identify the customer for favorites.', error);
      return null;
    }
  }
  const owner = customerName.trim().normalize('NFKC').toLocaleLowerCase();
  return owner ? `${customerFavoritesStoragePrefix}${encodeURIComponent(owner)}` : null;
}

function showCustomerFavoriteNotice(message, isError = false) {
  let notice = document.getElementById('customer-favorite-notice');
  if (!notice) {
    notice = document.createElement('div');
    notice.id = 'customer-favorite-notice';
    notice.className = 'rating-notice';
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    document.body.appendChild(notice);
  }
  notice.textContent = message;
  notice.classList.toggle('is-error', isError);
  notice.hidden = false;
  clearTimeout(notice.timeoutId);
  notice.timeoutId = setTimeout(() => { notice.hidden = true; }, 3500);
}

function loadCustomerFavorites(force = false) {
  const storageKey = getCustomerFavoritesStorageKey();
  if (!storageKey) {
    customerFavorites = new Set();
    customerFavoritesStorageKey = null;
    customerFavoritesLoaded = false;
    updateFavoriteNavigationLabels();
    return false;
  }
  if (!force && customerFavoritesLoaded && storageKey === customerFavoritesStorageKey) return true;

  customerFavorites = new Set();
  customerFavoritesStorageKey = storageKey;
  customerFavoritesLoaded = false;
  try {
    const savedFavorites = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(savedFavorites) || savedFavorites.some(item => typeof item !== 'string')) {
      throw new Error('Saved favorites have an invalid format.');
    }
    customerFavorites = new Set(savedFavorites);
    customerFavoritesLoaded = true;
    updateFavoriteNavigationLabels();
    return true;
  } catch (error) {
    console.error('Unable to load customer favorites.', error);
    showCustomerFavoriteNotice(`Favorites could not be loaded: ${error.message}`, true);
    return false;
  }
}

function getFavoriteProductId(category, productName) {
  return JSON.stringify([category, productName]);
}

function updateFavoriteNavigationLabels() {
  const count = customerFavorites.size;
  document.querySelectorAll('[data-favorites-link]').forEach(link => {
    link.textContent = `♡ Favorites${count ? ` (${count})` : ''}`;
  });
}

function updateProductFavoriteButton() {
  const button = document.getElementById('product-favorite-toggle');
  if (!button || !selectedProduct) return;
  loadCustomerFavorites();
  const isFavorite = customerFavorites.has(getFavoriteProductId(selectedProduct.category, selectedProduct.name));
  button.textContent = isFavorite ? '♥' : '♡';
  button.classList.toggle('is-favorite', isFavorite);
  button.setAttribute('aria-label', isFavorite
    ? `Remove ${selectedProduct.name} from favorites`
    : `Add ${selectedProduct.name} to favorites`);
  button.setAttribute('aria-pressed', String(isFavorite));
}

function toggleSelectedProductFavorite() {
  if (!selectedProduct) return;
  const storageKey = getCustomerFavoritesStorageKey();
  if (!storageKey) {
    showCustomerFavoriteNotice('Enter your name to save customer favorites.', true);
    return;
  }
  if (!loadCustomerFavorites()) return;

  const productId = getFavoriteProductId(selectedProduct.category, selectedProduct.name);
  const nextFavorites = new Set(customerFavorites);
  const isFavorite = nextFavorites.has(productId);
  if (isFavorite) nextFavorites.delete(productId);
  else nextFavorites.add(productId);

  try {
    localStorage.setItem(storageKey, JSON.stringify([...nextFavorites]));
  } catch (error) {
    console.error('Unable to save customer favorites.', error);
    showCustomerFavoriteNotice(`Favorite could not be saved: ${error.message}`, true);
    return;
  }

  customerFavorites = nextFavorites;
  customerFavoritesStorageKey = storageKey;
  customerFavoritesLoaded = true;
  updateFavoriteNavigationLabels();
  updateProductFavoriteButton();
  showCustomerFavoriteNotice(isFavorite
    ? `${selectedProduct.name} removed from Favorites.`
    : `${selectedProduct.name} saved to Favorites.`);
  if (activeCatalogCategory === favoritesCatalogCategory) {
    renderCatalogProducts(favoritesCatalogCategory, activeCatalogSearch);
  }
}

function openCustomerFavorites() {
  loadCustomerFavorites(true);
  activeCatalogCategory = favoritesCatalogCategory;
  activeCatalogSearch = '';
  go('catalog');
}

window.addEventListener('storage', event => {
  if (event.key !== getCustomerFavoritesStorageKey()) return;
  loadCustomerFavorites(true);
  updateProductFavoriteButton();
  if (activeCatalogCategory === favoritesCatalogCategory) {
    renderCatalogProducts(favoritesCatalogCategory, activeCatalogSearch);
  }
});

loadCustomerFavorites();
updateFavoriteNavigationLabels();

const customerNameInput = document.getElementById('customer-name-input');
customerNameInput?.addEventListener('input', () => {
  customerNameForSession = customerNameInput.value.trim();
  try {
    if (customerNameForSession) {
      sessionStorage.setItem(customerSessionNameStorageKey, customerNameForSession);
    } else {
      sessionStorage.removeItem(customerSessionNameStorageKey);
    }
  } catch (error) {
    console.warn('Unable to retain the customer name for this session.', error);
  }
});
customerNameInput?.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    startCustomerJourney();
  }
});
const routePath = window.location.pathname.replace(/\/+$/, '') || '/';
const requestedView = new URLSearchParams(window.location.search).get('view') ||
  (['/admin', '/cashier', '/staff'].includes(routePath) ? 'staff' : null);
const isStaffPortalView = ['admin', 'cashier', 'staff'].includes(requestedView);
const requestedScreen = new URLSearchParams(window.location.search).get('screen');

function hasCustomerNameForSession() {
  return Boolean(customerNameForSession.trim());
}

function blockUnnamedCustomerClick(event) {
  if (!isPublicCustomerView || hasCustomerNameForSession()) return;
  const target = event.target instanceof Element ? event.target : event.target?.parentElement;
  if (!target || target.closest('#customer-name-input, #customer-name-continue, #customer-install-app, .install-app-dialog__close, .install-app-dialog, #customer-full-menu-open, #customer-full-menu-close, a[data-customer-contact], a.customer-facebook-link, a.customer-instagram-link')) return;
  const interactive = target.closest(
    'button, a[href], input, select, textarea, [onclick], [data-ui-action], [role="button"], [tabindex]:not([tabindex="-1"])'
  );
  if (!interactive) return;

  event.preventDefault();
  event.stopImmediatePropagation();
  document.getElementById('customer-name-input')?.focus();
  alert('Please enter your name first.');
}

document.addEventListener('click', blockUnnamedCustomerClick, true);
document.addEventListener('submit', event => {
  if (!isPublicCustomerView || hasCustomerNameForSession()) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  document.getElementById('customer-name-input')?.focus();
  alert('Please enter your name first.');
}, true);

let scrollRevealObserver;
let activeScreenMutationObserver;
let catalogScrollTop = 0;
const scrollRevealSelector = '.card, .card-soft, .hero-banner, .section-title, .grid > *, .admin-topbar, .mobile-nav, .login-shell, tbody tr, .customer-featured-card, .cashier-summary-card, .cashier-order-card, .cashier-transaction-summary > div, .cashier-transaction-row, .cashier-notification-row, .cashier-customer-feedback-card';

function revealScrollElements(root) {
  if (!root || !root.closest('.screen.active')) return;
  if (root.matches?.('#catalog-grid, #catalog-grid .customer-catalog-card') ||
      root.closest?.('#catalog-grid')) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    scrollRevealObserver ||= new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        scrollRevealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  }

  const targets = new Set();
  if (root.nodeType === Node.ELEMENT_NODE && root.matches(scrollRevealSelector)) targets.add(root);
  root.querySelectorAll(scrollRevealSelector).forEach(element => targets.add(element));
  targets.forEach((element, index) => {
    if (element.classList.contains('system-reveal')) return;
    element.classList.add('system-reveal');
    element.style.setProperty('--system-reveal-delay', `${Math.min(index, 5) * 45}ms`);
    if (reduceMotion || !scrollRevealObserver) {
      element.classList.add('is-visible');
    } else {
      scrollRevealObserver.observe(element);
    }
  });
}

function observeScreenReveals(screen) {
  activeScreenMutationObserver?.disconnect();
  revealScrollElements(screen);
  if (!('MutationObserver' in window) || !screen) return;
  activeScreenMutationObserver = new MutationObserver(records => {
    records.forEach(record => {
      if (screen.id === 'selection' && record.target.closest('#selection-content')) return;
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) revealScrollElements(node);
      });
    });
  });
  activeScreenMutationObserver.observe(screen, { childList: true, subtree: true });
}

function go(id){
  if (isStaffPortalView && id === 'cashier-login') {
    id = 'admin-login';
  }
  if (adminProtectedScreenIds.has(id) && !isAuthenticated('admin')) {
    id = 'admin-login';
  }
  if (id === 'cashier-dashboard' && !isAuthenticated('cashier')) {
    id = 'cashier-login';
  }
  if (isPublicCustomerView && id !== 'qr-landing' && !hasCustomerNameForSession()) {
    id = 'qr-landing';
  }

  const activeScreen = document.querySelector('.screen.active');
  if (activeScreen?.id === 'catalog' && id === 'product-details') {
    catalogScrollTop = window.scrollY;
    window.FloreaCustomerSession.update({ catalogScrollTop });
  }
  const restoreCatalogScroll = id === 'catalog' && activeScreen?.id === 'product-details';

  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const target = document.getElementById(id);
  if (!target) return;
  if (isPublicCustomerView && customerJourneyScreenIds.has(id)) {
    window.FloreaCustomerSession.update({ screen: id });
  }
  const isAdminPage = adminProtectedScreenIds.has(id) || id === 'admin-login';
  document.body.classList.toggle('admin-view', isAdminPage);
  document.documentElement.classList.toggle('admin-view', isAdminPage);
  document.body.classList.toggle('staff-portal-view', isStaffPortalView);
  document.documentElement.classList.toggle('staff-portal-view', isStaffPortalView);
  if (isAdminPage) renderAdminNavigation(id);
  if (id === 'catalog') renderCatalogProducts(activeCatalogCategory, activeCatalogSearch);
  if (id === 'menu-home') {
    try {
      const customerName = localStorage.getItem('florea-customer-name');
      if (customerName) updateCustomerGreeting(customerName);
    } catch (error) {
      console.warn('Unable to restore customer name.', error);
    }
  }
  target.classList.add('active');
  if (id === 'admin-login' || id === 'cashier-login') {
    updateStaffSystemStatus();
  }
  if (adminProtectedScreenIds.has(id)) {
    saveStaffScreenState('admin', id);
  } else if (id === 'cashier-dashboard') {
    saveStaffScreenState('cashier', id);
  }
  document.querySelectorAll('.rail-item, .rail-admin-item').forEach(s=>s.classList.remove('active'));
  const navEl = document.getElementById('nav-'+id);
  if(navEl) navEl.classList.add('active');

  const cust = customerScreens.find(s=>s.id===id);
  const adm = adminScreens.find(s=>s.id===id);
  const cashier = cashierScreens.find(s=>s.id===id);
  const isCustomerFlowPage = Boolean(cust) || id === 'selection' || id === 'sent-confirmation';
  const isCustomerPage = isCustomerFlowPage && isPublicCustomerView;
  document.body.classList.toggle('customer-view', isCustomerPage);
  document.documentElement.classList.toggle('customer-view', isCustomerPage);
  const isCashierPage = Boolean(cashier) || id === 'cashier-login';
  document.body.classList.toggle('cashier-view', isCashierPage);
  document.documentElement.classList.toggle('cashier-view', isCashierPage);
  window.updateCustomerCartButton?.();
  if (isCustomerPage && id === 'qr-landing' &&
      window.matchMedia('(max-width: 600px)').matches) {
    target.classList.remove('mobile-entry');
    void target.offsetWidth;
    const clearMobileEntry = event => {
      if (event.animationName !== 'mobile-entry-fade') return;
      target.classList.remove('mobile-entry');
      target.removeEventListener('animationend', clearMobileEntry);
    };
    target.classList.add('mobile-entry');
    target.addEventListener('animationend', clearMobileEntry);
  }
  document.getElementById('crumb-group').textContent = cust ? 'Customer Journey' : (cashier ? 'Cashier Dashboard' : 'Admin Console');
  document.getElementById('crumb-screen').textContent = cust ? cust.label : (adm ? adm.label : (cashier ? cashier.label : id));

  // mark completed steps in customer flow
  if(cust){
    const idx = customerScreens.findIndex(s=>s.id===id);
    customerScreens.forEach((s,i)=>{
      const n = document.getElementById('nav-'+s.id);
      if(n){ if(i<idx) n.classList.add('done'); else n.classList.remove('done'); }
    });
  }
  if (id === 'order-management' && typeof renderLiveOrderManagementRow === 'function') {
    try {
      const savedOrders = JSON.parse(localStorage.getItem('florea-cashier-orders') || '[]');
      if (savedOrders[0] && savedOrders[0].customerName) renderLiveOrderManagementRow(savedOrders[0]);
    } catch (error) {
      console.warn('Unable to refresh Order Management.', error);
    }
  }
  observeScreenReveals(target);
  if (restoreCatalogScroll) {
    window.scrollTo({ top: catalogScrollTop, behavior: 'auto' });
  } else if (isStaffPortalView) {
    window.requestAnimationFrame(() => {
      if (document.body.classList.contains('staff-portal-view')) {
        const activeScreenTop = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: activeScreenTop, left: 0, behavior: 'auto' });
      }
    });
  } else {
    document.getElementById('stage').scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
  }
}
async function restoreInitialScreen() {
  const savedState = window.FloreaCustomerSession.read();
  if (isStaffPortalView) {
    const staffState = readStaffScreenState();
    if (staffState) {
      try {
        if (FloreaOrderSync.isLocal()) {
          if (!isAuthenticated(staffState.role)) {
            const error = new Error('Your staff session has ended. Please sign in again.');
            error.status = 401;
            throw error;
          }
        } else {
          const authEndpoint = staffState.role === 'admin' ? '/api/admin-auth' : '/api/cashier-auth';
          await FloreaOrderSync.request(authEndpoint, { cache: 'no-store' });
        }
        setAuthenticated(staffState.role, true);
        go(staffState.screen);
        return;
      } catch (error) {
        setAuthenticated(staffState.role, false);
        if (error.status === 401) clearStaffScreenState();
        go('admin-login');
        setAdminLoginMessage(error.status === 401
          ? error.message
          : `Unable to verify your staff session. ${error.message || 'Check your connection and try again.'}`);
        return;
      }
    }
    go('admin-login');
    return;
  }

  const savedScreen = customerJourneyScreenIds.has(savedState.screen) ? savedState.screen : null;
  const requestedCustomerScreen = requestedView === 'customer' &&
    customerJourneyScreenIds.has(requestedScreen) ? requestedScreen : null;
  const trackedOrder = localStorage.getItem('florea-watched-order-id');
  const initialScreen = isPublicCustomerView
    ? savedScreen || requestedCustomerScreen || (trackedOrder ? 'sent-confirmation' : 'qr-landing')
    : 'qr-landing';

  if (CUSTOMER_CATALOG_ORDER.includes(savedState.homeCategory)) {
    setCategory(savedState.homeCategory);
  }
  if (initialScreen === 'catalog') {
    activeCatalogCategory = savedState.catalogCategory === favoritesCatalogCategory ||
      CUSTOMER_CATALOG_ORDER.includes(savedState.catalogCategory)
      ? savedState.catalogCategory
      : null;
    activeCatalogSearch = typeof savedState.catalogSearch === 'string' ? savedState.catalogSearch : '';
    const sortModes = ['Popular', 'Price: Low to High', 'Price: High to Low', 'Name: A to Z'];
    activeCatalogSortMode = sortModes.includes(savedState.catalogSortMode) ? savedState.catalogSortMode : 'Popular';
  }
  if (Number.isFinite(savedState.catalogScrollTop)) {
    catalogScrollTop = savedState.catalogScrollTop;
  }

  if (initialScreen === 'product-details' && savedState.selectedProduct) {
    const savedProduct = savedState.selectedProduct;
    const product = (PRODUCTS[savedProduct.category] || []).find(item => item.n === savedProduct.name);
    if (product && product.stock !== 'Sold Out') {
      window.selectedProduct = product;
      selectedProduct = {
        name: product.n,
        price: savedProduct.price ?? product.p,
        category: savedState.selectedProduct.category,
        ...(savedProduct.drinkCategory ? { drinkCategory: savedProduct.drinkCategory } : {})
      };
      selectedDrinkSize = ['Medium', 'Large'].includes(savedState.selectedDrinkSize)
        ? savedState.selectedDrinkSize
        : 'Medium';
      selectedDrinkTemperature = ['Hot', 'Iced'].includes(savedState.selectedDrinkTemperature)
        ? savedState.selectedDrinkTemperature
        : 'Iced';
      updateProductDetailsDisplay();
    } else {
      console.warn('Unable to restore the saved customer product selection.');
    }
  }

  go(initialScreen);
  if (savedState.fullMenuOpen && document.getElementById('customer-full-menu-dialog')) {
    openFeaturedMenu();
    const grid = document.getElementById('customer-full-menu-grid');
    if (grid && Number.isFinite(savedState.fullMenuScrollTop)) {
      grid.scrollTop = savedState.fullMenuScrollTop;
    }
  }
}
window.addEventListener('DOMContentLoaded', async () => {
  try {
    initializeCashierLogin();
    initializeAdminLogin();
    await restoreInitialScreen();
    await window.FloreaCatalogReady;
  } finally {
    window.requestAnimationFrame(() => {
      document.documentElement.classList.remove('app-booting');
      if (isPublicCustomerView) {
        const initialScreen = document.querySelector('.screen.active');
        if (initialScreen) {
          initialScreen.classList.add('customer-entry');
          window.setTimeout(() => initialScreen.classList.remove('customer-entry'), 1500);
        }
      }
    });
  }
}, { once: true });

document.querySelectorAll('.device-toggle button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.device-toggle button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const stage = document.getElementById('stage');
    stage.classList.remove('tablet','desktop');
    const d = btn.dataset.device;
    if(d==='tablet') stage.classList.add('tablet');
    if(d==='desktop') stage.classList.add('desktop');
  });
});

// ============ PRODUCT SELECTION SYSTEM ============
let selectedProduct = null;
let selectedDrinkSize = 'Medium';
let selectedDrinkTemperature = 'Iced';

function persistSelectedCustomerProduct() {
    window.FloreaCustomerSession.update({
        selectedProduct: selectedProduct ? { ...selectedProduct } : null,
        selectedDrinkSize,
        selectedDrinkTemperature
    });
}

function getCatalogPriceRange(product, category) {
    if (DRINK_CATEGORIES.includes(category)) {
        const prices = getDrinkSizePrices(product, category);
        const availablePrices = [prices.Medium, prices.Large, prices.Hot]
            .filter(price => Number.isFinite(price));
        if (availablePrices.length) {
            const uniquePrices = [...new Set(availablePrices)];
            const minimumPrice = Math.min(...uniquePrices);
            const maximumPrice = Math.max(...uniquePrices);
            return minimumPrice === maximumPrice
                ? formatProductPrice(minimumPrice)
                : `${formatProductPrice(minimumPrice)} – ${formatProductPrice(maximumPrice)}`;
        }
    }
    const fallbackMatch = String(product.p || '').match(/₱?\s*(\d+(?:\.\d+)?)/);
    if (fallbackMatch) return formatProductPrice(Number(fallbackMatch[1]));
    return escapeCatalogText(product.p || '');
}

function getDrinkSizePrices(product, category) {
    const text = `${product.d || ''} ${product.p || ''}`;
    const usesLocalSizeNames = ['Refreshers', 'Frappe'].includes(category);
    const mediumPattern = usesLocalSizeNames ? /\bMedia\s*₱?\s*(\d+(?:\.\d+)?)/i : /\bM\s*₱?\s*(\d+(?:\.\d+)?)/i;
    const largePattern = usesLocalSizeNames ? /\bGrande\s*₱?\s*(\d+(?:\.\d+)?)/i : /\bL\s*₱?\s*(\d+(?:\.\d+)?)/i;
    const mediumMatch = text.match(mediumPattern);
    const largeMatch = text.match(largePattern);
    const hotMatch = text.match(/\bHot\s*₱?\s*(\d+(?:\.\d+)?)/i);
    const fallbackMatch = String(product.p || '').match(/₱?\s*(\d+(?:\.\d+)?)/);
    const mediumPrice = product.sizePrices?.Medium ??
        (mediumMatch ? Number(mediumMatch[1]) : (fallbackMatch ? Number(fallbackMatch[1]) : null));
    return {
        Medium: mediumPrice,
        Large: product.sizePrices?.Large ?? (largeMatch ? Number(largeMatch[1]) : null),
        Hot: hotMatch ? Number(hotMatch[1]) : null
    };
}

function addCatalogProductToCart(productName, category, sourceElement) {
    const product = (PRODUCTS[category] || []).find(item => item.n === productName);
    if (!product || getCustomerProductStock(product).outOfStock || typeof window.addToCart !== 'function') return;

    if (!DRINK_CATEGORIES.includes(category)) {
        window.addToCart(product.n, product.p, 1, {}, false, sourceElement);
        return;
    }

    const prices = getDrinkSizePrices(product, category);
    const drinkSize = Number.isFinite(prices.Medium) ? 'Medium' : 'Large';
    const price = prices[drinkSize];
    if (!Number.isFinite(price)) {
        console.error(`Unable to quick-add ${productName}: no valid medium or large price is configured.`);
        return;
    }
    window.addToCart(product.n, price, 1, {
        drinkCategory: category,
        drinkSize,
        ...(HOT_DRINK_CATEGORIES.includes(category) ? { drinkTemperature: 'Iced' } : {})
    }, false, sourceElement);
}

function renderCatalogQuickAddButton(product, category) {
    const supportsTemperature = HOT_DRINK_CATEGORIES.includes(category) &&
        getDrinkSizePrices(product, category).Hot !== null;
    const quickAddOptions = DRINK_CATEGORIES.includes(category)
        ? ` (${supportsTemperature ? 'Medium, Iced' : 'Medium'})`
        : '';
    const stock = getCustomerProductStock(product);
    const quickAddTitle = stock.outOfStock ? 'Out of stock' : (quickAddOptions ? `Quick add${quickAddOptions}` : 'Add to cart');
    const ariaLabel = stock.outOfStock
        ? `${product.n} is out of stock`
        : `Add ${product.n}${quickAddOptions} to cart`;
    return `<button class="customer-quick-add" type="button" data-quick-add data-product-name="${escapeCatalogText(product.n)}" data-product-category="${escapeCatalogText(category)}" aria-label="${escapeCatalogText(ariaLabel)}" title="${escapeCatalogText(quickAddTitle)}"${stock.outOfStock ? ' disabled' : ''}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 9H7"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>
    </button>`;
}

document.addEventListener('click', event => {
    const quickAddButton = event.target.closest('[data-quick-add]');
    if (!quickAddButton) return;
    event.preventDefault();
    event.stopPropagation();
    if (quickAddButton.disabled) return;
    addCatalogProductToCart(quickAddButton.dataset.productName, quickAddButton.dataset.productCategory, quickAddButton);
}, true);

function formatProductPrice(price) {
    return `₱${Number(price).toLocaleString('en-PH')}`;
}

function renderDrinkOptions(product, category) {
    const container = document.getElementById('product-drink-options');
    const sizeOptions = document.getElementById('product-size-options');
    const temperatureGroup = document.getElementById('product-temperature-group');
    const temperatureOptions = document.getElementById('product-temperature-options');
    const isDrink = DRINK_CATEGORIES.includes(category);
    if (!container || !sizeOptions || !temperatureGroup || !temperatureOptions) return;

    container.hidden = !isDrink;
    if (!isDrink) {
        sizeOptions.innerHTML = '';
        temperatureOptions.innerHTML = '';
        sizeOptions.hidden = false;
        temperatureGroup.hidden = true;
        return;
    }

    const prices = getDrinkSizePrices(product, category);
    const supportsTemperature = HOT_DRINK_CATEGORIES.includes(category) && prices.Hot !== null;
    temperatureGroup.hidden = !supportsTemperature;
    temperatureOptions.innerHTML = supportsTemperature ? ['Hot', 'Iced'].map(temperature =>
        `<button type="button" class="chip${selectedDrinkTemperature === temperature ? ' active' : ''}" data-drink-temperature="${temperature}" aria-pressed="${selectedDrinkTemperature === temperature}">${temperature}</button>`
    ).join('') : '';

    const sizes = ['Medium', 'Large'].filter(size => prices[size] !== null);
    if (!sizes.includes(selectedDrinkSize)) selectedDrinkSize = sizes[0] || 'Medium';
    sizeOptions.hidden = false;
    const sizeLabels = ['Refreshers', 'Frappe'].includes(category)
        ? { Medium: 'Media', Large: 'Grande' }
        : { Medium: 'Medium', Large: 'Large' };
    sizeOptions.innerHTML = sizes.map(size =>
        `<button type="button" class="chip${selectedDrinkSize === size ? ' active' : ''}" data-drink-size="${size}" aria-pressed="${selectedDrinkSize === size}">${sizeLabels[size]} · ${formatProductPrice(prices[size])}</button>`
    ).join('');

    selectedProduct.price = supportsTemperature && selectedDrinkTemperature === 'Hot' && prices.Hot !== null
        ? prices.Hot
        : (prices[selectedDrinkSize] ?? prices.Medium);
    selectedProduct.drinkCategory = category;
    const priceEl = document.getElementById('product-price');
    if (priceEl) priceEl.textContent = formatProductPrice(selectedProduct.price);
}

function selectProduct(productOrCategory, priceOrIndex, category) {
  let product;
  let productCategory = category;

  if (typeof priceOrIndex === 'number' && category === undefined) {
    productCategory = productOrCategory;
    product = (PRODUCTS[productCategory] || [])[priceOrIndex];
  } else {
    const preferredCategory = (typeof category === 'string' && PRODUCTS[category])
      ? category
      : (typeof priceOrIndex === 'string' && PRODUCTS[priceOrIndex] ? priceOrIndex : null);
    product = preferredCategory
      ? (PRODUCTS[preferredCategory] || []).find(item => item.n === productOrCategory)
      : null;
    if (product) {
      productCategory = preferredCategory;
    } else {
      product = Object.values(PRODUCTS).flat().find(item => item.n === productOrCategory);
      productCategory = Object.keys(PRODUCTS).find(key =>
        PRODUCTS[key].some(item => item.n === productOrCategory)
      ) || category;
    }
  }

  if (!product || getCustomerProductStock(product).outOfStock) return;

  window.selectedProduct = product;
  selectedProduct = {
    name: product.n,
    price: product.p,
    category: productCategory
  };
    selectedDrinkSize = 'Medium';
    selectedDrinkTemperature = 'Iced';
    updateProductDetailsDisplay();
    persistSelectedCustomerProduct();
    go('product-details');
}

function updateProductDetailsDisplay() {
    if(!selectedProduct) return;
    
    const nameEl = document.getElementById('product-name');
    const categoryEl = document.getElementById('product-category');
    const priceEl = document.getElementById('product-price');
    const thumbEl = document.getElementById('product-thumb');
    const descriptionEl = document.getElementById('product-description');
    const stockEl = document.getElementById('product-stock-status');
    const addButton = document.getElementById('add-to-selection-btn');
    
    // Find the actual product data from PRODUCTS
    let actualProduct = null;
    for(let category in PRODUCTS) {
        const found = PRODUCTS[category].find(p => p.n === selectedProduct.name);
        if(found) {
            actualProduct = found;
            break;
        }
    }

    if(nameEl) nameEl.textContent = selectedProduct.name;
    if(categoryEl) categoryEl.textContent = selectedProduct.category;
    if(priceEl) priceEl.textContent = selectedProduct.price;
    if (stockEl && actualProduct) {
        const stock = getCustomerProductStock(actualProduct);
        stockEl.textContent = stock.label;
        stockEl.className = `badge ${stock.badgeClass} customer-product-stock-status`;
        stockEl.hidden = false;
        if (addButton) {
            addButton.disabled = stock.outOfStock;
            addButton.textContent = stock.outOfStock ? 'Out of Stock' : 'Add to Cart';
        }
    }
    if(actualProduct) renderDrinkOptions(actualProduct, selectedProduct.category);
    const ratingEl = document.getElementById('product-rating');
    if (ratingEl) ratingEl.innerHTML = renderRating(selectedProduct.name);
    updateProductFavoriteButton();
    if(thumbEl) {
        if(actualProduct) {
            const imageSrc = getProductImage(actualProduct, selectedProduct.category);
            if(imageSrc) {
                thumbEl.style.background = 'transparent';
                thumbEl.innerHTML = `<img src="${imageSrc}" alt="${escapeCatalogText(actualProduct.n)}" class="thumb-image" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:contain;display:block;" />`;
            } else {
                thumbEl.textContent = actualProduct.e;
            }
        }
    }
    if(descriptionEl && actualProduct) descriptionEl.textContent = actualProduct.d || 'Product description';
}

function getProductCustomizations() {
    if (selectedProduct && selectedProduct.drinkCategory) {
        return {
            drinkCategory: selectedProduct.drinkCategory,
            ...(HOT_DRINK_CATEGORIES.includes(selectedProduct.drinkCategory) && selectedDrinkTemperature === 'Hot'
                ? { drinkSize: selectedDrinkSize, drinkTemperature: 'Hot' }
                : { drinkSize: selectedDrinkSize, ...(HOT_DRINK_CATEGORIES.includes(selectedProduct.drinkCategory) ? { drinkTemperature: 'Iced' } : {}) })
        };
    }
    return {};
}

function getSelectedProductPrice() {
    return selectedProduct ? selectedProduct.price : 0;
}

document.getElementById('product-drink-options')?.addEventListener('click', event => {
    const sizeOption = event.target.closest('[data-drink-size]');
    const temperatureOption = event.target.closest('[data-drink-temperature]');
    if (!sizeOption && !temperatureOption) return;

    if (sizeOption) selectedDrinkSize = sizeOption.dataset.drinkSize;
    if (temperatureOption) selectedDrinkTemperature = temperatureOption.dataset.drinkTemperature;
    const product = (PRODUCTS[selectedProduct.category] || []).find(item => item.n === selectedProduct.name);
    if (product) {
        renderDrinkOptions(product, selectedProduct.category);
        persistSelectedCustomerProduct();
    }
});

document.getElementById('product-wrap-options')?.addEventListener('click', event => {
    const option = event.target.closest('[data-wrap-style]');
    if (!option) return;
    document.querySelectorAll('[data-wrap-style]').forEach(button => {
        const selected = button === option;
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
    });
});

let activeCatalogSearch = '';
let activeCatalogCategory = null;
let activeCatalogSortMode = 'Popular';

function scrollCatalogToFirstProduct() {
    const grid = document.getElementById('catalog-grid');
    const firstItem = grid?.firstElementChild;
    if (!firstItem) return;

    const mobileNav = document.querySelector('#catalog .mobile-nav');
    const chips = document.getElementById('catalog-chips');
    const stickyBottom = chips
        ? chips.getBoundingClientRect().bottom
        : mobileNav?.getBoundingClientRect().bottom || 0;
    const top = Math.max(
        0,
        window.scrollY + firstItem.getBoundingClientRect().top - stickyBottom - 8
    );
    catalogScrollTop = top;
    window.FloreaCustomerSession.update({ catalogScrollTop });
    window.scrollTo({ top, behavior: 'smooth' });
}

function renderCatalogProducts(category = null, searchQuery = activeCatalogSearch) {
    const grid = document.getElementById('catalog-grid');
    const chips = document.getElementById('catalog-chips');
    if(!grid || !chips) return;
    
    const categories = CUSTOMER_CATALOG_ORDER;
    const selectedCategory = category === favoritesCatalogCategory
        ? favoritesCatalogCategory
        : (categories.includes(category) ? category : null);
    activeCatalogCategory = selectedCategory;
    activeCatalogSearch = searchQuery.trim();
    if (selectedCategory === favoritesCatalogCategory) loadCustomerFavorites();
    
    // Render category chips
    chips.innerHTML = `<button type="button" class="chip${selectedCategory ? '' : ' active'}" data-category="">All</button>` +
        `<button type="button" class="chip${selectedCategory === favoritesCatalogCategory ? ' active' : ''}" data-category="${favoritesCatalogCategory}" data-favorites-link>♡ Favorites</button>` +
        categories.map(cat =>
            `<button type="button" class="chip${selectedCategory === cat ? ' active' : ''}" data-category="${escapeCatalogText(cat)}">${escapeCatalogText(cat)}</button>`
        ).join('');
    updateFavoriteNavigationLabels();
    const catalogTitle = document.getElementById('catalog-title');
    if (catalogTitle) catalogTitle.textContent = selectedCategory === favoritesCatalogCategory ? 'My Favorites' : 'Product Catalog';
    document.querySelectorAll('.customer-menu-search input').forEach(input => { input.value = activeCatalogSearch; });
    
    const query = activeCatalogSearch.toLocaleLowerCase();
    const searchTerms = query.split(/\s+/).filter(Boolean);
    const catalogProducts = categories.flatMap(cat =>
        (PRODUCTS[cat] || []).map(product => ({ product, category: cat }))
    );
    let productsToShow = catalogProducts
        .filter(({ product, category: productCategory }) => {
            if (selectedCategory === favoritesCatalogCategory) {
                return customerFavorites.has(getFavoriteProductId(productCategory, product.n));
            }
            return !selectedCategory || productCategory === selectedCategory;
        })
        .filter(({ product, category: productCategory }) => {
            const searchableText = `${product.n} ${product.d || ''} ${productCategory}`.toLocaleLowerCase();
            return searchTerms.every(term => searchableText.includes(term));
        });
    const priceOf = product => Number((String(product.p).match(/\d+(?:\.\d+)?/) || ['0'])[0]);
    if (activeCatalogSortMode === 'Price: Low to High') {
        productsToShow.sort((a, b) => priceOf(a.product) - priceOf(b.product));
    } else if (activeCatalogSortMode === 'Price: High to Low') {
        productsToShow.sort((a, b) => priceOf(b.product) - priceOf(a.product));
    } else if (activeCatalogSortMode === 'Name: A to Z') {
        productsToShow.sort((a, b) => a.product.n.localeCompare(b.product.n));
    }

    const sortSelect = document.getElementById('catalog-sort');
    if (sortSelect) {
        sortSelect.value = activeCatalogSortMode;
        if (!sortSelect.dataset.changeBound) {
            sortSelect.addEventListener('change', () => setCatalogSortMode(sortSelect.value));
            sortSelect.dataset.changeBound = 'true';
        }
    }
    
    // Update count
    const countEl = document.getElementById('catalog-count');
    if(countEl) {
        countEl.textContent = query
            ? `${productsToShow.length} results for "${activeCatalogSearch}"`
            : selectedCategory === favoritesCatalogCategory
                ? `${productsToShow.length} saved favorite${productsToShow.length === 1 ? '' : 's'}`
                : `${productsToShow.length} Items`;
    }
    
    // Render products
    grid.innerHTML = productsToShow.length ? productsToShow.map(({ product, category: productCategory }) => {
        return `
            <div class="card customer-catalog-card" data-product-name="${escapeCatalogText(product.n)}" data-product-category="${escapeCatalogText(productCategory)}">
                ${renderProductThumb(product, '100%', productCategory, 'eager')}
                <p class="customer-catalog-card__name">${escapeCatalogText(product.n)}</p>
                <p class="customer-catalog-card__description">${escapeCatalogText(product.d || '')}</p>
                <div class="customer-catalog-card__footer">
                    <span class="customer-catalog-card__price">${escapeCatalogText(getCatalogPriceRange(product, productCategory))}</span>
                    ${renderCustomerStockBadge(product)}
                    ${renderCatalogQuickAddButton(product, productCategory)}
                </div>
                ${renderRating(product.n, true)}
            </div>
        `;
    }).join('') : `<div class="customer-menu-search-empty" role="status">
        <strong>${query
            ? `Walang nahanap para sa “${escapeCatalogText(activeCatalogSearch)}”`
            : selectedCategory === favoritesCatalogCategory ? 'No favorites yet' : 'Walang menu items sa category na ito'}</strong>
        <span>${query
            ? 'Subukan ang ibang pangalan o kategorya.'
            : selectedCategory === favoritesCatalogCategory ? 'Tap the heart on a product to save it here for your next order.' : 'Pumili ng ibang category para makita ang menu.'}</span>
    </div>`;
    if (!grid.dataset.productClickBound) {
        grid.addEventListener('click', event => {
            if (event.target.closest('[data-rating-value]')) return;
            const card = event.target.closest('[data-product-name]');
            if (card && grid.contains(card)) selectProduct(card.dataset.productName, card.dataset.productCategory === 'All' ? selectedCategory : card.dataset.productCategory);
        });
        grid.dataset.productClickBound = 'true';
    }
    window.FloreaCustomerSession.update({
        catalogCategory: activeCatalogCategory,
        catalogSearch: activeCatalogSearch,
        catalogSortMode: activeCatalogSortMode
    });
}

function openCatalog(category = null) {
    activeCatalogCategory = category === favoritesCatalogCategory || CUSTOMER_CATALOG_ORDER.includes(category)
        ? category
        : null;
    activeCatalogSearch = '';
    go('catalog');
}

function searchCustomerMenu(form) {
    const searchInput = form instanceof HTMLElement
        ? form.querySelector('input[type="search"]')
        : document.getElementById('customer-menu-search');
    const query = searchInput ? searchInput.value.trim() : '';
    activeCatalogCategory = null;
    activeCatalogSearch = query;
    if (document.getElementById('catalog')?.classList.contains('active')) {
        renderCatalogProducts(null, query);
        return;
    }
    go('catalog');
}

function setCatalogSortMode(mode) {
    const modes = ['Popular', 'Price: Low to High', 'Price: High to Low', 'Name: A to Z'];
    if (!modes.includes(mode)) return;
    activeCatalogSortMode = mode;
    renderCatalogProducts(activeCatalogCategory, activeCatalogSearch);
}

function renderBestSellerCards() {
    const grid = document.getElementById('customer-best-seller-grid');
    if (!grid) return;

    const catalogProducts = CUSTOMER_CATALOG_ORDER
        .flatMap(category => (PRODUCTS[category] || []).map((product, index) => ({ category, product, index })));
    const ratedProducts = catalogProducts
        .filter(({ product }) => (productRatings.get(product.n)?.count || 0) > 0)
        .sort((a, b) => {
            const ratingDifference = productRatings.get(b.product.n).average - productRatings.get(a.product.n).average;
            if (ratingDifference !== 0) return ratingDifference;
            const countDifference = productRatings.get(b.product.n).count - productRatings.get(a.product.n).count;
            return countDifference || CUSTOMER_CATALOG_ORDER.indexOf(a.category) - CUSTOMER_CATALOG_ORDER.indexOf(b.category) || a.index - b.index;
        });
    const defaultProducts = [
        ...catalogProducts.filter(({ category, product }) => category === 'Coffee' && product.n === 'Dalgona Coffee'),
        ...CUSTOMER_CATALOG_ORDER
        .filter(category => category !== 'Coffee')
        .flatMap(category => catalogProducts.filter(item =>
            item.category === category && item.product.n !== 'Strawberry Coffee'
        ).slice(0, 1))
    ];
    const selectedNames = new Set(ratedProducts.map(({ product }) => product.n));
    const bestSellers = [
        ...ratedProducts,
        ...defaultProducts.filter(({ product }) => !selectedNames.has(product.n)),
        ...catalogProducts.filter(({ product }) =>
            !selectedNames.has(product.n) && !defaultProducts.some(item => item.product.n === product.n)
        )
    ].slice(0, 9);

    grid.innerHTML = bestSellers.map(({ category, product, index }) =>
        `<div class="card customer-catalog-card" data-product-index="${index}" data-product-category="${escapeCatalogText(category)}">
            ${renderProductThumb(product, '100%', category)}
            <p class="customer-catalog-card__name">${escapeCatalogText(product.n)}</p>
            <p class="customer-catalog-card__description">${escapeCatalogText(product.d || '')}</p>
            <div class="customer-catalog-card__rating" data-featured-rating="${escapeCatalogText(product.n)}"></div>
            <div class="customer-catalog-card__footer">
                <span class="customer-catalog-card__price">${escapeCatalogText(getCatalogPriceRange(product, category))}</span>
                ${renderCustomerStockBadge(product)}
                ${renderCatalogQuickAddButton(product, category)}
            </div>
        </div>`
    ).join('');

    if (!grid.dataset.bestSellerClickBound) {
        grid.addEventListener('click', event => {
            if (event.target.closest('button')) return;
            const card = event.target.closest('.customer-catalog-card[data-product-index][data-product-category]');
            if (!card || !grid.contains(card)) return;
            selectProduct(card.dataset.productCategory, Number(card.dataset.productIndex));
        });
        grid.dataset.bestSellerClickBound = 'true';
    }
}

window.FloreaProducts = PRODUCTS;
window.FloreaCategories = CATALOG_ORDER;
window.setCatalogSortMode = setCatalogSortMode;
window.refreshFloreaCatalog = () => {
    CUSTOMER_CATALOG_ORDER = CATALOG_ORDER.filter(category => !HIDDEN_CATALOG_CATEGORIES.has(category));
    if (!CUSTOMER_CATALOG_ORDER.includes(currentCategory)) {
        currentCategory = CUSTOMER_CATALOG_ORDER[0] || '';
    }
    renderCatalogChips();
    renderFeaturedToday();
    renderCatalogProducts(activeCatalogCategory, activeCatalogSearch);
    renderBestSellerCards();
    renderFeaturedRatings();
    refreshCustomerStockIndicators();
    if (selectedProduct) updateProductDetailsDisplay();
};
readRatingSnapshot();
renderBestSellerCards();
renderFeaturedRatings();
loadProductRatings();
window.addEventListener('pageshow', () => loadProductRatings(false));
window.addEventListener('storage', event => {
    if (event.key === ratingSnapshotStorageKey) loadProductRatings(false);
});
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') loadProductRatings(false);
});
window.setInterval(() => {
    if (document.visibilityState === 'visible') loadProductRatings(false);
}, 5000);

(() => {
    if (!document.body || !('MutationObserver' in window)) return;

    const adminNumberRegions = [
        '.admin-content .kpi',
        '.admin-content .card',
        '.admin-content .card-soft',
        '.admin-content table tbody',
        '.admin-topbar',
        '.admin-notification-count'
    ].join(', ');
    const previousTextByParent = new WeakMap();
    const htmlNamespace = 'http://www.w3.org/1999/xhtml';
    const numericDisplayPattern = /^[\s#₱$€£¥\d,.:%+()\/-]+$/;
    const numberPattern = /[+-]?\d[\d,]*(?:\.\d+)?/g;
    let activeAdminScreen = null;
    let pendingScreen = null;
    let scanFrame = 0;

    function parseNumber(token) {
        const value = Number(token.replace(/,/g, ''));
        return Number.isFinite(value) ? value : null;
    }

    function appendRollingToken(visual, token, previousToken) {
        const previousDigits = previousToken.match(/\d/g) || [];
        const currentDigits = token.match(/\d/g) || [];
        const previousNumber = parseNumber(previousToken);
        const currentNumber = parseNumber(token);
        const rollsForward = previousNumber === null ||
            currentNumber === null ||
            currentNumber >= previousNumber;
        let hasMotion = false;
        let maxDelay = 0;
        let digitIndex = 0;

        Array.from(token).forEach(character => {
            if (!/\d/.test(character)) {
                visual.appendChild(document.createTextNode(character));
                return;
            }

            const digit = Number(character);
            const placeFromRight = currentDigits.length - digitIndex - 1;
            const previousDigit = Number(
                previousDigits[previousDigits.length - placeFromRight - 1] || 0
            );
            const sequence = [previousDigit];
            let rollingDigit = previousDigit;

            while (rollingDigit !== digit && sequence.length < 10) {
                rollingDigit = (rollingDigit + (rollsForward ? 1 : 9)) % 10;
                sequence.push(rollingDigit);
            }

            const digitWindow = document.createElement('span');
            digitWindow.className = 'admin-number-roll__digit';
            const reel = document.createElement('span');
            reel.className = 'admin-number-roll__reel';
            sequence.forEach(value => {
                const item = document.createElement('span');
                item.textContent = String(value);
                reel.appendChild(item);
            });

            const finalOffset = sequence.length > 1
                ? `translateY(-${(sequence.length - 1) / sequence.length * 100}%)`
                : 'translateY(0)';
            if (sequence.length > 1) {
                hasMotion = true;
                const delay = placeFromRight * 100;
                maxDelay = Math.max(maxDelay, delay);
                reel.style.transform = 'translateY(0)';
                reel.style.transitionDelay = `${delay}ms`;
                requestAnimationFrame(() => {
                    if (reel.isConnected) reel.style.transform = finalOffset;
                });
            } else {
                reel.style.transform = finalOffset;
            }

            digitWindow.appendChild(reel);
            visual.appendChild(digitWindow);
            digitIndex += 1;
        });
        return { hasMotion, maxDelay };
    }

    function animateTextNode(textNode) {
        const parent = textNode.parentElement;
        const text = textNode.nodeValue || '';
        if (!parent || !text || text.length > 80) return;

        const previousText = previousTextByParent.get(parent) || '';
        if (previousText === text) return;
        previousTextByParent.set(parent, text);

        if (!numericDisplayPattern.test(text.trim())) return;
        const currentTokens = Array.from(text.matchAll(numberPattern));
        if (!currentTokens.length ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const previousTokens = previousText.match(numberPattern) || [];
        const wrapper = document.createElement('span');
        wrapper.className = 'admin-number-roll';
        const visual = document.createElement('span');
        visual.className = 'admin-number-roll__visual';
        visual.setAttribute('aria-hidden', 'true');
        let cursor = 0;
        let maxDelay = 0;
        let hasMotion = false;

        currentTokens.forEach((match, tokenIndex) => {
            const token = match[0];
            const tokenStart = match.index;
            visual.appendChild(document.createTextNode(text.slice(cursor, tokenStart)));
            const animation = appendRollingToken(visual, token, previousTokens[tokenIndex] || '');
            maxDelay = Math.max(maxDelay, animation.maxDelay);
            hasMotion = hasMotion || animation.hasMotion;
            cursor = tokenStart + token.length;
        });
        if (!hasMotion) return;
        visual.appendChild(document.createTextNode(text.slice(cursor)));

        const spoken = document.createElement('span');
        spoken.className = 'admin-number-roll__spoken';
        spoken.textContent = text;
        wrapper.append(visual, spoken);
        parent.replaceChild(wrapper, textNode);
        window.setTimeout(() => {
            if (wrapper.isConnected) {
                wrapper.replaceWith(document.createTextNode(text));
            }
        }, maxDelay + 760);
    }

    function scanAdminScreen(screen) {
        if (!screen ||
            !screen.isConnected ||
            !screen.matches('.screen.active') ||
            !document.body.classList.contains('admin-view')) return;

        const walker = document.createTreeWalker(screen, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
            const parent = textNode.parentElement;
            if (!parent ||
                parent.namespaceURI !== htmlNamespace ||
                !/\d/.test(textNode.nodeValue || '') ||
                parent.closest('.admin-number-roll, input, select, textarea, button, script, style, [aria-hidden="true"]') ||
                !parent.closest(adminNumberRegions)) continue;
            animateTextNode(textNode);
        }
    }

    function scheduleScan(screen) {
        if (!screen) return;
        pendingScreen = screen;
        if (scanFrame) return;

        scanFrame = requestAnimationFrame(() => {
            scanFrame = 0;
            const screenToScan = pendingScreen;
            pendingScreen = null;
            scanAdminScreen(screenToScan);
        });
    }

    const contentObserver = new MutationObserver(() => scheduleScan(activeAdminScreen));
    const screenObserver = new MutationObserver(records => {
        const screenChanged = records.some(record =>
            record.target === document.body || record.target.matches?.('.screen')
        );
        if (!screenChanged) return;

        const nextAdminScreen = document.body.classList.contains('admin-view')
            ? document.querySelector('.screen.active')
            : null;
        if (nextAdminScreen !== activeAdminScreen) {
            contentObserver.disconnect();
            activeAdminScreen = nextAdminScreen;
            if (activeAdminScreen) {
                contentObserver.observe(activeAdminScreen, {
                    childList: true,
                    characterData: true,
                    subtree: true
                });
            }
        }
        scheduleScan(activeAdminScreen);
    });

    screenObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['class'],
        subtree: true
    });

    if (document.body.classList.contains('admin-view')) {
        activeAdminScreen = document.querySelector('.screen.active');
        if (activeAdminScreen) {
            contentObserver.observe(activeAdminScreen, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }
        scheduleScan(activeAdminScreen);
    }
})();

(() => {
    const pullThreshold = 100;
    const pullResistance = 0.35;
    const content = document.querySelector('.stage-wrap');
    if (!content) return;

    const indicator = document.createElement('div');
    indicator.className = 'pull-refresh-indicator';
    indicator.setAttribute('role', 'status');
    indicator.setAttribute('aria-live', 'off');
    indicator.setAttribute('aria-atomic', 'true');
    indicator.innerHTML = '<span class="pull-refresh-indicator__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0 2 5"></path><path d="M20 4v7h-7"></path></svg></span><span class="pull-refresh-indicator__label">Pull to refresh</span>';
    document.body.appendChild(indicator);

    const root = document.documentElement;
    const label = indicator.querySelector('.pull-refresh-indicator__label');
    let touchGesture = null;
    let wheelPullDistance = 0;
    let wheelResetTimer = null;
    let settleTimer = null;
    let refreshTimer = null;
    let isPulling = false;
    let isRefreshing = false;

    function isIgnoredTarget(target) {
        return !(target instanceof Element) ||
            target.closest('button, a, input, select, textarea, [role="button"], [contenteditable="true"], dialog[open], .pull-refresh-indicator') !== null ||
            document.querySelector('dialog[open]') !== null;
    }

    function isAtTopOfScrollSurface(target) {
        if (isIgnoredTarget(target)) return false;

        for (let element = target; element && element !== document.body && element !== root; element = element.parentElement) {
            const overflowY = window.getComputedStyle(element).overflowY;
            const canScrollVertically = /(auto|scroll|overlay)/.test(overflowY) &&
                element.scrollHeight > element.clientHeight + 1;
            if (canScrollVertically && element.scrollTop > 1) return false;
        }

        const pageScrollTop = Math.max(window.scrollY, root.scrollTop, document.body.scrollTop);
        const contentTop = content.getBoundingClientRect().top + window.scrollY;
        return pageScrollTop <= contentTop + 1;
    }

    function applyPull(distance) {
        window.clearTimeout(settleTimer);
        root.classList.remove('is-pull-refresh-settling');
        isPulling = true;
        root.classList.add('is-pull-refresh-pulling');

        const progress = Math.min(Math.max(distance, 0), pullThreshold);
        root.style.setProperty('--pull-refresh-offset', `${progress * pullResistance}px`);
        root.style.setProperty('--pull-refresh-rotation', `${progress / pullThreshold * 180}deg`);
        indicator.dataset.state = distance >= pullThreshold ? 'armed' : 'pulling';
        indicator.setAttribute('aria-live', 'polite');
        label.textContent = distance >= pullThreshold ? 'Release to refresh' : 'Pull to refresh';
    }

    function resetPull() {
        if (!isPulling) return;
        isPulling = false;
        root.classList.remove('is-pull-refresh-pulling', 'is-pull-refresh-refreshing');
        root.classList.add('is-pull-refresh-settling');
        root.style.setProperty('--pull-refresh-offset', '0px');
        root.style.setProperty('--pull-refresh-rotation', '0deg');
        indicator.dataset.state = '';
        indicator.setAttribute('aria-live', 'off');
        label.textContent = 'Pull to refresh';
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
            if (!isPulling && !isRefreshing) root.classList.remove('is-pull-refresh-settling');
            settleTimer = null;
        }, 240);
    }

    function refreshPage() {
        if (!isPulling) return;
        isPulling = false;
        isRefreshing = true;
        root.classList.remove('is-pull-refresh-pulling', 'is-pull-refresh-settling');
        root.classList.add('is-pull-refresh-refreshing');
        root.style.setProperty('--pull-refresh-offset', `${pullThreshold * pullResistance}px`);
        root.style.setProperty('--pull-refresh-rotation', '360deg');
        indicator.dataset.state = 'refreshing';
        indicator.setAttribute('aria-live', 'polite');
        label.textContent = 'Refreshing Floréa…';
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => window.location.reload(), 280);
    }

    function releasePull(distance) {
        if (!isPulling) return;
        if (distance >= pullThreshold) refreshPage();
        else resetPull();
    }

    function removeTouchListeners() {
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('touchend', onTouchEnd);
        window.removeEventListener('touchcancel', onTouchCancel);
    }

    function finishTouch(cancelled = false) {
        if (!touchGesture) return;
        const finishedGesture = touchGesture;
        touchGesture = null;
        removeTouchListeners();
        if (cancelled) resetPull();
        else if (finishedGesture.started) releasePull(finishedGesture.distance);
    }

    function onTouchMove(event) {
        if (!touchGesture) return;
        if (event.touches.length !== 1) {
            finishTouch(true);
            return;
        }

        const touch = Array.from(event.touches).find(item => item.identifier === touchGesture.identifier);
        if (!touch) return;

        const distanceX = touch.clientX - touchGesture.startX;
        const distanceY = touch.clientY - touchGesture.startY;
        if (!touchGesture.started && Math.abs(distanceX) > Math.abs(distanceY) && Math.abs(distanceX) > 6) {
            finishTouch(true);
            return;
        }
        if (distanceY <= 0) {
            if (touchGesture.started) resetPull();
            touchGesture.started = false;
            touchGesture.distance = 0;
            return;
        }
        if (distanceY < 4 && !touchGesture.started) return;

        touchGesture.started = true;
        touchGesture.distance = distanceY;
        if (event.cancelable) event.preventDefault();
        applyPull(distanceY);
    }

    function onTouchEnd(event) {
        if (!touchGesture ||
            !Array.from(event.changedTouches).some(touch => touch.identifier === touchGesture.identifier)) return;
        finishTouch();
    }

    function onTouchCancel() {
        finishTouch(true);
    }

    function onTouchStart(event) {
        if (isRefreshing) return;
        if (touchGesture) {
            finishTouch(true);
            return;
        }
        if (event.touches.length !== 1 || !isAtTopOfScrollSurface(event.target)) return;

        const touch = event.changedTouches[0] || event.touches[0];
        touchGesture = {
            identifier: touch.identifier,
            startX: touch.clientX,
            startY: touch.clientY,
            distance: 0,
            started: false
        };
        window.addEventListener('touchmove', onTouchMove, { passive: false });
        window.addEventListener('touchend', onTouchEnd, { passive: true });
        window.addEventListener('touchcancel', onTouchCancel, { passive: true });
    }

    function finishWheelPull() {
        const distance = wheelPullDistance;
        wheelPullDistance = 0;
        window.clearTimeout(wheelResetTimer);
        wheelResetTimer = null;
        releasePull(distance);
    }

    function onWheel(event) {
        if (isRefreshing || touchGesture) return;
        if (event.deltaY >= 0 || !isAtTopOfScrollSurface(event.target)) {
            if (wheelPullDistance > 0) finishWheelPull();
            return;
        }

        const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
            ? 16
            : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
        wheelPullDistance += Math.abs(event.deltaY) * unit;
        applyPull(wheelPullDistance);
        window.clearTimeout(wheelResetTimer);
        wheelResetTimer = window.setTimeout(finishWheelPull, 140);
    }

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
})();