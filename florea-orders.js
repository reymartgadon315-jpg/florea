window.FloreaOrderSync = {
    createRequestId() {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
            return crypto.randomUUID();
        }

        if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
            const bytes = crypto.getRandomValues(new Uint8Array(16));
            bytes[6] = (bytes[6] & 0x0f) | 0x40;
            bytes[8] = (bytes[8] & 0x3f) | 0x80;
            const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
            return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
        }

        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
            const random = Math.floor(Math.random() * 16);
            const value = character === 'x' ? random : (random & 0x3) | 0x8;
            return value.toString(16);
        });
    },

    productImages: {
        'Americano': 'assets/products/coffee-americano.png',
        'Spanish Latte': 'assets/products/coffee-spanish-latte.png',
        'Caramel Macchiato': 'assets/products/coffee-caramel-macchiato.png',
        'Vietnamese Coffee': 'assets/products/coffee-vietnamese-coffee.png',
        'Vanilla Cinnamon Latte': 'assets/products/coffee-vanilla-cinnamon-latte.png',
        'Mocha Latte': 'assets/products/coffee-mocha-latte.png',
        'Dalgona Coffee': 'assets/products/coffee-dalgona-coffee.png',
        'Mojito Mint Cream Coffee': 'assets/products/coffee-mojito-mint-cream-coffee.png',
        'White Choco Latte': 'assets/products/coffee-white-choco-latte.png',
        'French Vanilla Latte': 'assets/products/coffee-french-vanilla-latte.png',
        'Strawberry Coffee': 'assets/products/milk-strawberry-latte.png',
        'Taro Coffee': 'assets/products/coffee-taro-coffee.png',
        'Orange Espresso': 'assets/products/coffee-orange-espresso.png',
        'Lemonade Coffee': 'assets/products/coffee-mojito-mint-cream-coffee.png',
        'Dirty Matcha': 'assets/products/milk-dirty-matcha.png',
        'Nutella Latte': 'assets/products/milk-chocolate-latte.png',
        'Salted Caramel Latte': 'assets/products/coffee-salted-caramel-latte.png',
        'Biscoff Latte': 'assets/products/coffee-cinnamon-roll-latte.png',
        'Strawberry Nutella Latte': 'assets/products/milk-strawberry-choco-latte.png',
        'Matcha Latte': 'assets/products/matcha-latte.png',
        'Mango Matcha': 'assets/products/matcha-mango.png',
        'Choco Matcha': 'assets/products/matcha-choco.png',
        'Caramel Matcha': 'assets/products/matcha-caramel.png',
        'Blueberry Matcha': 'assets/products/matcha-blueberry.png',
        'Strawberry Matcha': 'assets/products/matcha-strawberry.png',
        'Mint Matcha': 'assets/products/matcha-mint.png',
        'White Choco Matcha': 'assets/products/matcha-white-choco.png',
        'Soda Refresher — Lemon': 'assets/products/refresher-lemon.png',
        'Soda Refresher — Strawberry': 'assets/products/refresher-strawberry.png',
        'Soda Refresher — Green Apple': 'assets/products/refresher-green-apple.png',
        'Soda Refresher — Lychee': 'assets/products/refresher-lychee.png',
        'Soda Refresher — Mixed Berries': 'assets/products/refresher-mixed-berries.png',
        'Soda Refresher — Blueberry': 'assets/products/refresher-blueberry.png',
        'Soda Refresher — Mango': 'assets/products/refresher-mango.png',
        'Soda Refresher — Cola Soda': 'assets/products/refresher-cola-soda.png',
        'Soda Refresher — Passion Fruit': 'assets/products/refresher-passion-fruit.png',
        'Coke Float': 'assets/products/refresher-cola-soda.png',
        'Lemon Iced Tea': 'assets/products/refresher-lemon-iced-tea.png',
        'Chocolate Latte': 'assets/products/milk-chocolate-latte.png',
        'Strawberry Latte': 'assets/products/milk-strawberry-latte.png',
        'Green Apple Latte': 'assets/products/refresher-green-apple.png',
        'Lychee Latte': 'assets/products/refresher-lychee.png',
        'Blueberry Latte': 'assets/products/milk-blueberry-latte.png',
        'Mixed Berries Latte': 'assets/products/refresher-mixed-berries.png',
        'Mango Latte': 'assets/products/refresher-mango.png',
        'Milk Based Latte — Chocolate': 'assets/products/milk-chocolate-latte.png',
        'Milk Based Latte — Strawberry': 'assets/products/milk-strawberry-latte.png',
        'Milk Based Latte — Strawberry Coffee': 'assets/products/milk-strawberry-latte.png',
        'Milk Based Latte — Dirty Matcha': 'assets/products/milk-dirty-matcha.png',
        'Milk Based Latte — Green Apple': 'assets/products/refresher-green-apple.png',
        'Milk Based Latte — Lychee': 'assets/products/refresher-lychee.png',
        'Milk Based Latte — Blueberry': 'assets/products/milk-blueberry-latte.png',
        'Milk Based Latte — Mixed Berries': 'assets/products/refresher-mixed-berries.png',
        'Milk Based Latte — Mango': 'assets/products/refresher-mango.png',
        'Milk Based Latte — White Chocolate': 'assets/products/milk-white-choco-latte.png',
        'Milk Based Latte — Strawberry Choco': 'assets/products/milk-strawberry-choco-latte.png',
        'Milk Based Latte — Mocha': 'assets/products/milk-mocha-latte.png',
        'Milk Based Latte — Strawberry Cream': 'assets/products/milk-strawberry-cream-latte.png',
        'Matcha Frappe': 'assets/products/frappe-matcha-cutout.png',
        'Salted Caramel Frappe': 'assets/products/frappe-salted-caramel-cutout.png',
        'Cheesecake Frappe': 'assets/products/frappe-cheesecake-cutout.png',
        'Red Velvet Frappe': 'assets/products/frappe-red-velvet-cutout.png',
        'Biscoff Frappe': 'assets/products/frappe-biscoff-cutout.png',
        'Matcha': 'assets/products/frappe-matcha-cutout.png',
        'Salted Caramel': 'assets/products/frappe-salted-caramel-cutout.png',
        'Cheesecake': 'assets/products/frappe-cheesecake-cutout.png',
        'Red Velvet': 'assets/products/frappe-red-velvet-cutout.png',
        'Biscoff': 'assets/products/frappe-biscoff-cutout.png',
        'Mango Frappe': 'assets/products/frappe-mango-cutout.png',
        'Mango': 'assets/products/frappe-mango-cutout.png',
        'Strawberry': 'assets/products/frappe-strawberry-cutout.png',
        'Blueberry': 'assets/products/frappe-blueberry-cutout.png',
        'Nutella Triple Choco': 'assets/products/frappe-nutella-triple-choco-cutout.png',
        'Strawberry Frappe': 'assets/products/frappe-strawberry-cutout.png',
        'Blueberry Frappe': 'assets/products/frappe-blueberry-cutout.png',
        'Mixed Berry Frappe': 'assets/products/frappe-mixed-berry.png',
        'Vanilla Frappe': 'assets/products/frappe-vanilla.png',
        'Caramel Frappe': 'assets/products/frappe-caramel.png',
        'Liempo Kare': 'assets/products/rice-liempo-kare.png',
        'Honey Butter Chicken': 'assets/products/rice-honey-butter-chicken.png',
        'Sizzling Breaded Liempo': 'assets/products/rice-sizzling-breaded-liempo.png',
        'Pancit Guisado': 'assets/products/rice-pancit-guisado.png',
        'Chicken in White Onion Creme': 'assets/products/rice-chicken-in-white-onion-creme.png',
        'Shrimp Fritter and Veggies': 'assets/products/rice-shrimp-fritter-and-veggies.png',
        'Chicken Tonkotsu': 'assets/products/rice-chicken-tonkotsu.png',
        'Sizzling Bulalo Kare': 'assets/products/rice-sizzling-bulalo-kare.png',
        'Sizzling Sweet n Sour Pusit': 'assets/products/rice-sizzling-sweet-n-sour-pusit.png',
        'Breaded Sizzling Pork Chop': 'assets/products/rice-breaded-sizzling-pork-chop.png',
        'Breaded Chicken Wings': 'assets/products/rice-breaded-chicken-wings.png',
        'Shrimp Fritters Rice': 'assets/products/rice-shrimp-fritters-rice.png',
        'Salmon Steak': 'assets/products/rice-salmon-steak.png',
        'Pork Katsudon': 'assets/products/rice-pork-katsudon.png',
        'Chicken Shawarma Rice': 'assets/products/rice-chicken-shawarma-rice.png',
        'Crispy Chicken Kare': 'assets/products/rice-crispy-chicken-kare.png',
        'Crispy Chicken Rice': 'assets/products/rice-crispy-chicken-rice.png',
        'Chicken Ala King': 'assets/products/rice-chicken-ala-king.png',
        'Chicken Shawarma Fries': 'assets/products/finger-chicken-shawarma-fries.png',
        'Chicken Burrito Wrap': 'assets/products/finger-chicken-burrito-wrap.png',
        'Shrimp Fritters': 'assets/products/finger-shrimp-fritters.png',
        'Potato Wedges': 'assets/products/finger-potato-wedges.png',
        'Clubhouse With Fries': 'assets/products/finger-clubhouse-with-fries.png',
        'Double Patty Burger with Fries': 'assets/products/finger-double-patty-burger-with-fries.png',
        'Veggies Salad': 'assets/products/finger-veggies-salad.png',
        'Chicken Onion Rings': 'assets/products/finger-chicken-onion-rings.png',
        'Chicken Dumplings': 'assets/products/finger-chicken-dumplings.png',
        'Chicken Alfredo Pasta': 'assets/products/pasta-chicken-alfredo-pasta.png',
        'Aglio e Olio': 'assets/products/pasta-aglio-e-olio.png',
        'Binagoongan Pasta': 'assets/products/pasta-binagoongan-pasta.png'
    },

    isLocal() {
        return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    },

    apiOrigin() {
        return window.location.hostname === 'florea.onrender.com'
            ? 'https://florea-api.onrender.com'
            : window.location.origin;
    },

    apiUrl(path, apiOrigin = this.apiOrigin()) {
        return new URL(path, `${apiOrigin}/`).href;
    },

    resolveImageUrl(path) {
        return typeof path === 'string' && /^\/api\/product-images\/[0-9a-f-]{36}$/i.test(path)
            ? this.apiUrl(path)
            : path;
    },

    fetchApi(path, options = {}, apiOrigin = this.apiOrigin()) {
        let authorization = '';
        try {
            authorization = sessionStorage.getItem('florea-cashier-session-token') || '';
        } catch {}
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timeout = controller && typeof window?.setTimeout === 'function'
            ? window.setTimeout(() => controller.abort(), 20000)
            : null;
        return fetch(this.apiUrl(path, apiOrigin), {
            ...options,
            cache: options.cache || 'no-store',
            credentials: apiOrigin === window.location.origin ? 'same-origin' : 'include',
            signal: options.signal || controller?.signal,
            headers: {
                ...options.headers,
                ...(authorization ? { authorization: `Bearer ${authorization}` } : {})
            }
        }).finally(() => {
            if (timeout !== null && typeof window?.clearTimeout === 'function') {
                window.clearTimeout(timeout);
            }
        });
    },

    fetchRatingsApi(path, options = {}) {
        const apiOrigin = this.isLocal() ? 'https://florea-api.onrender.com' : this.apiOrigin();
        return this.fetchApi(path, options, apiOrigin);
    },

    async request(path, options = {}) {
        const response = await this.fetchApi(path, {
            ...options,
            headers: {
                'content-type': 'application/json',
                ...options.headers
            }
        });
        let result = null;
        if (response.status !== 204) {
            try {
                result = await response.json();
            } catch {
                throw new Error(`Order service returned ${response.status}. The server response was not valid JSON.`);
            }
        }
        if (!response.ok) {
            const error = new Error(result && result.error ? result.error : `Order service returned ${response.status}.`);
            error.status = response.status;
            error.code = result && result.code;
            throw error;
        }
        return result;
    },

    escapeText(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    },

    renderOrderItems(order, imageSize = '42px') {
        const details = Array.isArray(order.itemDetails) && order.itemDetails.length
            ? order.itemDetails
            : (Array.isArray(order.items) ? order.items : []).map(name => ({ name }));

        return details.map(item => {
            const data = item && typeof item === 'object' ? item : {};
            const name = typeof item === 'string' ? item : data.name;
            const productName = name.replace(/\s*×\d+\s*$/, '');
            const catalogProduct = window.FloreaProducts
                ? Object.values(window.FloreaProducts).flat().find(product => product.n === productName)
                : null;
            const legacyProductName = productName
                .replace(/\s*\([^)]*\)\s*$/, '')
                .replace(/^(?:Iced|Hot)\s+/, '');
            const imageIsAsset = typeof data.image === 'string' &&
                data.image.startsWith('assets/') && !data.image.split('/').includes('..');
            const imageIsUploaded = typeof data.image === 'string' &&
                /^\/api\/product-images\/[0-9a-f-]{36}$/i.test(data.image);
            const imageIsLocal = typeof data.image === 'string' &&
                /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(data.image);
            const image = imageIsAsset || imageIsUploaded || imageIsLocal
                ? this.resolveImageUrl(data.image)
                : this.resolveImageUrl(
                    (catalogProduct && catalogProduct.image) ||
                    this.productImages[productName] ||
                    this.productImages[legacyProductName] ||
                    ''
                );
            const quantity = data.quantity ? ` ×${data.quantity}` : '';
            const options = [];
            if (data.drinkSize) {
                options.push(`${data.drinkSize}${data.drinkTemperature ? ` · ${data.drinkTemperature}` : ''}`);
            }
            if (data.wrapStyle) options.push(`Wrap: ${data.wrapStyle}`);
            if (data.messageCard) options.push(`Card: “${data.messageCard}”`);

            return `
                <div class="cashier-order-item">
                    ${image
                        ? `<img class="cashier-order-item__image" src="${this.escapeText(image)}" alt="${this.escapeText(name || 'Ordered item')}" loading="lazy" decoding="async" style="width:${imageSize};height:${imageSize};">`
                        : `<span class="cashier-order-item__placeholder" style="width:${imageSize};height:${imageSize};" aria-hidden="true">${this.escapeText(data.emoji || '🛍️')}</span>`}
                    <div class="cashier-order-item__copy">
                        <div class="cashier-order-item__name">${this.escapeText(name || 'Menu item')}${quantity}</div>
                        ${options.length ? `<div class="cashier-order-item__options">${options.map(option => this.escapeText(option)).join(' · ')}</div>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }
};
