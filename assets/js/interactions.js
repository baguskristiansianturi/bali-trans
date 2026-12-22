/* ==========================================================================
           4. INTERACTIVE EVENT HANDLERS & HELPERS
           ========================================================================== */
        
        let currentDetailQty = 1;
        let selectedPaymentMethod = 'bank-transfer';
        let checkoutGuestDetails = {};

        function changeCurrency(val){changeLocale(({IDR:'id',MYR:'ms',SGD:'sg',USD:'en',AED:'ar',INR:'hi'})[val]||'id');}

        function filterByCategory(cat) {
            selectedCategoryFilter = cat || 'all';
            if (document.getElementById('packageCatalogResults')) filterPackageCatalog(window.packageCatalogQuery || '');
        }

        function changeQty(delta) {
            const opt = currentDetailPackage ? getSelectedPackageOption() : null;
            const max = opt && opt.priceMode === 'group' ? opt.maxGuests : 12;
            currentDetailQty = Math.max(1, Math.min(max, currentDetailQty + delta));
            const qty = document.getElementById('adultQty');
            if (qty) qty.innerText = currentDetailQty;
            updateBookingCalculation();
        }

        let lovinaGalleryIndex = 0;

        function initDetailSectionTracking() {
            const links = [...document.querySelectorAll("[data-detail-target]")];
            const sections = links.map(link => document.getElementById(link.dataset.detailTarget)).filter(Boolean);
            if (!links.length || !sections.length) return;
            if (window.detailSectionObserver) window.detailSectionObserver.disconnect();
            window.detailSectionObserver = new IntersectionObserver(entries => {
                const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio);
                if (!visible.length) return;
                const activeId = visible[0].target.id;
                links.forEach(link => {
                    const active = link.dataset.detailTarget === activeId;
                    link.classList.toggle("is-active", active);
                    if (active) link.scrollIntoView({behavior:"smooth", block:"nearest", inline:"center"});
                });
            }, {root:null, rootMargin:"-18% 0px -65% 0px", threshold:[0,0.1,0.25,0.5]});
            sections.forEach(section => window.detailSectionObserver.observe(section));
        }

        function selectLovinaGallery(index) {
            const images = currentDetailPackage?.gallery || [];
            if (!images.length) return;
            lovinaGalleryIndex = (index + images.length) % images.length;
            const main = document.getElementById('lovinaMainImage');
            if (main) {
                main.src = images[lovinaGalleryIndex] || currentDetailPackage.heroImage;
                main.alt = 'Foto ' + (lovinaGalleryIndex + 1) + ' perjalanan Lovina';
            }
            const count = document.getElementById('lovinaGalleryCount');
            if (count) count.textContent = (lovinaGalleryIndex + 1) + ' / ' + images.length;
            document.querySelectorAll('.lovina-thumb').forEach((thumb,i) => {
                thumb.classList.toggle('border-orange-500', i === lovinaGalleryIndex);
                thumb.classList.toggle('opacity-100', i === lovinaGalleryIndex);
                thumb.classList.toggle('opacity-70', i !== lovinaGalleryIndex);
                if (i === lovinaGalleryIndex) thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
            });
        }

        function moveLovinaGallery(direction) {
            const images = currentDetailPackage?.gallery || [];
            if (images.length) selectLovinaGallery(lovinaGalleryIndex + direction);
        }

        function getSelectedPackageOption() {
            const selectedOptId = document.querySelector('input[name="packageOption"]:checked')?.value;
            return currentDetailPackage.options.find(o => o.id === selectedOptId) || currentDetailPackage.options[0];
        }

        function getSelectedVehicle() {
            const selected = document.querySelector('input[name="vehicleType"]:checked');
            const vehicles = {
                avanza: { id: 'avanza', name: 'Toyota Avanza', priceIDR: 0 },
                innova: { id: 'innova', name: 'Toyota Innova', priceIDR: 300000 },
                alphard: { id: 'alphard', name: 'Toyota Alphard', priceIDR: 1500000 }
            };
            return selected ? vehicles[selected.value] : vehicles.avanza;
        }

        function getSelectedAddons() {
            return Array.from(document.querySelectorAll('input[name="lovinaAddon"]:checked')).map(input => ({
                id: input.value,
                name: input.dataset.label || input.value,
                priceIDR: Number(input.dataset.price || 0),
                priceMode: ['snorkeling','swim-dolphin'].includes(input.value) ? 'person' : 'group'
            }));
        }

        function updatePackageOptionDetails() {
            const opt = getSelectedPackageOption();
            const hint = document.getElementById('guestCountHint');
            if (hint) hint.innerText = 'Harga per orang';
            const qty = document.getElementById('adultQty');
            if (qty) qty.innerText = currentDetailQty;
            const label = document.getElementById('selectedOptionLabel');
            if (label) label.innerText = opt.name;
            const choices = document.querySelectorAll('.vehicle-choice');
            choices.forEach(choice => {
                const radio = choice.querySelector('input[type="radio"]');
                choice.classList.toggle('border-orange-500', !!radio && radio.checked);
                choice.classList.toggle('bg-orange-50', !!radio && radio.checked);
                choice.classList.toggle('border-slate-200', !radio || !radio.checked);
            });
            updateBookingCalculation();
        }

        function updateBookingCalculation() {
            if (!currentDetailPackage) return;
            const curr = CURRENCY_RATES[currentCurrency];
            const opt = getSelectedPackageOption();
            const perPerson = opt.priceIDR;
            const vehicleInputs = Array.from(document.querySelectorAll('input[name="detailVehicle"]'));
            if (currentDetailQty >= 6) {
                const hiace = vehicleInputs.find(input => input.value === 'hiace');
                if (hiace) hiace.checked = true;
                vehicleInputs.forEach(input => { input.disabled = input.value !== 'hiace'; });
            } else {
                vehicleInputs.forEach(input => { input.disabled = false; });
                if (!vehicleInputs.some(input => input.checked)) {
                    const avanza = vehicleInputs.find(input => input.value === 'avanza');
                    if (avanza) avanza.checked = true;
                }
            }
            document.querySelectorAll('.detail-vehicle-choice').forEach(label => {
                const input = label.querySelector('input');
                label.classList.toggle('border-orange-500', !!input && input.checked);
                label.classList.toggle('bg-orange-50', !!input && input.checked);
                label.classList.toggle('border-slate-200', !input || !input.checked);
                label.classList.toggle('opacity-50', !!input && input.disabled);
            });
            const vehicleInput = document.querySelector('input[name="detailVehicle"]:checked');
            const vehicleSurcharge = Number(vehicleInput?.dataset.surcharge || 0);
            const addons = Array.from(document.querySelectorAll('input[name="detailAddon"]:checked')).map(input => ({
                id: input.value, name: input.dataset.label || input.value,
                priceIDR: Number(input.dataset.price || 0), priceMode: input.dataset.mode || 'person'
            }));
            const addonsTotal = addons.reduce((sum, addon) => sum + (addon.priceMode === 'person' ? addon.priceIDR * currentDetailQty : addon.priceIDR), 0);
            const extrasTotal = vehicleSurcharge + addonsTotal;
            const total = perPerson * currentDetailQty + extrasTotal;
            const calcElem = document.getElementById('calculatedTotalPrice');
            if (calcElem) calcElem.innerText = curr.format(total);
            const perPersonElem = document.getElementById('detailPricePerPerson');
            if (perPersonElem) perPersonElem.innerText = curr.format(perPerson);
            const guestTotal = document.getElementById('detailGuestTotal');
            if (guestTotal) guestTotal.innerText = currentDetailQty;
            const extrasLabel = document.getElementById('selectedExtrasLabel');
            if (extrasLabel) extrasLabel.innerText = extrasTotal ? curr.format(extrasTotal) + ' tambahan' : 'Tidak ada tambahan';
            const optionLabel = document.getElementById('selectedOptionLabel');
            if (optionLabel) optionLabel.innerText = opt.name;
        }

        function changeQty(delta) {
            currentDetailQty = Math.max(1, Math.min(7, currentDetailQty + delta));
            const qty = document.getElementById('adultQty');
            if (qty) qty.innerText = currentDetailQty;
            updateBookingCalculation();
        }

        function addToCartCurrentPkg() {
            const opt = getSelectedPackageOption();
            const date = document.getElementById('bookingDateInput')?.value || '';
            if (!date) {
                showToast('Pilih tanggal perjalanan terlebih dahulu.');
                return;
            }
            const selectedVehicle = document.querySelector('input[name="detailVehicle"]:checked');
            const vehicleId = currentDetailQty >= 6 ? 'hiace' : (selectedVehicle?.value || 'avanza');
            const vehicleNames = {avanza:'Toyota Avanza', innova:'Toyota Innova', hiace:'Toyota HiAce', alphard:'Toyota Alphard'};
            const vehicleSurchargeIDR = currentDetailQty >= 6 ? 500000 : Number(selectedVehicle?.dataset.surcharge || 0);
            const addons = Array.from(document.querySelectorAll('input[name="detailAddon"]:checked')).map(input => ({
                id: input.value, name: input.dataset.label || input.value,
                priceIDR: Number(input.dataset.price || 0), priceMode: input.dataset.mode || 'person'
            }));
            const addonsTotal = addons.reduce((sum, addon) => sum + (addon.priceMode === 'person' ? addon.priceIDR * currentDetailQty : addon.priceIDR), 0);
            const totalPriceIDR = (opt.priceIDR * currentDetailQty) + vehicleSurchargeIDR + addonsTotal;
            const item = {
                id: currentDetailPackage.id + '-' + opt.id + '-' + Date.now(),
                productId: currentDetailPackage.id,
                title: currentDetailPackage.title,
                heroImage: currentDetailPackage.heroImage,
                unitPriceIDR: totalPriceIDR,
                basePricePerPersonIDR: opt.priceIDR,
                quantity: 1,
                guestCount: currentDetailQty,
                priceMode: 'group',
                optionName: opt.name,
                vehicleId: vehicleId,
                vehicleName: vehicleNames[vehicleId] || 'Toyota Avanza',
                vehicleSurchargeIDR: vehicleSurchargeIDR,
                addons: addons,
                date: date
            };
            cartState.push(item);
            showToast('Paket Lovina ditambahkan ke keranjang.');
            updateBadges();
        }

        function bookNowCurrentPkg() {
            addToCartCurrentPkg();
            navigateTo('cart');
        }

        function updateCartQty(index, delta) {
            cartState[index].quantity += delta;
            if (cartState[index].quantity <= 0) {
                cartState.splice(index, 1);
            }
            navigateTo('cart');
        }

        function removeFromCart(index) {
            cartState.splice(index, 1);
            showToast('Item removed from cart');
            navigateTo('cart');
        }

        function toggleWishlist(pkgId) {
            const pkg = BALI_PACKAGES.find(p => p.id === pkgId);
            const idx = wishlistState.findIndex(w => w.id === pkgId);

            if (idx > -1) {
                wishlistState.splice(idx, 1);
                showToast('Removed from Wishlist');
            } else {
                wishlistState.push(pkg);
                showToast('Added to Wishlist ❤️');
            }
            updateBadges();
            const appContainer = document.getElementById('appContainer');
            const featuredGrid = document.getElementById('homeFeaturedGrid');
            if (appContainer && featuredGrid && appContainer.innerHTML.includes('Trending Bali Activities')) {
                featuredGrid.innerHTML = renderPackageCards(BALI_PACKAGES);
            }
        }

        const BALI_TRANSLATIONS = window.BALI_TRANSLATIONS || {};
        const EXTRA_LOCALE_COPY = window.EXTRA_LOCALE_COPY || {};
        const originalTextNodes = new WeakMap();
        const originalAttributes = new WeakMap();
                function replaceLocalePhrase(source, from, to) {
            if (!from || from === to) return source;
            let escaped = '';
            const special = '^$.*+?()[]{}|\\';
            for (const character of from) escaped += special.indexOf(character) >= 0 ? '\\' + character : character;
            const pattern = new RegExp('(^|[^A-Za-z0-9])' + escaped + '(?=$|[^A-Za-z0-9])', 'g');
            return source.replace(pattern, function(match, prefix) { return prefix + to; });
        }
        function translateCopy(value) {
            if (!value) return value;
            let out = value;
            let map;
            if (currentLanguage === 'id') {
                map = BALI_TRANSLATIONS;
            } else if (currentLanguage === 'en') {
                map = {};
                Object.keys(BALI_TRANSLATIONS).forEach(key => {
                    const translated = BALI_TRANSLATIONS[key];
                    if (!map[translated]) map[translated] = key;
                });
            } else {
                map = EXTRA_LOCALE_COPY[currentLanguage] || {};
            }
            Object.keys(map).sort((a,b) => b.length-a.length).forEach(key => {
                out = replaceLocalePhrase(out, key, map[key]);
            });
            if (currentLanguage === 'en') {
                out = out.replace(/Rp\s*([0-9][0-9.,]*)/g, function(match, raw) {
                    const amount = Number(raw.replace(/[.,]/g, ''));
                    if (!Number.isFinite(amount)) return match;
                    return window.BaliTransCurrency ? window.BaliTransCurrency.formatUSD(amount) : String.fromCharCode(36) + (amount * 0.000063).toFixed(2);
                });
            }
            return out;
        }
        // Locale dropdown and page-copy translation helpers.
        function toggleLocaleMenu(event) {
            if (event) event.stopPropagation();
            const menu = document.getElementById('localeMenu');
            const button = document.getElementById('localeButton');
            if (!menu) return;
            const opening = menu.classList.contains('hidden');
            closeHeaderSearch();
            closeMobileMenu();
            menu.classList.toggle('hidden', !opening);
            if (button) button.setAttribute('aria-expanded', String(opening));
        }
        function closeLocaleMenu() {
            const menu = document.getElementById('localeMenu');
            const button = document.getElementById('localeButton');
            if (menu) menu.classList.add('hidden');
            if (button) button.setAttribute('aria-expanded', 'false');
        }
        function syncLocaleSelector() {
            const setting = LOCALE_SETTINGS[currentLanguage] || LOCALE_SETTINGS.id;
            const flag = document.getElementById('localeCurrentFlag');
            const code = document.getElementById('localeCurrentCode');
            if (flag) flag.textContent = setting.flag;
            if (code) code.textContent = setting.code;
            const ids = {id:'localeCheckId',en:'localeCheckEn'};
            Object.entries(ids).forEach(([lang,id]) => {
                const el = document.getElementById(id);
                if (el) el.classList.toggle('hidden', lang !== currentLanguage);
            });
            if (document.documentElement) {
                document.documentElement.lang = setting.lang;
                document.documentElement.dir = setting.dir;
            }
        }
        function applyLanguageCopy(root) {
            const scope = root || document;
            if (!scope || !scope.querySelectorAll) return;
            const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
                acceptNode(node) {
                    if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                    const parent = node.parentElement;
                    if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
                    if (parent.closest('[data-no-translate]')) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            });
            const nodes = [];
            while (walker.nextNode()) nodes.push(walker.currentNode);
            nodes.forEach(node => {
                if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
                node.nodeValue = translateCopy(originalTextNodes.get(node));
            });
            const attributeSelector = '[placeholder],[aria-label],[title],[alt],meta[name="description"][content],input[type="button"][value],input[type="submit"][value],input[type="reset"][value]';
            const attributeElements = [];
            if (scope.nodeType === Node.ELEMENT_NODE && scope.matches && scope.matches(attributeSelector)) attributeElements.push(scope);
            if (scope.querySelectorAll) attributeElements.push(...scope.querySelectorAll(attributeSelector));
            attributeElements.forEach(el => {
                const names = ['placeholder','aria-label','title','alt'];
                if (el.tagName === 'META') names.push('content');
                if (el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type)) names.push('value');
                if (!originalAttributes.has(el)) {
                    const original = {};
                    names.forEach(name => { original[name] = el.getAttribute(name); });
                    originalAttributes.set(el, original);
                }
                const attrs = originalAttributes.get(el);
                names.forEach(name => {
                    if (attrs[name] !== null && attrs[name] !== undefined) el.setAttribute(name, translateCopy(attrs[name]));
                });
            });
        }
        window.addEventListener('bali-trans:currency-rate-updated', function () {
            if (currentLanguage !== 'en') return;
            if (typeof changeLocale === 'function') changeLocale('en');
            else if (typeof applyLanguageCopy === 'function') applyLanguageCopy(document);
        });

        function changeLocale(language) {
            if (!LOCALE_SETTINGS[language]) return;
            currentLanguage = language;
            currentCurrency = LOCALE_SETTINGS[language].currency;
            try {
                localStorage.setItem('baliTransLanguage', language);
                localStorage.setItem('baliTransCurrency', currentCurrency);
            } catch (e) {}
            syncLocaleSelector();
            closeLocaleMenu();
            if (typeof updateLiveChatStatus === 'function') updateLiveChatStatus();

            // Re-render the active route so displayed prices use the selected currency.
            // Keep the same route and scroll position; never send the visitor back home.
            const scrollY = window.scrollY || window.pageYOffset || 0;
            const activeView = currentViewName;
            const activeParams = currentViewParams;
            const savedQty = currentDetailQty;
            const savedDate = document.getElementById('bookingDateInput')?.value || '';
            const savedOption = document.querySelector('input[name="packageOption"]:checked')?.value || '';
            const savedVehicle = document.querySelector('input[name="detailVehicle"]:checked')?.value || '';
            const savedAddons = Array.from(document.querySelectorAll('input[name="detailAddon"]:checked')).map(input => input.value);
            if (activeView === 'checkout') {
                applyLanguageCopy(document);
                if (typeof updateCheckoutPricing === 'function') updateCheckoutPricing();
            } else {
                navigateTo(activeView, activeParams, { history: false, preserveScroll: true, scrollY });
                if (activeView === 'detail') {
                    currentDetailQty = savedQty || 1;
                    const dateInput = document.getElementById('bookingDateInput');
                    if (dateInput) dateInput.value = savedDate;
                    const optionInput = savedOption ? document.querySelector('input[name="packageOption"][value="' + savedOption + '"]') : null;
                    if (optionInput) optionInput.checked = true;
                    if (savedVehicle) {
                        const vehicleInput = document.querySelector('input[name="detailVehicle"][value="' + savedVehicle + '"]');
                        if (vehicleInput && !vehicleInput.disabled) vehicleInput.checked = true;
                    }
                    savedAddons.forEach(id => {
                        const addonInput = document.querySelector('input[name="detailAddon"][value="' + id + '"]');
                        if (addonInput) addonInput.checked = true;
                    });
                    updatePackageOptionDetails();
                    selectLovinaGallery(lovinaGalleryIndex);
                }
                window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
            }
            // Re-translate the entire document after changing language, not just the
            // re-rendered SPA view. This includes the shared announcement bar, desktop
            // navbar, mobile navigation, search controls, and footer outside appContainer.
            applyLanguageCopy(document);
            syncLocaleSelector();
        }
        if (!window.__baliTransLocaleObserver) {
            window.__baliTransLocaleObserver = new MutationObserver(records => {
                if (window.__baliTransTranslating) return;
                window.__baliTransTranslating = true;
                records.forEach(record => {
                    record.addedNodes && record.addedNodes.forEach(node => {
                        if (node.nodeType === Node.ELEMENT_NODE) applyLanguageCopy(node);
                        else if (node.nodeType === Node.TEXT_NODE && node.parentElement && !/^(SCRIPT|STYLE)$/i.test(node.parentElement.tagName)) {
                            if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
                            node.nodeValue = translateCopy(originalTextNodes.get(node));
                        }
                    });
                });
                window.__baliTransTranslating = false;
            });
            document.addEventListener('DOMContentLoaded', () => {
                syncLocaleSelector();
                applyLanguageCopy(document);
                window.__baliTransLocaleObserver.observe(document.body, {childList:true,subtree:true});
            }, {once:true});
        }

        // Presence display: offline by default until a real admin-presence service is connected.
        window.BALI_TRANS_ADMIN_ONLINE = window.BALI_TRANS_ADMIN_ONLINE === true;
        function updateLiveChatStatus() {
            const online = window.BALI_TRANS_ADMIN_ONLINE === true;
            const dot = document.getElementById('topLiveChatDot');
            const state = document.getElementById('topLiveChatState');
            const label = document.getElementById('topLiveChatLabel');
            const badge = document.getElementById('topLiveChatStatus');
            if (dot) dot.className = 'h-2 w-2 rounded-full ' + (online ? 'bg-emerald-400' : 'bg-slate-300');
            if (state) state.textContent = online ? 'Online' : 'Offline';
            if (label) label.textContent = currentLanguage === 'id' ? 'Live Chat' : 'Live Chat';
            if (badge) badge.setAttribute('aria-label', 'Live Chat ' + (online ? 'Online' : 'Offline'));
        }
        function changeLanguage(language) { changeLocale(language); }
        document.addEventListener('DOMContentLoaded',function(){syncLocaleSelector();updateLiveChatStatus();});

        let recentlyViewedState = [];
        try { recentlyViewedState = JSON.parse(localStorage.getItem('baliTransRecentlyViewed') || '[]'); } catch(e) { recentlyViewedState = []; }

        function toggleMobileMenu(event) {
            if (event) event.stopPropagation();
            const panel = document.getElementById('mobileMenuPanel');
            const button = document.getElementById('mobileMenuButton');
            const icon = document.getElementById('mobileMenuIcon');
            if (!panel) return;
            const opening = panel.classList.contains('hidden');
            closeHeaderSearch();
            closeLocaleMenu();
            panel.classList.toggle('hidden', !opening);
            if (button) button.setAttribute('aria-expanded', String(opening));
            if (icon) icon.className = opening ? 'fas fa-xmark text-lg' : 'fas fa-bars text-lg';
            const mobileCount = document.getElementById('mobileWishlistCount');
            if (mobileCount && typeof wishlistState !== 'undefined') mobileCount.textContent = '(' + wishlistState.length + ')';
        }
        function closeMobileMenu() {
            const panel = document.getElementById('mobileMenuPanel');
            const button = document.getElementById('mobileMenuButton');
            const icon = document.getElementById('mobileMenuIcon');
            if (panel) panel.classList.add('hidden');
            if (button) button.setAttribute('aria-expanded', 'false');
            if (icon) icon.className = 'fas fa-bars text-lg';
        }
        function toggleHeaderSearch(event) {
            if (event) event.stopPropagation();
            const panel = document.getElementById('headerSearchPanel');
            const button = document.getElementById('headerSearchButton');
            const icon = document.getElementById('headerSearchIcon');
            if (!panel) return;
            const opening = panel.classList.contains('hidden');
            closeMobileMenu();
            closeLocaleMenu();
            panel.classList.toggle('hidden', !opening);
            if (button) button.setAttribute('aria-expanded', String(opening));
            if (icon) icon.className = opening ? 'fas fa-xmark text-lg' : 'fas fa-search text-lg';
            if (opening) setTimeout(() => document.getElementById('headerSearchInput')?.focus(), 30);
            else {
                const dropdown = document.getElementById('searchResultsDropdown');
                if (dropdown) dropdown.classList.add('hidden');
            }
        }
        function closeHeaderSearch() {
            const panel = document.getElementById('headerSearchPanel');
            const button = document.getElementById('headerSearchButton');
            const icon = document.getElementById('headerSearchIcon');
            if (panel) panel.classList.add('hidden');
            if (button) button.setAttribute('aria-expanded', 'false');
            if (icon) icon.className = 'fas fa-search text-lg';
            const dropdown = document.getElementById('searchResultsDropdown');
            if (dropdown) dropdown.classList.add('hidden');
        }
        document.addEventListener('click', function(event) {
            const menuPanel = document.getElementById('mobileMenuPanel');
            const menuButton = document.getElementById('mobileMenuButton');
            const searchPanel = document.getElementById('headerSearchPanel');
            const searchButton = document.getElementById('headerSearchButton');
            const localeControl = document.getElementById('localeControl');
            if (menuPanel && !menuPanel.contains(event.target) && !menuButton?.contains(event.target)) closeMobileMenu();
            if (searchPanel && !searchPanel.contains(event.target) && !searchButton?.contains(event.target)) closeHeaderSearch();
            if (localeControl && !localeControl.contains(event.target)) closeLocaleMenu();
        });
        function showFooterComingSoon(sectionName) {
            showToast('Bali Trans sedang menjalani upgrade menyeluruh. ' + sectionName + ' akan hadir segera. Untuk bantuan sekarang, silakan hubungi tim kami.');
        }

        function showRegisterPrompt() {
            navigateTo('account');
        }
        function showHelpMenu() {
            navigateTo('help');
        }
        function showRecentlyViewed() {
            let modal = document.getElementById('recentlyViewedModal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'recentlyViewedModal';
                modal.className = 'fixed inset-0 z-[80] bg-slate-950/50 p-4 flex items-center justify-center';
                modal.innerHTML = '<div class="bg-white w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-2xl p-5 shadow-2xl"><div class="flex items-center justify-between mb-4"><h3 class="text-lg font-extrabold text-slate-900">Baru saja dilihat</h3><button onclick="document.getElementById(\'recentlyViewedModal\').remove()" class="w-9 h-9 rounded-full bg-slate-100 text-slate-700" aria-label="Tutup"><i class="fas fa-xmark"></i></button></div><div id="recentlyViewedItems"></div></div>';
                modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
                document.body.appendChild(modal);
            }
            const list = document.getElementById('recentlyViewedItems');
            const items = recentlyViewedState.map(id => (typeof BALI_PACKAGES !== 'undefined' ? BALI_PACKAGES.find(pkg => pkg.id === id) : null)).filter(Boolean);
            list.innerHTML = items.length ? items.map(pkg => '<button class="w-full flex items-center gap-3 text-left p-3 mb-2 rounded-xl border border-slate-100 hover:bg-slate-50" onclick="navigateTo(\'detail\', \'' + pkg.id + '\');document.getElementById(\'recentlyViewedModal\').remove()"><img src="' + pkg.heroImage + '" alt="" loading="lazy" class="w-16 h-16 object-cover rounded-lg"><span><strong class="block text-sm text-slate-900">' + pkg.title + '</strong><small class="text-slate-500">' + (pkg.location || 'Bali') + '</small></span></button>').join('') : '<p class="text-sm text-slate-500 text-center py-8">Aktivitas yang baru dilihat akan muncul di sini.</p>';
        }
        function trackRecentlyViewed(pkg) {
            if (!pkg || !pkg.id) return;
            recentlyViewedState = [pkg.id, ...recentlyViewedState.filter(id => id !== pkg.id)].slice(0, 8);
            try { localStorage.setItem('baliTransRecentlyViewed', JSON.stringify(recentlyViewedState)); } catch(e) {}
        }

        function toggleWishlistModal() {
            const modal = document.getElementById('wishlistModal');
            const list = document.getElementById('wishlistItemsList');

            if (modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
                if (wishlistState.length === 0) {
                    list.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Your wishlist is currently empty.</p>`;
                } else {
                    list.innerHTML = wishlistState.map(pkg => `
                        <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <div class="flex items-center gap-3">
                                <img src="${pkg.heroImage}" alt="" loading="lazy" class="w-12 h-12 object-cover rounded-xl">
                                <div>
                                    <h5 class="text-xs font-bold text-slate-900 line-clamp-1">${pkg.title}</h5>
                                    <span class="text-[10px] text-slate-400">${pkg.location}</span>
                                </div>
                            </div>
                            <button onclick="navigateTo('detail', '${pkg.id}'); toggleWishlistModal();" class="text-xs font-bold text-bali-orange hover:underline">View</button>
                        </div>
                    `).join('');
                }
            } else {
                modal.classList.add('hidden');
            }
        }

        function selectPaymentMethod(method) {
            selectedPaymentMethod = method;
            document.querySelectorAll('input[name="paymentMethod"]').forEach(input => {
                const label = input.closest('label');
                if (!label) return;
                label.classList.toggle('border-orange-500', input.checked);
                label.classList.toggle('bg-orange-50/50', input.checked);
                label.classList.toggle('border-slate-200', !input.checked);
            });
        }

        function updateCheckoutPricing() {
            const item = cartState[0];
            if (!item) return;
            const guests = item.guestCount || 1;
            const vehicleInput = document.querySelector('input[name="checkoutVehicle"]:checked');
            const vehicle = vehicleInput ? {
                id: vehicleInput.value,
                name: vehicleInput.dataset.vehicleName || vehicleInput.value,
                surcharge: Number(vehicleInput.dataset.surcharge || 0)
            } : {id: guests >= 6 ? 'hiace' : 'avanza', name: guests >= 6 ? 'Toyota HiAce' : 'Toyota Avanza', surcharge: guests >= 6 ? 500000 : 0};
            if (guests >= 6 && vehicle.id !== 'hiace') {
                const hiace = document.querySelector('input[name="checkoutVehicle"][value="hiace"]');
                if (hiace) hiace.checked = true;
                vehicle.id = 'hiace'; vehicle.name = 'Toyota HiAce'; vehicle.surcharge = 500000;
            }
            const addons = Array.from(document.querySelectorAll('input[name="checkoutAddon"]:checked')).map(input => ({
                id: input.value,
                name: input.dataset.label || input.value,
                priceIDR: Number(input.dataset.price || 0),
                priceMode: input.dataset.mode || 'person'
            }));
            const addonsTotal = addons.reduce((sum, addon) => sum + (addon.priceMode === 'person' ? addon.priceIDR * guests : addon.priceIDR), 0);
            const baseTotal = (item.basePricePerPersonIDR || 462500) * guests;
            const total = baseTotal + vehicle.surcharge + addonsTotal;
            item.vehicleId = vehicle.id;
            item.vehicleName = vehicle.name;
            item.vehicleSurchargeIDR = vehicle.surcharge;
            item.addons = addons;
            item.unitPriceIDR = total;
            const curr = CURRENCY_RATES[currentCurrency];
            const totalEl = document.getElementById('checkoutTotalPrice');
            if (totalEl) totalEl.innerText = curr.format(total);
            const extrasEl = document.getElementById('checkoutExtrasTotal');
            if (extrasEl) extrasEl.innerText = curr.format(vehicle.surcharge + addonsTotal);
            updateBadges();
        }

        const BALI_TRANS_WHATSAPP_NUMBER = '628218187917';

        function sendCheckoutToWhatsApp() {
            if (!BALI_TRANS_WHATSAPP_NUMBER) {
                showToast('Nomor WhatsApp Bali Trans belum diatur. Kirim nomornya agar tombol ini bisa diaktifkan.');
                return;
            }
            const item = cartState[0] || {};
            const curr = CURRENCY_RATES[currentCurrency];
            const addons = (item.addons || []).map(addon => {
                const price = addon.priceMode === 'person' ? addon.priceIDR * (item.guestCount || 1) : addon.priceIDR;
                return '- ' + addon.name + ': ' + curr.format(price);
            });
            const total = item.unitPriceIDR * (item.quantity || 1);
            const message = [
                'Halo Bali Trans, saya ingin menanyakan pemesanan:',
                '',
                'Paket: ' + (item.title || 'Lovina Dolphin Tour'),
                'Link halaman paket: https://baguskristiansianturi.github.io/bali-trans/?tour=lovina-dolphin-tour',
                'Tanggal: ' + (item.date || 'Belum dipilih'),
                'Jumlah tamu: ' + (item.guestCount || 1) + ' orang',
                'Kendaraan: ' + (item.vehicleName || 'Toyota Avanza'),
                'Nama: ' + (checkoutGuestDetails.name || '-'),
                'Email: ' + (checkoutGuestDetails.email || '-'),
                'WhatsApp pemesan: ' + (checkoutGuestDetails.phone || '-'),
                'Lokasi penjemputan: ' + (checkoutGuestDetails.hotel || '-'),
                'Tambahan:',
                ...(addons.length ? addons : ['- Tidak ada']),
                '',
                'Perkiraan total: ' + curr.format(total),
                '',
                'Mohon konfirmasi ketersediaan dan rincian pesanan. Terima kasih.'
            ].join('\n');
            window.open('https://wa.me/' + BALI_TRANS_WHATSAPP_NUMBER.replace(/\D/g, '') + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
        }

        function advanceCheckoutStep(step) {
            if (currentCheckoutStep === 1 && step === 2) {
                const name = document.getElementById('guestName')?.value.trim() || '';
                const email = document.getElementById('guestEmail')?.value.trim() || '';
                const phone = document.getElementById('guestPhone')?.value.trim() || '';
                const hotel = document.getElementById('guestHotel')?.value.trim() || '';
                if (!name || !email || !phone || !hotel) {
                    showToast('Lengkapi nama, email, WhatsApp, dan lokasi penjemputan terlebih dahulu.');
                    return;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    showToast('Periksa kembali alamat email Anda.');
                    return;
                }
                checkoutGuestDetails = {name, email, phone, hotel};
            }
            currentCheckoutStep = step;
            const container = document.getElementById('checkoutStepContainer');
            const grandTotal = cartState.reduce((sum, item) => sum + (item.unitPriceIDR * item.quantity), 0);
            if (container) container.innerHTML = renderCheckoutStepContent(step, grandTotal);
        }

        function handleGlobalSearch(query, targetId) {
            const dropdown = document.getElementById(targetId || 'searchResultsDropdown');
            if (!dropdown) return;
            const rawTerm = String(query || '').trim();
            const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/&/g, ' dan ').replace(/[^a-z0-9]+/g, ' ').trim();
            const compact = value => normalize(value).replace(/\s+/g, '');
            const escapeHtml = value => String(value || '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
            const editDistance = (a, b) => {
                if (a === b) return 0;
                if (!a || !b) return Math.max(a.length, b.length);
                if (Math.abs(a.length - b.length) > 2) return 3;
                let prev = Array.from({length:b.length+1}, (_,i)=>i);
                for (let i=1;i<=a.length;i++) {
                    const row=[i];
                    for(let j=1;j<=b.length;j++) row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
                    prev=row;
                }
                return prev[b.length];
            };
            const term = normalize(rawTerm);
            const queryTokens = term.split(/\s+/).filter(Boolean);
            const scoreItem = item => {
                const hay = normalize([item.title,item.location,item.terms,item.category,item.keywords,item.description].filter(Boolean).join(' '));
                const hayCompact = hay.replace(/\s+/g,'');
                const qCompact = compact(rawTerm);
                if (!term) return 0;
                if (hay === term) return 120;
                if (hay.startsWith(term) || hay.includes(' '+term)) return 110;
                if (qCompact.length >= 4 && hayCompact.includes(qCompact)) return 108;
                let score=0, matched=0;
                const words=hay.split(' ').filter(Boolean);
                for(const token of queryTokens){
                    if(words.some(word=>word===token)){score+=24;matched++;continue;}
                    if(words.some(word=>word.startsWith(token))){score+=19;matched++;continue;}
                    if(token.length>=4 && words.some(word=>Math.min(token.length>=8?2:1,editDistance(token,word))===editDistance(token,word))){score+=12;matched++;continue;}
                    if(token.length>=4 && words.some(word=>word.includes(token))){score+=10;matched++;continue;}
                }
                if(matched===queryTokens.length) score+=18;
                return score;
            };
            const destinations = [
                {title:'North Bali',location:'Lovina · Singaraja · Buleleng',key:'region:north',terms:'north bali bali utara buleleng singaraja'},
                {title:'Private Driver in Bali',location:'Private transport · Flexible itinerary',key:'service:private-driver',terms:'private driver private transport sopir pribadi driver charter'},
                {title:'Full Day Tours in Bali',location:'Day trips · Itinerary planning',key:'duration:full-day',terms:'full day full-day day tour one day seharian tur sehari'},
                {title:'Long Trips Around Bali',location:'Long-distance · North Bali and beyond',key:'duration:long-trip',terms:'long trip long-trip longer journey perjalanan jauh trip panjang'},
                {title:'Lovina Beach & Dolphin Watching',location:'North Bali · Beach, wildlife',key:'place:lovina',terms:'lovina dolphin lumba-lumba north bali buleleng'},
                {title:'Banjar Hot Springs',location:'North Bali · Hot springs',key:'place:banjar-hot-springs',terms:'banjar hot springs air panas'},
                {title:'Brahmavihara-Arama Monastery',location:'North Bali · Culture',key:'place:brahmavihara-arama',terms:'brahmavihara monastery buddhist temple'},
                {title:'Gitgit Waterfall',location:'North Bali · Nature',key:'place:gitgit-waterfall',terms:'gitgit waterfall air terjun'},
                {title:'Munduk Waterfalls & Highlands',location:'North Bali · Highlands',key:'place:munduk',terms:'munduk waterfall highlands trekking'},
                {title:'Wanagiri Twin Lakes Viewpoint',location:'North Bali · Viewpoint',key:'place:wanagiri',terms:'wanagiri twin lakes buyan tamblingan'},
                {title:'Menjangan Island & West Bali National Park',location:'Northwest Bali · Snorkelling, diving',key:'place:menjangan',terms:'menjangan national park snorkelling diving'},
                {title:'Gedong Kirtya Library',location:'Singaraja · Culture & heritage',key:'place:gedong-kirtya',terms:'gedong kirtya singaraja library manuscript'},
                {title:'South Bali',location:'Uluwatu · Jimbaran · Nusa Dua',key:'region:south',terms:'south bali uluwatu jimbaran nusa dua canggu sanur'},
                {title:'Central Bali',location:'Ubud · Kintamani · Bedugul',key:'region:central',terms:'central bali ubud kintamani bedugul'},
                {title:'East Bali',location:'Amed · Tulamben · Karangasem',key:'region:east',terms:'east bali amed tulamben karangasem sidemen tirta gangga besakih'},
                {title:'West Bali',location:'Medewi · Jembrana · Gilimanuk',key:'region:west',terms:'west bali medewi jembrana gilimanuk'},
                {title:'Nusa Islands',location:'Penida · Lembongan · Ceningan',key:'region:nusa',terms:'nusa islands penida lembongan ceningan'},
                {title:'Uluwatu Temple & Coastal Cliffs',location:'South Bali · Temple, coast',key:'place:uluwatu',terms:'uluwatu temple cliffs'},
                {title:'Jimbaran Coast',location:'South Bali · Beach, seafood',key:'place:jimbaran',terms:'jimbaran coast seafood bay'},
                {title:'Nusa Dua Beaches',location:'South Bali · Beach, water activities',key:'place:nusa-dua',terms:'nusa dua beaches watersports'},
                {title:'Denpasar City Sights',location:'South Bali · City, culture',key:'place:denpasar',terms:'denpasar city'},
                {title:'Ubud & Surrounding Villages',location:'Central Bali · Culture, nature',key:'place:ubud',terms:'ubud villages art'},
                {title:'River Rafting',location:'Central Bali · Outdoor activity',key:'place:rafting',terms:'rafting river adventure'},
                {title:'Rice Terraces & Nature Stops',location:'Central Bali · Nature',key:'place:rice-terraces',terms:'rice terraces nature'},
                {title:'Amed & Jemeluk Bay',location:'East Bali · Snorkelling, diving',key:'place:amed',terms:'amed jemeluk bay'},
                {title:'Tulamben & USAT Liberty Wreck',location:'East Bali · Diving',key:'place:tulamben',terms:'tulamben usat liberty wreck'},
                {title:'Tirta Gangga Water Palace',location:'East Bali · Heritage',key:'place:tirta-gangga',terms:'tirta gangga water palace'},
                {title:'Taman Ujung',location:'East Bali · Heritage, gardens',key:'place:taman-ujung',terms:'taman ujung palace'},
                {title:'Lempuyang Temple',location:'East Bali · Temple',key:'place:lempuyang',terms:'lempuyang temple'},
                {title:'Besakih Temple',location:'East Bali · Temple, culture',key:'place:besakih',terms:'besakih temple'},
                {title:'Candidasa & Padangbai',location:'East Bali · Coast, boat connections',key:'place:candidasa-padangbai',terms:'candidasa padangbai harbour'},
                {title:'Sidemen Valley',location:'East Bali · Countryside',key:'place:sidemen',terms:'sidemen valley'},
                {title:'Medewi Surf Coast',location:'West Bali · Surf',key:'place:medewi',terms:'medewi surf'},
                {title:'Rambut Siwi Temple',location:'West Bali · Temple',key:'place:rambut-siwi',terms:'rambut siwi temple'},
                {title:'Bunut Bolong Tree Tunnel',location:'West Bali · Nature, culture',key:'place:bunut-bolong',terms:'bunut bolong tree tunnel'},
                {title:'Perancak Fishing Village',location:'West Bali · Coastal village',key:'place:perancak',terms:'perancak fishing village'},
                {title:'Gilimanuk Bay',location:'West Bali · Coast, ferry gateway',key:'place:gilimanuk',terms:'gilimanuk bay ferry'},
                {title:'West Bali National Park',location:'West Bali · Nature, wildlife',key:'place:west-bali-national-park',terms:'west bali national park'},
                {title:'Nusa Lembongan & Mangrove Forest',location:'Nusa Lembongan · Island, nature',key:'place:nusa-lembongan',terms:'nusa lembongan mangrove'},
                {title:'Nusa Ceningan & Yellow Bridge',location:'Nusa Ceningan · Island',key:'place:nusa-ceningan',terms:'nusa ceningan yellow bridge'},
                {title:'Nusa Islands Snorkelling & Diving',location:'Nusa Islands · Marine activities',key:'place:island-snorkelling-diving',terms:'nusa snorkelling diving'}
            ];
            if (typeof BALI_ADDITIONAL_DESTINATIONS !== 'undefined' && Array.isArray(BALI_ADDITIONAL_DESTINATIONS)) {
                BALI_ADDITIONAL_DESTINATIONS.forEach(d => destinations.push({
                    title:d.title,location:d.area+' · '+d.type,key:'place:'+d.slug,
                    terms:[d.title,d.area,d.type,d.regionLabel,d.regionSlug,d.summary,...(d.highlights||[])].filter(Boolean).join(' '),
                    url:'/bali-trans/index.html?page=destinations'
                }));
            }
            const articles = (typeof BALI_BLOGS !== 'undefined' ? BALI_BLOGS : []).filter(b => b.publicationStatus === 'PUBLISHED').map(b => ({
                title:b.title,location:'Artikel · Blog Bali Trans · '+(b.category||'Panduan'),category:b.category,
                terms:[b.title,b.category,b.keywords,b.snippet].filter(Boolean).join(' '),
                image:b.image||'',url:b.url||('/bali-trans/blog/'+encodeURIComponent(b.id)+'/')
            }));
            const categories = [
                {title:'Blog Bali Trans',location:'Semua artikel dan panduan perjalanan',terms:'blog artikel articles journal cerita panduan',url:'/bali-trans/blog/'},
                {title:'Kategori: Pantai',location:'Artikel pantai dan pesisir Bali',terms:'pantai beach pesisir sunset surfing',url:'/bali-trans/blog/?kategori=pantai'},
                {title:'Kategori: Destinasi',location:'Panduan tempat wisata di Bali',terms:'destinasi destination tempat wisata atraksi',url:'/bali-trans/blog/?kategori=destinasi'},
                {title:'Kategori: Tips & Panduan',location:'Tips perjalanan dan persiapan liburan',terms:'tips panduan persiapan itinerary travel',url:'/bali-trans/blog/?kategori=tips'},
                {title:'Kategori: Cerita',location:'Cerita dan inspirasi perjalanan',terms:'cerita inspirasi kisah travel',url:'/bali-trans/blog/?kategori=cerita'}
            ];
            const services = [
                {title:'Rental Mobil Bali',location:'Sewa mobil untuk perjalanan di Bali',terms:'rental mobil sewa mobil car rental rent car kendaraan mobil',url:'./sewa-mobil-bali.html'},
                {title:'Private Transport Bali',location:'Kendaraan pribadi dengan supir',terms:'private transport transport supir driver charter mobil',url:'./private-tour-bali.html'},
                {title:'Paket Tour Bali',location:'Paket perjalanan dan itinerary privat',terms:'paket tour wisata tur perjalanan itinerary private tour',url:'./paket-wisata-bali.html'},
                {title:'Aktivitas & Tiket Atraksi',location:'Watersport, petualangan dan tiket wisata',terms:'aktivitas activities adventure watersport tiket atraksi',url:'./bali-adventure-activities.html'}
            ];
            const packages = (typeof BALI_PACKAGES !== 'undefined' ? BALI_PACKAGES : []).map(p => {
                const itineraryTerms=(p.itinerary||[]).flatMap(stop=>[stop.title,stop.desc,stop.time]);
                const optionTerms=(p.options||[]).flatMap(option=>[option.name,option.desc,...(option.includes||[]),...(option.excludes||[])]);
                return {
                    title:p.title,location:p.location||p.categoryName||'Paket Tour Bali',
                    terms:[p.title,p.location,p.categoryName,p.category,...(p.highlights||[]),...itineraryTerms,...optionTerms].filter(Boolean).join(' '),
                    action:"navigateTo('detail','"+String(p.id).replace(/[^a-zA-Z0-9_-]/g,'')+"'); closeHeaderSearch();"
                };
            });
            const destinationsAsItems = destinations.map(d => ({
                title:d.title,location:d.location||'Destinasi Bali',terms:d.terms||d.title,
                action:d.url ? "window.location.href='"+d.url+"'" : "navigateTo('discovery','"+String(d.key||'').replace(/[^a-zA-Z0-9:_-]/g,'')+"'); closeHeaderSearch();"
            }));
            const articleItems = articles.map(b => ({...b,action:"window.location.href='"+b.url+"'"}));
            const categoryItems = categories.map(c => ({...c,action:"window.location.href='"+c.url+"'"}));
            const serviceItems = services.map(s => ({...s,action:"window.location.href='"+s.url+"'"}));
            const allItems = [...articleItems,...categoryItems,...packages,...serviceItems,...destinationsAsItems];
            let results;
            if (!term) {
                const preferred = ['Pantai Kuta Bali: Informasi Wisata, Aktivitas, dan Tips Berkunjung','Paket Tour Bali','Rental Mobil Bali','Ubud','Blog Bali Trans'];
                results = preferred.map(name => allItems.find(item => item.title===name || item.title.startsWith(name))).filter(Boolean);
            } else {
                results = allItems.map(item => ({item,score:scoreItem(item)})).filter(x=>x.score>0)
                    .sort((a,b)=>b.score-a.score).slice(0,10).map(x=>x.item);
            }
            dropdown.classList.remove('hidden');
            if (results.length) {
                dropdown.innerHTML = results.slice(0,10).map(item => `<button type="button" onclick="${item.action}" class="w-full text-left p-2.5 hover:bg-slate-50 rounded-xl cursor-pointer flex items-center gap-3">${item.image ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy" class="w-10 h-10 object-cover rounded-lg">` : '<span class="w-10 h-10 shrink-0 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center"><i class="fas fa-map-marker-alt"></i></span>'}<span class="min-w-0"><span class="block text-xs font-extrabold text-slate-900 line-clamp-1">${escapeHtml(item.title)}</span><span class="block text-[10px] text-slate-500">${escapeHtml(item.location||'Jelajahi Bali Trans')}</span></span></button>`).join('');
            } else {
                dropdown.innerHTML = `<div class="p-3 text-xs text-slate-500 text-center">Belum ada hasil untuk “${escapeHtml(rawTerm)}”. Coba kata kunci lain.</div>`;
            }
        }

        function executeHeroSearch() {
            const input = document.getElementById('heroSearchInput');
            const query = String(input?.value || '').trim();
            filterByCategory('all');
            window.packageCatalogQuery = query;
            if (!query) { navigateTo('packages'); return; }
            const q = query.toLocaleLowerCase();
            const destinations = [
                {terms:['lovina','dolphin','lumba-lumba','north bali','buleleng'],key:'place:lovina'},
                {terms:['banjar hot spring','air panas banjar'],key:'place:banjar-hot-springs'},
                {terms:['brahmavihara','monastery'],key:'place:brahmavihara-arama'},
                {terms:['gitgit','waterfall'],key:'place:gitgit-waterfall'},
                {terms:['munduk','highlands'],key:'place:munduk'},
                {terms:['wanagiri','twin lakes','buyan','tamblingan'],key:'place:wanagiri'},
                {terms:['menjangan','west bali national park'],key:'place:menjangan'},
                {terms:['gedong kirtya','singaraja'],key:'place:gedong-kirtya'},
                {terms:['south bali','uluwatu','jimbaran','nusa dua','canggu','sanur'],key:'region:south'},
                {terms:['central bali','ubud','kintamani','bedugul'],key:'region:central'},
                {terms:['east bali','amed','tulamben','karangasem','sidemen','tirta gangga','besakih'],key:'region:east'},
                {terms:['west bali','medewi','jembrana','gilimanuk'],key:'region:west'},
                {terms:['nusa penida','lembongan','ceningan','island'],key:'region:nusa'},
                {terms:['uluwatu'],key:'place:uluwatu'},{terms:['jimbaran'],key:'place:jimbaran'},{terms:['nusa dua'],key:'place:nusa-dua'},{terms:['denpasar'],key:'place:denpasar'},
                {terms:['ubud'],key:'place:ubud'},{terms:['rafting','white water'],key:'place:rafting'},{terms:['rice terrace','rice terraces'],key:'place:rice-terraces'},
                {terms:['amed','jemeluk'],key:'place:amed'},{terms:['tulamben','usat liberty'],key:'place:tulamben'},{terms:['tirta gangga'],key:'place:tirta-gangga'},{terms:['taman ujung'],key:'place:taman-ujung'},{terms:['lempuyang'],key:'place:lempuyang'},{terms:['besakih'],key:'place:besakih'},{terms:['candidasa','padangbai'],key:'place:candidasa-padangbai'},{terms:['sidemen'],key:'place:sidemen'},
                {terms:['medewi'],key:'place:medewi'},{terms:['rambut siwi'],key:'place:rambut-siwi'},{terms:['bunut bolong'],key:'place:bunut-bolong'},{terms:['perancak'],key:'place:perancak'},{terms:['gilimanuk'],key:'place:gilimanuk'},{terms:['west bali national park'],key:'place:west-bali-national-park'},
                {terms:['nusa lembongan','mangrove'],key:'place:nusa-lembongan'},{terms:['nusa ceningan','yellow bridge'],key:'place:nusa-ceningan'}
            ];
            const match = destinations.filter(item => item.terms.some(term => q.includes(term))).sort((a,b) => Number(String(b.key || '').startsWith('place:')) - Number(String(a.key || '').startsWith('place:')))[0];
            if (match) { if (match.articleId) navigateTo('blog-read', match.articleId); else navigateTo('discovery', match.key); return; }
            navigateTo('packages');
            setTimeout(() => {
                const target = document.getElementById('packageSearchInput');
                if (target) { target.value = query; filterPackageCatalog(query); }
            }, 0);
        }

        function quickFilterSearch(cat) {
            if (cat === 'driver') {
                window.location.href = './transport-service.html';
                return;
            }
            const routes = { water: 'region:nusa', temple: 'region:east', atv: 'region:central' };
            const route = routes[cat];
            if (route) {
                window.packageCatalogQuery = '';
                filterByCategory('all');
                navigateTo('discovery', route);
                return;
            }
            filterByCategory(cat);
            window.packageCatalogQuery = '';
            navigateTo('packages');
        }

        function updateBadges() {
            const cartCount = cartState.reduce((sum, i) => sum + i.quantity, 0);
            const cartTotal = cartState.reduce((sum, i) => sum + (i.unitPriceIDR * i.quantity), 0);
            const curr = CURRENCY_RATES[currentCurrency];

            const cartCountBadge = document.getElementById('cartCountBadge');
            const mobileCartBadge = document.getElementById('mobileCartBadge');
            const cartHeaderSubtotal = document.getElementById('cartHeaderSubtotal');
            const wishlistCountBadge = document.getElementById('wishlistCountBadge');
            if (cartCountBadge) cartCountBadge.innerText = cartCount;
            if (mobileCartBadge) mobileCartBadge.innerText = cartCount;
            if (cartHeaderSubtotal) cartHeaderSubtotal.innerText = curr.format(cartTotal);
            if (wishlistCountBadge) wishlistCountBadge.innerText = wishlistState.length;
        }

        function showToast(msg) {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = 'bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 pointer-events-auto transition-all transform translate-y-2 opacity-0';
            toast.innerHTML = `<i class="fas fa-info-circle text-bali-orange"></i> ${msg}`;
            
            container.appendChild(toast);
            setTimeout(() => {
                toast.classList.remove('translate-y-2', 'opacity-0');
            }, 10);

            setTimeout(() => {
                toast.classList.add('opacity-0');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        function initHomeInteractivity() {
            // Keep the announcement useful and honest; do not display a fabricated sale countdown.
            const timerElem = document.getElementById('countdownTimer');
            if (timerElem) timerElem.textContent = 'Plan your Bali trip';
        }

        /* INITIAL APP LAUNCH
           Render as soon as the HTML is parsed. window.onload waits for every
           image/font/external resource, making the header and footer appear
           before the main view on slower mobile connections. */
        function readRouteFromUrl() {
            const path = window.location.pathname.replace(/\/+$/, '');
            if (path.endsWith('/about-us.html')) return { view: 'about', params: null };
            if (path.endsWith('/paket-wisata-bali-4-hari-3-malam.html') || path.endsWith('/paket-wisata-bali-4-hari-3-malam') || path.endsWith('/tour-4-hari-3-malam')) return { view: 'package-4-hari-3-malam', params: null };
            const query = new URLSearchParams(window.location.search);
            if (query.get('preview') === 'dolphin-tour') return { view: 'detail', params: 'dolphin-tour-preview' };
            const requestedTour = query.get('tour');
            if (requestedTour === 'lovina-dolphin-tour') return { view: 'detail', params: requestedTour };
            const view = query.get('page') || 'home';
            const supportedViews = ['home','about','contact','help','help-topic','terms','privacy','partners','service-info','account','packages','package-3-hari-2-malam','package-4-hari-3-malam','package-5-hari-4-malam','package-6-hari-5-malam','package-7-hari-6-malam','package-8-hari-7-malam','package-9-hari-8-malam','package-10-hari-9-malam','destinations','discovery','detail','blog','blog-read','cart','checkout','image-credits','not-found'];
            return {
                view: supportedViews.includes(view) ? view : 'not-found',
                params: query.get('item') || (view === 'discovery' ? 'region:south' : null)
            };
        }
        function startBaliTransApp() {
            const route = readRouteFromUrl();
            navigateTo(route.view, route.params, { replace: true });
        }
        window.addEventListener('popstate', () => {
            const route = readRouteFromUrl();
            navigateTo(route.view, route.params, { history: false });
        });
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startBaliTransApp, { once: true });
        } else {
            startBaliTransApp();
        }
 + (amount * 0.000063).toFixed(2);
                });
            }
            return out;
        }
        // Locale dropdown and page-copy translation helpers.
        function toggleLocaleMenu(event) {
            if (event) event.stopPropagation();
            const menu = document.getElementById('localeMenu');
            const button = document.getElementById('localeButton');
            if (!menu) return;
            const opening = menu.classList.contains('hidden');
            closeHeaderSearch();
            closeMobileMenu();
            menu.classList.toggle('hidden', !opening);
            if (button) button.setAttribute('aria-expanded', String(opening));
        }
        function closeLocaleMenu() {
            const menu = document.getElementById('localeMenu');
            const button = document.getElementById('localeButton');
            if (menu) menu.classList.add('hidden');
            if (button) button.setAttribute('aria-expanded', 'false');
        }
        function syncLocaleSelector() {
            const setting = LOCALE_SETTINGS[currentLanguage] || LOCALE_SETTINGS.id;
            const flag = document.getElementById('localeCurrentFlag');
            const code = document.getElementById('localeCurrentCode');
            if (flag) flag.textContent = setting.flag;
            if (code) code.textContent = setting.code;
            const ids = {id:'localeCheckId',en:'localeCheckEn'};
            Object.entries(ids).forEach(([lang,id]) => {
                const el = document.getElementById(id);
                if (el) el.classList.toggle('hidden', lang !== currentLanguage);
            });
            if (document.documentElement) {
                document.documentElement.lang = setting.lang;
                document.documentElement.dir = setting.dir;
            }
        }
        function applyLanguageCopy(root) {
            const scope = root || document;
            if (!scope || !scope.querySelectorAll) return;
            const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
                acceptNode(node) {
                    if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                    const parent = node.parentElement;
                    if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
                    if (parent.closest('[data-no-translate]')) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            });
            const nodes = [];
            while (walker.nextNode()) nodes.push(walker.currentNode);
            nodes.forEach(node => {
                if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
                node.nodeValue = translateCopy(originalTextNodes.get(node));
            });
            const attributeSelector = '[placeholder],[aria-label],[title],[alt],meta[name="description"][content],input[type="button"][value],input[type="submit"][value],input[type="reset"][value]';
            const attributeElements = [];
            if (scope.nodeType === Node.ELEMENT_NODE && scope.matches && scope.matches(attributeSelector)) attributeElements.push(scope);
            if (scope.querySelectorAll) attributeElements.push(...scope.querySelectorAll(attributeSelector));
            attributeElements.forEach(el => {
                const names = ['placeholder','aria-label','title','alt'];
                if (el.tagName === 'META') names.push('content');
                if (el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type)) names.push('value');
                if (!originalAttributes.has(el)) {
                    const original = {};
                    names.forEach(name => { original[name] = el.getAttribute(name); });
                    originalAttributes.set(el, original);
                }
                const attrs = originalAttributes.get(el);
                names.forEach(name => {
                    if (attrs[name] !== null && attrs[name] !== undefined) el.setAttribute(name, translateCopy(attrs[name]));
                });
            });
        }
        function changeLocale(language) {
            if (!LOCALE_SETTINGS[language]) return;
            currentLanguage = language;
            currentCurrency = LOCALE_SETTINGS[language].currency;
            try {
                localStorage.setItem('baliTransLanguage', language);
                localStorage.setItem('baliTransCurrency', currentCurrency);
            } catch (e) {}
            syncLocaleSelector();
            closeLocaleMenu();
            if (typeof updateLiveChatStatus === 'function') updateLiveChatStatus();

            // Re-render the active route so displayed prices use the selected currency.
            // Keep the same route and scroll position; never send the visitor back home.
            const scrollY = window.scrollY || window.pageYOffset || 0;
            const activeView = currentViewName;
            const activeParams = currentViewParams;
            const savedQty = currentDetailQty;
            const savedDate = document.getElementById('bookingDateInput')?.value || '';
            const savedOption = document.querySelector('input[name="packageOption"]:checked')?.value || '';
            const savedVehicle = document.querySelector('input[name="detailVehicle"]:checked')?.value || '';
            const savedAddons = Array.from(document.querySelectorAll('input[name="detailAddon"]:checked')).map(input => input.value);
            if (activeView === 'checkout') {
                applyLanguageCopy(document);
                if (typeof updateCheckoutPricing === 'function') updateCheckoutPricing();
            } else {
                navigateTo(activeView, activeParams, { history: false, preserveScroll: true, scrollY });
                if (activeView === 'detail') {
                    currentDetailQty = savedQty || 1;
                    const dateInput = document.getElementById('bookingDateInput');
                    if (dateInput) dateInput.value = savedDate;
                    const optionInput = savedOption ? document.querySelector('input[name="packageOption"][value="' + savedOption + '"]') : null;
                    if (optionInput) optionInput.checked = true;
                    if (savedVehicle) {
                        const vehicleInput = document.querySelector('input[name="detailVehicle"][value="' + savedVehicle + '"]');
                        if (vehicleInput && !vehicleInput.disabled) vehicleInput.checked = true;
                    }
                    savedAddons.forEach(id => {
                        const addonInput = document.querySelector('input[name="detailAddon"][value="' + id + '"]');
                        if (addonInput) addonInput.checked = true;
                    });
                    updatePackageOptionDetails();
                    selectLovinaGallery(lovinaGalleryIndex);
                }
                window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
            }
            // Re-translate the entire document after changing language, not just the
            // re-rendered SPA view. This includes the shared announcement bar, desktop
            // navbar, mobile navigation, search controls, and footer outside appContainer.
            applyLanguageCopy(document);
            syncLocaleSelector();
        }
        if (!window.__baliTransLocaleObserver) {
            window.__baliTransLocaleObserver = new MutationObserver(records => {
                if (window.__baliTransTranslating) return;
                window.__baliTransTranslating = true;
                records.forEach(record => {
                    record.addedNodes && record.addedNodes.forEach(node => {
                        if (node.nodeType === Node.ELEMENT_NODE) applyLanguageCopy(node);
                        else if (node.nodeType === Node.TEXT_NODE && node.parentElement && !/^(SCRIPT|STYLE)$/i.test(node.parentElement.tagName)) {
                            if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
                            node.nodeValue = translateCopy(originalTextNodes.get(node));
                        }
                    });
                });
                window.__baliTransTranslating = false;
            });
            document.addEventListener('DOMContentLoaded', () => {
                syncLocaleSelector();
                applyLanguageCopy(document);
                window.__baliTransLocaleObserver.observe(document.body, {childList:true,subtree:true});
            }, {once:true});
        }

        // Presence display: offline by default until a real admin-presence service is connected.
        window.BALI_TRANS_ADMIN_ONLINE = window.BALI_TRANS_ADMIN_ONLINE === true;
        function updateLiveChatStatus() {
            const online = window.BALI_TRANS_ADMIN_ONLINE === true;
            const dot = document.getElementById('topLiveChatDot');
            const state = document.getElementById('topLiveChatState');
            const label = document.getElementById('topLiveChatLabel');
            const badge = document.getElementById('topLiveChatStatus');
            if (dot) dot.className = 'h-2 w-2 rounded-full ' + (online ? 'bg-emerald-400' : 'bg-slate-300');
            if (state) state.textContent = online ? 'Online' : 'Offline';
            if (label) label.textContent = currentLanguage === 'id' ? 'Live Chat' : 'Live Chat';
            if (badge) badge.setAttribute('aria-label', 'Live Chat ' + (online ? 'Online' : 'Offline'));
        }
        function changeLanguage(language) { changeLocale(language); }
        document.addEventListener('DOMContentLoaded',function(){syncLocaleSelector();updateLiveChatStatus();});

        let recentlyViewedState = [];
        try { recentlyViewedState = JSON.parse(localStorage.getItem('baliTransRecentlyViewed') || '[]'); } catch(e) { recentlyViewedState = []; }

        function toggleMobileMenu(event) {
            if (event) event.stopPropagation();
            const panel = document.getElementById('mobileMenuPanel');
            const button = document.getElementById('mobileMenuButton');
            const icon = document.getElementById('mobileMenuIcon');
            if (!panel) return;
            const opening = panel.classList.contains('hidden');
            closeHeaderSearch();
            closeLocaleMenu();
            panel.classList.toggle('hidden', !opening);
            if (button) button.setAttribute('aria-expanded', String(opening));
            if (icon) icon.className = opening ? 'fas fa-xmark text-lg' : 'fas fa-bars text-lg';
            const mobileCount = document.getElementById('mobileWishlistCount');
            if (mobileCount && typeof wishlistState !== 'undefined') mobileCount.textContent = '(' + wishlistState.length + ')';
        }
        function closeMobileMenu() {
            const panel = document.getElementById('mobileMenuPanel');
            const button = document.getElementById('mobileMenuButton');
            const icon = document.getElementById('mobileMenuIcon');
            if (panel) panel.classList.add('hidden');
            if (button) button.setAttribute('aria-expanded', 'false');
            if (icon) icon.className = 'fas fa-bars text-lg';
        }
        function toggleHeaderSearch(event) {
            if (event) event.stopPropagation();
            const panel = document.getElementById('headerSearchPanel');
            const button = document.getElementById('headerSearchButton');
            const icon = document.getElementById('headerSearchIcon');
            if (!panel) return;
            const opening = panel.classList.contains('hidden');
            closeMobileMenu();
            closeLocaleMenu();
            panel.classList.toggle('hidden', !opening);
            if (button) button.setAttribute('aria-expanded', String(opening));
            if (icon) icon.className = opening ? 'fas fa-xmark text-lg' : 'fas fa-search text-lg';
            if (opening) setTimeout(() => document.getElementById('headerSearchInput')?.focus(), 30);
            else {
                const dropdown = document.getElementById('searchResultsDropdown');
                if (dropdown) dropdown.classList.add('hidden');
            }
        }
        function closeHeaderSearch() {
            const panel = document.getElementById('headerSearchPanel');
            const button = document.getElementById('headerSearchButton');
            const icon = document.getElementById('headerSearchIcon');
            if (panel) panel.classList.add('hidden');
            if (button) button.setAttribute('aria-expanded', 'false');
            if (icon) icon.className = 'fas fa-search text-lg';
            const dropdown = document.getElementById('searchResultsDropdown');
            if (dropdown) dropdown.classList.add('hidden');
        }
        document.addEventListener('click', function(event) {
            const menuPanel = document.getElementById('mobileMenuPanel');
            const menuButton = document.getElementById('mobileMenuButton');
            const searchPanel = document.getElementById('headerSearchPanel');
            const searchButton = document.getElementById('headerSearchButton');
            const localeControl = document.getElementById('localeControl');
            if (menuPanel && !menuPanel.contains(event.target) && !menuButton?.contains(event.target)) closeMobileMenu();
            if (searchPanel && !searchPanel.contains(event.target) && !searchButton?.contains(event.target)) closeHeaderSearch();
            if (localeControl && !localeControl.contains(event.target)) closeLocaleMenu();
        });
        function showFooterComingSoon(sectionName) {
            showToast('Bali Trans sedang menjalani upgrade menyeluruh. ' + sectionName + ' akan hadir segera. Untuk bantuan sekarang, silakan hubungi tim kami.');
        }

        function showRegisterPrompt() {
            navigateTo('account');
        }
        function showHelpMenu() {
            navigateTo('help');
        }
        function showRecentlyViewed() {
            let modal = document.getElementById('recentlyViewedModal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'recentlyViewedModal';
                modal.className = 'fixed inset-0 z-[80] bg-slate-950/50 p-4 flex items-center justify-center';
                modal.innerHTML = '<div class="bg-white w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-2xl p-5 shadow-2xl"><div class="flex items-center justify-between mb-4"><h3 class="text-lg font-extrabold text-slate-900">Baru saja dilihat</h3><button onclick="document.getElementById(\'recentlyViewedModal\').remove()" class="w-9 h-9 rounded-full bg-slate-100 text-slate-700" aria-label="Tutup"><i class="fas fa-xmark"></i></button></div><div id="recentlyViewedItems"></div></div>';
                modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
                document.body.appendChild(modal);
            }
            const list = document.getElementById('recentlyViewedItems');
            const items = recentlyViewedState.map(id => (typeof BALI_PACKAGES !== 'undefined' ? BALI_PACKAGES.find(pkg => pkg.id === id) : null)).filter(Boolean);
            list.innerHTML = items.length ? items.map(pkg => '<button class="w-full flex items-center gap-3 text-left p-3 mb-2 rounded-xl border border-slate-100 hover:bg-slate-50" onclick="navigateTo(\'detail\', \'' + pkg.id + '\');document.getElementById(\'recentlyViewedModal\').remove()"><img src="' + pkg.heroImage + '" alt="" loading="lazy" class="w-16 h-16 object-cover rounded-lg"><span><strong class="block text-sm text-slate-900">' + pkg.title + '</strong><small class="text-slate-500">' + (pkg.location || 'Bali') + '</small></span></button>').join('') : '<p class="text-sm text-slate-500 text-center py-8">Aktivitas yang baru dilihat akan muncul di sini.</p>';
        }
        function trackRecentlyViewed(pkg) {
            if (!pkg || !pkg.id) return;
            recentlyViewedState = [pkg.id, ...recentlyViewedState.filter(id => id !== pkg.id)].slice(0, 8);
            try { localStorage.setItem('baliTransRecentlyViewed', JSON.stringify(recentlyViewedState)); } catch(e) {}
        }

        function toggleWishlistModal() {
            const modal = document.getElementById('wishlistModal');
            const list = document.getElementById('wishlistItemsList');

            if (modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
                if (wishlistState.length === 0) {
                    list.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Your wishlist is currently empty.</p>`;
                } else {
                    list.innerHTML = wishlistState.map(pkg => `
                        <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            <div class="flex items-center gap-3">
                                <img src="${pkg.heroImage}" alt="" loading="lazy" class="w-12 h-12 object-cover rounded-xl">
                                <div>
                                    <h5 class="text-xs font-bold text-slate-900 line-clamp-1">${pkg.title}</h5>
                                    <span class="text-[10px] text-slate-400">${pkg.location}</span>
                                </div>
                            </div>
                            <button onclick="navigateTo('detail', '${pkg.id}'); toggleWishlistModal();" class="text-xs font-bold text-bali-orange hover:underline">View</button>
                        </div>
                    `).join('');
                }
            } else {
                modal.classList.add('hidden');
            }
        }

        function selectPaymentMethod(method) {
            selectedPaymentMethod = method;
            document.querySelectorAll('input[name="paymentMethod"]').forEach(input => {
                const label = input.closest('label');
                if (!label) return;
                label.classList.toggle('border-orange-500', input.checked);
                label.classList.toggle('bg-orange-50/50', input.checked);
                label.classList.toggle('border-slate-200', !input.checked);
            });
        }

        function updateCheckoutPricing() {
            const item = cartState[0];
            if (!item) return;
            const guests = item.guestCount || 1;
            const vehicleInput = document.querySelector('input[name="checkoutVehicle"]:checked');
            const vehicle = vehicleInput ? {
                id: vehicleInput.value,
                name: vehicleInput.dataset.vehicleName || vehicleInput.value,
                surcharge: Number(vehicleInput.dataset.surcharge || 0)
            } : {id: guests >= 6 ? 'hiace' : 'avanza', name: guests >= 6 ? 'Toyota HiAce' : 'Toyota Avanza', surcharge: guests >= 6 ? 500000 : 0};
            if (guests >= 6 && vehicle.id !== 'hiace') {
                const hiace = document.querySelector('input[name="checkoutVehicle"][value="hiace"]');
                if (hiace) hiace.checked = true;
                vehicle.id = 'hiace'; vehicle.name = 'Toyota HiAce'; vehicle.surcharge = 500000;
            }
            const addons = Array.from(document.querySelectorAll('input[name="checkoutAddon"]:checked')).map(input => ({
                id: input.value,
                name: input.dataset.label || input.value,
                priceIDR: Number(input.dataset.price || 0),
                priceMode: input.dataset.mode || 'person'
            }));
            const addonsTotal = addons.reduce((sum, addon) => sum + (addon.priceMode === 'person' ? addon.priceIDR * guests : addon.priceIDR), 0);
            const baseTotal = (item.basePricePerPersonIDR || 462500) * guests;
            const total = baseTotal + vehicle.surcharge + addonsTotal;
            item.vehicleId = vehicle.id;
            item.vehicleName = vehicle.name;
            item.vehicleSurchargeIDR = vehicle.surcharge;
            item.addons = addons;
            item.unitPriceIDR = total;
            const curr = CURRENCY_RATES[currentCurrency];
            const totalEl = document.getElementById('checkoutTotalPrice');
            if (totalEl) totalEl.innerText = curr.format(total);
            const extrasEl = document.getElementById('checkoutExtrasTotal');
            if (extrasEl) extrasEl.innerText = curr.format(vehicle.surcharge + addonsTotal);
            updateBadges();
        }

        const BALI_TRANS_WHATSAPP_NUMBER = '628218187917';

        function sendCheckoutToWhatsApp() {
            if (!BALI_TRANS_WHATSAPP_NUMBER) {
                showToast('Nomor WhatsApp Bali Trans belum diatur. Kirim nomornya agar tombol ini bisa diaktifkan.');
                return;
            }
            const item = cartState[0] || {};
            const curr = CURRENCY_RATES[currentCurrency];
            const addons = (item.addons || []).map(addon => {
                const price = addon.priceMode === 'person' ? addon.priceIDR * (item.guestCount || 1) : addon.priceIDR;
                return '- ' + addon.name + ': ' + curr.format(price);
            });
            const total = item.unitPriceIDR * (item.quantity || 1);
            const message = [
                'Halo Bali Trans, saya ingin menanyakan pemesanan:',
                '',
                'Paket: ' + (item.title || 'Lovina Dolphin Tour'),
                'Link halaman paket: https://baguskristiansianturi.github.io/bali-trans/?tour=lovina-dolphin-tour',
                'Tanggal: ' + (item.date || 'Belum dipilih'),
                'Jumlah tamu: ' + (item.guestCount || 1) + ' orang',
                'Kendaraan: ' + (item.vehicleName || 'Toyota Avanza'),
                'Nama: ' + (checkoutGuestDetails.name || '-'),
                'Email: ' + (checkoutGuestDetails.email || '-'),
                'WhatsApp pemesan: ' + (checkoutGuestDetails.phone || '-'),
                'Lokasi penjemputan: ' + (checkoutGuestDetails.hotel || '-'),
                'Tambahan:',
                ...(addons.length ? addons : ['- Tidak ada']),
                '',
                'Perkiraan total: ' + curr.format(total),
                '',
                'Mohon konfirmasi ketersediaan dan rincian pesanan. Terima kasih.'
            ].join('\n');
            window.open('https://wa.me/' + BALI_TRANS_WHATSAPP_NUMBER.replace(/\D/g, '') + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
        }

        function advanceCheckoutStep(step) {
            if (currentCheckoutStep === 1 && step === 2) {
                const name = document.getElementById('guestName')?.value.trim() || '';
                const email = document.getElementById('guestEmail')?.value.trim() || '';
                const phone = document.getElementById('guestPhone')?.value.trim() || '';
                const hotel = document.getElementById('guestHotel')?.value.trim() || '';
                if (!name || !email || !phone || !hotel) {
                    showToast('Lengkapi nama, email, WhatsApp, dan lokasi penjemputan terlebih dahulu.');
                    return;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    showToast('Periksa kembali alamat email Anda.');
                    return;
                }
                checkoutGuestDetails = {name, email, phone, hotel};
            }
            currentCheckoutStep = step;
            const container = document.getElementById('checkoutStepContainer');
            const grandTotal = cartState.reduce((sum, item) => sum + (item.unitPriceIDR * item.quantity), 0);
            if (container) container.innerHTML = renderCheckoutStepContent(step, grandTotal);
        }

        function handleGlobalSearch(query, targetId) {
            const dropdown = document.getElementById(targetId || 'searchResultsDropdown');
            if (!dropdown) return;
            const rawTerm = String(query || '').trim();
            const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/&/g, ' dan ').replace(/[^a-z0-9]+/g, ' ').trim();
            const compact = value => normalize(value).replace(/\s+/g, '');
            const escapeHtml = value => String(value || '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
            const editDistance = (a, b) => {
                if (a === b) return 0;
                if (!a || !b) return Math.max(a.length, b.length);
                if (Math.abs(a.length - b.length) > 2) return 3;
                let prev = Array.from({length:b.length+1}, (_,i)=>i);
                for (let i=1;i<=a.length;i++) {
                    const row=[i];
                    for(let j=1;j<=b.length;j++) row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
                    prev=row;
                }
                return prev[b.length];
            };
            const term = normalize(rawTerm);
            const queryTokens = term.split(/\s+/).filter(Boolean);
            const scoreItem = item => {
                const hay = normalize([item.title,item.location,item.terms,item.category,item.keywords,item.description].filter(Boolean).join(' '));
                const hayCompact = hay.replace(/\s+/g,'');
                const qCompact = compact(rawTerm);
                if (!term) return 0;
                if (hay === term) return 120;
                if (hay.startsWith(term) || hay.includes(' '+term)) return 110;
                if (qCompact.length >= 4 && hayCompact.includes(qCompact)) return 108;
                let score=0, matched=0;
                const words=hay.split(' ').filter(Boolean);
                for(const token of queryTokens){
                    if(words.some(word=>word===token)){score+=24;matched++;continue;}
                    if(words.some(word=>word.startsWith(token))){score+=19;matched++;continue;}
                    if(token.length>=4 && words.some(word=>Math.min(token.length>=8?2:1,editDistance(token,word))===editDistance(token,word))){score+=12;matched++;continue;}
                    if(token.length>=4 && words.some(word=>word.includes(token))){score+=10;matched++;continue;}
                }
                if(matched===queryTokens.length) score+=18;
                return score;
            };
            const destinations = [
                {title:'North Bali',location:'Lovina · Singaraja · Buleleng',key:'region:north',terms:'north bali bali utara buleleng singaraja'},
                {title:'Private Driver in Bali',location:'Private transport · Flexible itinerary',key:'service:private-driver',terms:'private driver private transport sopir pribadi driver charter'},
                {title:'Full Day Tours in Bali',location:'Day trips · Itinerary planning',key:'duration:full-day',terms:'full day full-day day tour one day seharian tur sehari'},
                {title:'Long Trips Around Bali',location:'Long-distance · North Bali and beyond',key:'duration:long-trip',terms:'long trip long-trip longer journey perjalanan jauh trip panjang'},
                {title:'Lovina Beach & Dolphin Watching',location:'North Bali · Beach, wildlife',key:'place:lovina',terms:'lovina dolphin lumba-lumba north bali buleleng'},
                {title:'Banjar Hot Springs',location:'North Bali · Hot springs',key:'place:banjar-hot-springs',terms:'banjar hot springs air panas'},
                {title:'Brahmavihara-Arama Monastery',location:'North Bali · Culture',key:'place:brahmavihara-arama',terms:'brahmavihara monastery buddhist temple'},
                {title:'Gitgit Waterfall',location:'North Bali · Nature',key:'place:gitgit-waterfall',terms:'gitgit waterfall air terjun'},
                {title:'Munduk Waterfalls & Highlands',location:'North Bali · Highlands',key:'place:munduk',terms:'munduk waterfall highlands trekking'},
                {title:'Wanagiri Twin Lakes Viewpoint',location:'North Bali · Viewpoint',key:'place:wanagiri',terms:'wanagiri twin lakes buyan tamblingan'},
                {title:'Menjangan Island & West Bali National Park',location:'Northwest Bali · Snorkelling, diving',key:'place:menjangan',terms:'menjangan national park snorkelling diving'},
                {title:'Gedong Kirtya Library',location:'Singaraja · Culture & heritage',key:'place:gedong-kirtya',terms:'gedong kirtya singaraja library manuscript'},
                {title:'South Bali',location:'Uluwatu · Jimbaran · Nusa Dua',key:'region:south',terms:'south bali uluwatu jimbaran nusa dua canggu sanur'},
                {title:'Central Bali',location:'Ubud · Kintamani · Bedugul',key:'region:central',terms:'central bali ubud kintamani bedugul'},
                {title:'East Bali',location:'Amed · Tulamben · Karangasem',key:'region:east',terms:'east bali amed tulamben karangasem sidemen tirta gangga besakih'},
                {title:'West Bali',location:'Medewi · Jembrana · Gilimanuk',key:'region:west',terms:'west bali medewi jembrana gilimanuk'},
                {title:'Nusa Islands',location:'Penida · Lembongan · Ceningan',key:'region:nusa',terms:'nusa islands penida lembongan ceningan'},
                {title:'Uluwatu Temple & Coastal Cliffs',location:'South Bali · Temple, coast',key:'place:uluwatu',terms:'uluwatu temple cliffs'},
                {title:'Jimbaran Coast',location:'South Bali · Beach, seafood',key:'place:jimbaran',terms:'jimbaran coast seafood bay'},
                {title:'Nusa Dua Beaches',location:'South Bali · Beach, water activities',key:'place:nusa-dua',terms:'nusa dua beaches watersports'},
                {title:'Denpasar City Sights',location:'South Bali · City, culture',key:'place:denpasar',terms:'denpasar city'},
                {title:'Ubud & Surrounding Villages',location:'Central Bali · Culture, nature',key:'place:ubud',terms:'ubud villages art'},
                {title:'River Rafting',location:'Central Bali · Outdoor activity',key:'place:rafting',terms:'rafting river adventure'},
                {title:'Rice Terraces & Nature Stops',location:'Central Bali · Nature',key:'place:rice-terraces',terms:'rice terraces nature'},
                {title:'Amed & Jemeluk Bay',location:'East Bali · Snorkelling, diving',key:'place:amed',terms:'amed jemeluk bay'},
                {title:'Tulamben & USAT Liberty Wreck',location:'East Bali · Diving',key:'place:tulamben',terms:'tulamben usat liberty wreck'},
                {title:'Tirta Gangga Water Palace',location:'East Bali · Heritage',key:'place:tirta-gangga',terms:'tirta gangga water palace'},
                {title:'Taman Ujung',location:'East Bali · Heritage, gardens',key:'place:taman-ujung',terms:'taman ujung palace'},
                {title:'Lempuyang Temple',location:'East Bali · Temple',key:'place:lempuyang',terms:'lempuyang temple'},
                {title:'Besakih Temple',location:'East Bali · Temple, culture',key:'place:besakih',terms:'besakih temple'},
                {title:'Candidasa & Padangbai',location:'East Bali · Coast, boat connections',key:'place:candidasa-padangbai',terms:'candidasa padangbai harbour'},
                {title:'Sidemen Valley',location:'East Bali · Countryside',key:'place:sidemen',terms:'sidemen valley'},
                {title:'Medewi Surf Coast',location:'West Bali · Surf',key:'place:medewi',terms:'medewi surf'},
                {title:'Rambut Siwi Temple',location:'West Bali · Temple',key:'place:rambut-siwi',terms:'rambut siwi temple'},
                {title:'Bunut Bolong Tree Tunnel',location:'West Bali · Nature, culture',key:'place:bunut-bolong',terms:'bunut bolong tree tunnel'},
                {title:'Perancak Fishing Village',location:'West Bali · Coastal village',key:'place:perancak',terms:'perancak fishing village'},
                {title:'Gilimanuk Bay',location:'West Bali · Coast, ferry gateway',key:'place:gilimanuk',terms:'gilimanuk bay ferry'},
                {title:'West Bali National Park',location:'West Bali · Nature, wildlife',key:'place:west-bali-national-park',terms:'west bali national park'},
                {title:'Nusa Lembongan & Mangrove Forest',location:'Nusa Lembongan · Island, nature',key:'place:nusa-lembongan',terms:'nusa lembongan mangrove'},
                {title:'Nusa Ceningan & Yellow Bridge',location:'Nusa Ceningan · Island',key:'place:nusa-ceningan',terms:'nusa ceningan yellow bridge'},
                {title:'Nusa Islands Snorkelling & Diving',location:'Nusa Islands · Marine activities',key:'place:island-snorkelling-diving',terms:'nusa snorkelling diving'}
            ];
            if (typeof BALI_ADDITIONAL_DESTINATIONS !== 'undefined' && Array.isArray(BALI_ADDITIONAL_DESTINATIONS)) {
                BALI_ADDITIONAL_DESTINATIONS.forEach(d => destinations.push({
                    title:d.title,location:d.area+' · '+d.type,key:'place:'+d.slug,
                    terms:[d.title,d.area,d.type,d.regionLabel,d.regionSlug,d.summary,...(d.highlights||[])].filter(Boolean).join(' '),
                    url:'/bali-trans/index.html?page=destinations'
                }));
            }
            const articles = (typeof BALI_BLOGS !== 'undefined' ? BALI_BLOGS : []).filter(b => b.publicationStatus === 'PUBLISHED').map(b => ({
                title:b.title,location:'Artikel · Blog Bali Trans · '+(b.category||'Panduan'),category:b.category,
                terms:[b.title,b.category,b.keywords,b.snippet].filter(Boolean).join(' '),
                image:b.image||'',url:b.url||('/bali-trans/blog/'+encodeURIComponent(b.id)+'/')
            }));
            const categories = [
                {title:'Blog Bali Trans',location:'Semua artikel dan panduan perjalanan',terms:'blog artikel articles journal cerita panduan',url:'/bali-trans/blog/'},
                {title:'Kategori: Pantai',location:'Artikel pantai dan pesisir Bali',terms:'pantai beach pesisir sunset surfing',url:'/bali-trans/blog/?kategori=pantai'},
                {title:'Kategori: Destinasi',location:'Panduan tempat wisata di Bali',terms:'destinasi destination tempat wisata atraksi',url:'/bali-trans/blog/?kategori=destinasi'},
                {title:'Kategori: Tips & Panduan',location:'Tips perjalanan dan persiapan liburan',terms:'tips panduan persiapan itinerary travel',url:'/bali-trans/blog/?kategori=tips'},
                {title:'Kategori: Cerita',location:'Cerita dan inspirasi perjalanan',terms:'cerita inspirasi kisah travel',url:'/bali-trans/blog/?kategori=cerita'}
            ];
            const services = [
                {title:'Rental Mobil Bali',location:'Sewa mobil untuk perjalanan di Bali',terms:'rental mobil sewa mobil car rental rent car kendaraan mobil',url:'./sewa-mobil-bali.html'},
                {title:'Private Transport Bali',location:'Kendaraan pribadi dengan supir',terms:'private transport transport supir driver charter mobil',url:'./private-tour-bali.html'},
                {title:'Paket Tour Bali',location:'Paket perjalanan dan itinerary privat',terms:'paket tour wisata tur perjalanan itinerary private tour',url:'./paket-wisata-bali.html'},
                {title:'Aktivitas & Tiket Atraksi',location:'Watersport, petualangan dan tiket wisata',terms:'aktivitas activities adventure watersport tiket atraksi',url:'./bali-adventure-activities.html'}
            ];
            const packages = (typeof BALI_PACKAGES !== 'undefined' ? BALI_PACKAGES : []).map(p => {
                const itineraryTerms=(p.itinerary||[]).flatMap(stop=>[stop.title,stop.desc,stop.time]);
                const optionTerms=(p.options||[]).flatMap(option=>[option.name,option.desc,...(option.includes||[]),...(option.excludes||[])]);
                return {
                    title:p.title,location:p.location||p.categoryName||'Paket Tour Bali',
                    terms:[p.title,p.location,p.categoryName,p.category,...(p.highlights||[]),...itineraryTerms,...optionTerms].filter(Boolean).join(' '),
                    action:"navigateTo('detail','"+String(p.id).replace(/[^a-zA-Z0-9_-]/g,'')+"'); closeHeaderSearch();"
                };
            });
            const destinationsAsItems = destinations.map(d => ({
                title:d.title,location:d.location||'Destinasi Bali',terms:d.terms||d.title,
                action:d.url ? "window.location.href='"+d.url+"'" : "navigateTo('discovery','"+String(d.key||'').replace(/[^a-zA-Z0-9:_-]/g,'')+"'); closeHeaderSearch();"
            }));
            const articleItems = articles.map(b => ({...b,action:"window.location.href='"+b.url+"'"}));
            const categoryItems = categories.map(c => ({...c,action:"window.location.href='"+c.url+"'"}));
            const serviceItems = services.map(s => ({...s,action:"window.location.href='"+s.url+"'"}));
            const allItems = [...articleItems,...categoryItems,...packages,...serviceItems,...destinationsAsItems];
            let results;
            if (!term) {
                const preferred = ['Pantai Kuta Bali: Informasi Wisata, Aktivitas, dan Tips Berkunjung','Paket Tour Bali','Rental Mobil Bali','Ubud','Blog Bali Trans'];
                results = preferred.map(name => allItems.find(item => item.title===name || item.title.startsWith(name))).filter(Boolean);
            } else {
                results = allItems.map(item => ({item,score:scoreItem(item)})).filter(x=>x.score>0)
                    .sort((a,b)=>b.score-a.score).slice(0,10).map(x=>x.item);
            }
            dropdown.classList.remove('hidden');
            if (results.length) {
                dropdown.innerHTML = results.slice(0,10).map(item => `<button type="button" onclick="${item.action}" class="w-full text-left p-2.5 hover:bg-slate-50 rounded-xl cursor-pointer flex items-center gap-3">${item.image ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy" class="w-10 h-10 object-cover rounded-lg">` : '<span class="w-10 h-10 shrink-0 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center"><i class="fas fa-map-marker-alt"></i></span>'}<span class="min-w-0"><span class="block text-xs font-extrabold text-slate-900 line-clamp-1">${escapeHtml(item.title)}</span><span class="block text-[10px] text-slate-500">${escapeHtml(item.location||'Jelajahi Bali Trans')}</span></span></button>`).join('');
            } else {
                dropdown.innerHTML = `<div class="p-3 text-xs text-slate-500 text-center">Belum ada hasil untuk “${escapeHtml(rawTerm)}”. Coba kata kunci lain.</div>`;
            }
        }

        function executeHeroSearch() {
            const input = document.getElementById('heroSearchInput');
            const query = String(input?.value || '').trim();
            filterByCategory('all');
            window.packageCatalogQuery = query;
            if (!query) { navigateTo('packages'); return; }
            const q = query.toLocaleLowerCase();
            const destinations = [
                {terms:['lovina','dolphin','lumba-lumba','north bali','buleleng'],key:'place:lovina'},
                {terms:['banjar hot spring','air panas banjar'],key:'place:banjar-hot-springs'},
                {terms:['brahmavihara','monastery'],key:'place:brahmavihara-arama'},
                {terms:['gitgit','waterfall'],key:'place:gitgit-waterfall'},
                {terms:['munduk','highlands'],key:'place:munduk'},
                {terms:['wanagiri','twin lakes','buyan','tamblingan'],key:'place:wanagiri'},
                {terms:['menjangan','west bali national park'],key:'place:menjangan'},
                {terms:['gedong kirtya','singaraja'],key:'place:gedong-kirtya'},
                {terms:['south bali','uluwatu','jimbaran','nusa dua','canggu','sanur'],key:'region:south'},
                {terms:['central bali','ubud','kintamani','bedugul'],key:'region:central'},
                {terms:['east bali','amed','tulamben','karangasem','sidemen','tirta gangga','besakih'],key:'region:east'},
                {terms:['west bali','medewi','jembrana','gilimanuk'],key:'region:west'},
                {terms:['nusa penida','lembongan','ceningan','island'],key:'region:nusa'},
                {terms:['uluwatu'],key:'place:uluwatu'},{terms:['jimbaran'],key:'place:jimbaran'},{terms:['nusa dua'],key:'place:nusa-dua'},{terms:['denpasar'],key:'place:denpasar'},
                {terms:['ubud'],key:'place:ubud'},{terms:['rafting','white water'],key:'place:rafting'},{terms:['rice terrace','rice terraces'],key:'place:rice-terraces'},
                {terms:['amed','jemeluk'],key:'place:amed'},{terms:['tulamben','usat liberty'],key:'place:tulamben'},{terms:['tirta gangga'],key:'place:tirta-gangga'},{terms:['taman ujung'],key:'place:taman-ujung'},{terms:['lempuyang'],key:'place:lempuyang'},{terms:['besakih'],key:'place:besakih'},{terms:['candidasa','padangbai'],key:'place:candidasa-padangbai'},{terms:['sidemen'],key:'place:sidemen'},
                {terms:['medewi'],key:'place:medewi'},{terms:['rambut siwi'],key:'place:rambut-siwi'},{terms:['bunut bolong'],key:'place:bunut-bolong'},{terms:['perancak'],key:'place:perancak'},{terms:['gilimanuk'],key:'place:gilimanuk'},{terms:['west bali national park'],key:'place:west-bali-national-park'},
                {terms:['nusa lembongan','mangrove'],key:'place:nusa-lembongan'},{terms:['nusa ceningan','yellow bridge'],key:'place:nusa-ceningan'}
            ];
            const match = destinations.filter(item => item.terms.some(term => q.includes(term))).sort((a,b) => Number(String(b.key || '').startsWith('place:')) - Number(String(a.key || '').startsWith('place:')))[0];
            if (match) { if (match.articleId) navigateTo('blog-read', match.articleId); else navigateTo('discovery', match.key); return; }
            navigateTo('packages');
            setTimeout(() => {
                const target = document.getElementById('packageSearchInput');
                if (target) { target.value = query; filterPackageCatalog(query); }
            }, 0);
        }

        function quickFilterSearch(cat) {
            if (cat === 'driver') {
                window.location.href = './transport-service.html';
                return;
            }
            const routes = { water: 'region:nusa', temple: 'region:east', atv: 'region:central' };
            const route = routes[cat];
            if (route) {
                window.packageCatalogQuery = '';
                filterByCategory('all');
                navigateTo('discovery', route);
                return;
            }
            filterByCategory(cat);
            window.packageCatalogQuery = '';
            navigateTo('packages');
        }

        function updateBadges() {
            const cartCount = cartState.reduce((sum, i) => sum + i.quantity, 0);
            const cartTotal = cartState.reduce((sum, i) => sum + (i.unitPriceIDR * i.quantity), 0);
            const curr = CURRENCY_RATES[currentCurrency];

            const cartCountBadge = document.getElementById('cartCountBadge');
            const mobileCartBadge = document.getElementById('mobileCartBadge');
            const cartHeaderSubtotal = document.getElementById('cartHeaderSubtotal');
            const wishlistCountBadge = document.getElementById('wishlistCountBadge');
            if (cartCountBadge) cartCountBadge.innerText = cartCount;
            if (mobileCartBadge) mobileCartBadge.innerText = cartCount;
            if (cartHeaderSubtotal) cartHeaderSubtotal.innerText = curr.format(cartTotal);
            if (wishlistCountBadge) wishlistCountBadge.innerText = wishlistState.length;
        }

        function showToast(msg) {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = 'bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 pointer-events-auto transition-all transform translate-y-2 opacity-0';
            toast.innerHTML = `<i class="fas fa-info-circle text-bali-orange"></i> ${msg}`;
            
            container.appendChild(toast);
            setTimeout(() => {
                toast.classList.remove('translate-y-2', 'opacity-0');
            }, 10);

            setTimeout(() => {
                toast.classList.add('opacity-0');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        function initHomeInteractivity() {
            // Keep the announcement useful and honest; do not display a fabricated sale countdown.
            const timerElem = document.getElementById('countdownTimer');
            if (timerElem) timerElem.textContent = 'Plan your Bali trip';
        }

        /* INITIAL APP LAUNCH
           Render as soon as the HTML is parsed. window.onload waits for every
           image/font/external resource, making the header and footer appear
           before the main view on slower mobile connections. */
        function readRouteFromUrl() {
            const path = window.location.pathname.replace(/\/+$/, '');
            if (path.endsWith('/about-us.html')) return { view: 'about', params: null };
            if (path.endsWith('/paket-wisata-bali-4-hari-3-malam.html') || path.endsWith('/paket-wisata-bali-4-hari-3-malam') || path.endsWith('/tour-4-hari-3-malam')) return { view: 'package-4-hari-3-malam', params: null };
            const query = new URLSearchParams(window.location.search);
            if (query.get('preview') === 'dolphin-tour') return { view: 'detail', params: 'dolphin-tour-preview' };
            const requestedTour = query.get('tour');
            if (requestedTour === 'lovina-dolphin-tour') return { view: 'detail', params: requestedTour };
            const view = query.get('page') || 'home';
            const supportedViews = ['home','about','contact','help','help-topic','terms','privacy','partners','service-info','account','packages','package-3-hari-2-malam','package-4-hari-3-malam','package-5-hari-4-malam','package-6-hari-5-malam','package-7-hari-6-malam','package-8-hari-7-malam','package-9-hari-8-malam','package-10-hari-9-malam','destinations','discovery','detail','blog','blog-read','cart','checkout','image-credits','not-found'];
            return {
                view: supportedViews.includes(view) ? view : 'not-found',
                params: query.get('item') || (view === 'discovery' ? 'region:south' : null)
            };
        }
        function startBaliTransApp() {
            const route = readRouteFromUrl();
            navigateTo(route.view, route.params, { replace: true });
        }
        window.addEventListener('popstate', () => {
            const route = readRouteFromUrl();
            navigateTo(route.view, route.params, { history: false });
        });
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startBaliTransApp, { once: true });
        } else {
            startBaliTransApp();
        }
