const fallbackStoreProducts = {
    "Puregold": [
        { id: 101, item: "Century Tuna Flakes Vegetable in Oil 155g", price: 38.90, time: "2 hours ago", user: "BSIT-2A Student" },
        { id: 102, item: "Lucky Me! Beef Instant Mami Multipack 6 x 55g", price: 54.55, time: "Yesterday", user: "BSCE Student" },
        { id: 103, item: "555 Sardines in Tomato Sauce 155g", price: 22.50, time: "3 hours ago", user: "BSN Student" },
        { id: 104, item: "Mega Sardines in Tomato Sauce Easy Open Can 155g", price: 25.50, time: "1 hour ago", user: "BSIT-2A Student" },
        { id: 105, item: "Argentina Corned Beef 150g", price: 36.50, time: "5 hours ago", user: "BSHM Student" },
        { id: 106, item: "CDO Karne Norte Classic 150g", price: 30.30, time: "4 hours ago", user: "BSCS Student" },
        { id: 107, item: "Gardenia Classic White Bread 600g", price: 93.25, time: "2 hours ago", user: "BSA Student" },
        { id: 108, item: "M.Y. San Skyflakes Crackers Single Packs 10 x 25g", price: 60.60, time: "6 hours ago", user: "BSED Student" },
        { id: 109, item: "Bear Brand Fortified Powdered Milk Drink 8 x 33g", price: 91.20, time: "3 hours ago", user: "BSN Student" },
        { id: 110, item: "Nescafe Classic Instant Coffee 40g", price: 51.75, time: "30 mins ago", user: "BSIT-3A Student" },
        { id: 111, item: "Kopiko Brown Coffee Twin Pack 10 x 40g", price: 137.15, time: "1 day ago", user: "BSBA Student" },
        { id: 112, item: "Nature's Spring Drinking Water Purified 1L", price: 16.00, time: "1 hour ago", user: "BSME Student" },
        { id: 113, item: "Safeguard Pure White Bar Soap 60g", price: 20.75, time: "3 hours ago", user: "BSCS-1B Student" },
        { id: 114, item: "Silver Swan Soy Sauce 1L", price: 59.10, time: "5 hours ago", user: "BSTM Student" },
        { id: 115, item: "Purefoods Chicken Breast Nuggets 200g", price: 115.15, time: "4 hours ago", user: "BSArch Student" }
    ],
    "Gaisano": [
        { id: 201, item: "Fresh Eggs 12 pcs", price: 115.00, time: "2 hours ago", user: "BSIT-2B Student" },
        { id: 202, item: "Regular Milled Rice 5kg", price: 255.00, time: "1 day ago", user: "BSME Student" },
        { id: 203, item: "Well-Milled Rice 5kg", price: 285.00, time: "4 hours ago", user: "BSCE Student" },
        { id: 204, item: "Sardines in Tomato Sauce 155g", price: 28.00, time: "3 hours ago", user: "BSIT-3A Student" },
        { id: 205, item: "Corned Beef 150g", price: 58.00, time: "5 hours ago", user: "BSN Student" },
        { id: 206, item: "Tuna Chunks 180g", price: 65.00, time: "2 hours ago", user: "BSBA Student" },
        { id: 207, item: "Fresh Milk 1L", price: 105.00, time: "6 hours ago", user: "BSHM Student" },
        { id: 208, item: "White Bread 400g", price: 75.00, time: "1 hour ago", user: "BSED Student" },
        { id: 209, item: "Bottled Water 1L", price: 25.00, time: "1 hour ago", user: "BSN Student" },
        { id: 210, item: "Mineral Water 500ml", price: 18.00, time: "30 mins ago", user: "BSCS-1B Student" },
        { id: 211, item: "Instant Coffee 3-in-1 10 sachets", price: 95.00, time: "4 hours ago", user: "BSA Student" },
        { id: 212, item: "Soy Sauce 1L", price: 65.00, time: "4 hours ago", user: "BSED Student" },
        { id: 213, item: "Bath Soap 135g", price: 45.00, time: "3 hours ago", user: "BSIT-1A Student" },
        { id: 214, item: "Laundry Detergent Powder 1kg", price: 115.00, time: "6 hours ago", user: "BSBA Student" },
        { id: 215, item: "Chicken Nuggets 200g", price: 110.00, time: "5 hours ago", user: "BSTM Student" }
    ],
    "Savemore Market": [
        { id: 301, item: "Century Tuna Flakes Junior Caldereta 155g", price: 39.25, time: "2 hours ago", user: "BSIT-2A Student" },
        { id: 302, item: "Lucky Me Pancit Canton Chilimansi (6 x 60g)", price: 73.50, time: "3 hours ago", user: "BSCS-1B Student" },
        { id: 303, item: "555 Sardines in Tomato Sauce 155g", price: 22.50, time: "1 hour ago", user: "BSN Student" },
        { id: 304, item: "Mega Sardines In Tomato Sauce 155g", price: 25.25, time: "4 hours ago", user: "BSA Student" },
        { id: 305, item: "CDO Karne Norte 150g", price: 28.50, time: "3 hours ago", user: "BSN Student" },
        { id: 306, item: "Gardenia Neu Bake White Bread 450g", price: 59.25, time: "4 hours ago", user: "BSArch Student" },
        { id: 307, item: "M.Y. San SkyFlakes Crackers 25g 10pcs", price: 64.50, time: "1 day ago", user: "BSA Student" },
        { id: 308, item: "Sm Bonus Eggs Medium (F) 12 Pieces", price: 94.00, time: "2 hours ago", user: "BSIT-1A Student" },
        { id: 309, item: "Bear Brand Choco 29g 8pcs", price: 101.50, time: "5 hours ago", user: "BSTM Student" },
        { id: 310, item: "Nescafe (3 in 1) Original Twin Pack 5 x 40g", price: 67.75, time: "30 mins ago", user: "BSCE Student" },
        { id: 311, item: "Kopiko Brown 3-in-1 Coffee Mix Twin Pack 53g 5pcs", price: 70.00, time: "5 hours ago", user: "BSHM Student" },
        { id: 312, item: "Nature's Spring Mineral Water 1L", price: 16.50, time: "1 hour ago", user: "BSME Student" },
        { id: 313, item: "SM Bonus Distilled Drinking Water 500ml", price: 8.50, time: "2 hours ago", user: "BSBA Student" },
        { id: 314, item: "Safeguard Soap White Tripid Pack 3 x 115g", price: 149.75, time: "6 hours ago", user: "BSED Student" },
        { id: 315, item: "Silver Swan Soy Sauce 1L", price: 58.50, time: "4 hours ago", user: "BSIT-3A Student" }
    ]
};

const sampleUsers = ["BSIT-2A Student", "BSCS-1B Student", "BSED Student", "BSCE Student", "BSN Student", "BSA Student"];
const sampleTimes = ["30 mins ago", "1 hour ago", "2 hours ago", "3 hours ago", "5 hours ago", "Yesterday"];

function initializeCatalog() {
    if (typeof rawStoreCatalog !== 'undefined') {
        const expanded = {};
        let idCounter = 1;
        for (const [storeName, items] of Object.entries(rawStoreCatalog)) {
            expanded[storeName] = items.map(([name, price]) => ({
                id: idCounter++,
                item: name,
                price: price,
                time: sampleTimes[idCounter % sampleTimes.length],
                user: sampleUsers[idCounter % sampleUsers.length]
            }));
        }
        return expanded;
    }
    return fallbackStoreProducts;
}

let customLoggedItems = { "Puregold": [], "Gaisano": [], "Savemore Market": [] };
try {
    customLoggedItems = JSON.parse(localStorage.getItem('customLoggedPrices_v2')) || customLoggedItems;
} catch (err) {
    console.warn("localStorage unavailable, using session memory only.");
}

const baseCatalog = initializeCatalog();
const storeProducts = {
    "Puregold": [...(customLoggedItems["Puregold"] || []), ...(baseCatalog["Puregold"] || [])],
    "Gaisano": [...(customLoggedItems["Gaisano"] || []), ...(baseCatalog["Gaisano"] || [])],
    "Savemore Market": [...(customLoggedItems["Savemore Market"] || []), ...(baseCatalog["Savemore Market"] || [])]
};

let currentStore = "";
let selectedProduct = null;
let basket = [];

const storeScreen = document.getElementById('storeScreen');
const searchScreen = document.getElementById('searchScreen');
const selectedStoreLabel = document.getElementById('selectedStoreLabel');
const searchBox = document.getElementById('searchBox');
const dropdown = document.getElementById('dropdown');
const resultCard = document.getElementById('resultCard');
const logForm = document.getElementById('logForm');
const quickChipsContainer = document.querySelector('.quick-chips');

const maxBudgetInput = document.getElementById('maxBudgetInput');
const remainingBudgetText = document.getElementById('remainingBudgetText');
const budgetProgressFill = document.getElementById('budgetProgressFill');
const spentSummaryText = document.getElementById('spentSummaryText');
const budgetStatusLabel = document.getElementById('budgetStatusLabel');
const budgetRing = document.getElementById('budgetRing');

function adjustBudget(delta) {
    if (!maxBudgetInput) return;
    const current = parseFloat(maxBudgetInput.value) || 0;
    maxBudgetInput.value = Math.max(0, current + delta);
    updateBudgetUI();
}

function selectStore(storeName) {
    currentStore = storeName;
    const totalCount = (storeProducts[storeName] || []).length;
    if (selectedStoreLabel) {
        selectedStoreLabel.textContent = `📍 ${storeName} (${totalCount.toLocaleString()} items)`;
    }

    if (storeScreen) storeScreen.classList.add('hidden');
    if (searchScreen) searchScreen.classList.remove('hidden');

    if (searchBox) searchBox.value = '';
    if (dropdown) dropdown.style.display = 'none';
    if (resultCard) resultCard.classList.add('hidden');
    if (logForm) logForm.classList.add('hidden');

    renderStoreQuickChips();
    if (searchBox) searchBox.focus();
}

function renderStoreQuickChips() {
    if (!quickChipsContainer) return;
    const items = storeProducts[currentStore] || [];
    quickChipsContainer.innerHTML = '';

    const preferredKeywords = ['tuna', 'sardines', 'bread', 'egg', 'rice', 'water', 'coffee', 'nuggets'];
    const chipItems = [];

    for (const kw of preferredKeywords) {
        const found = items.find(i => i.item.toLowerCase().includes(kw) && !chipItems.includes(i));
        if (found) chipItems.push(found);
        if (chipItems.length === 4) break;
    }

    for (const item of items) {
        if (chipItems.length >= 4) break;
        if (!chipItems.includes(item)) chipItems.push(item);
    }

    chipItems.forEach(entry => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = entry.item.split('(')[0].trim().slice(0, 22);
        chip.onclick = () => {
            if (searchBox) searchBox.value = entry.item;
            if (dropdown) dropdown.style.display = 'none';
            showResultCard(entry);
        };
        quickChipsContainer.appendChild(chip);
    });
}

function goBack() {
    currentStore = "";
    if (searchScreen) searchScreen.classList.add('hidden');
    if (storeScreen) storeScreen.classList.remove('hidden');
}

if (searchBox) {
    searchBox.addEventListener('input', function() {
        const query = searchBox.value.toLowerCase().trim();
        if (query.length === 0) {
            if (dropdown) dropdown.style.display = 'none';
            return;
        }
        const currentList = storeProducts[currentStore] || [];
        const matches = currentList.filter(entry => entry.item.toLowerCase().includes(query));
        renderDropdown(matches);
    });

    searchBox.addEventListener('focus', function() {
        if (searchBox.value.trim() === '') {
            const currentList = storeProducts[currentStore] || [];
            renderDropdown(currentList.slice(0, 25));
        }
    });
}

function renderDropdown(matches) {
    if (!dropdown) return;
    dropdown.innerHTML = '';

    if (matches.length === 0) {
        dropdown.innerHTML = `<div class="dropdown-item" style="color:#888; cursor:default;">No logged prices yet in ${currentStore}. Log it below!</div>`;
        dropdown.style.display = 'block';
        return;
    }

    const visibleMatches = matches.slice(0, 30);
    visibleMatches.forEach(match => {
        const div = document.createElement('div');
        div.classList.add('dropdown-item');
        div.innerHTML = `
            <div class="item-name">${match.item}</div>
            <div class="item-details">₱${match.price.toFixed(2)} • <i>logged ${match.time}</i></div>
        `;
        div.addEventListener('click', function() {
            if (searchBox) searchBox.value = match.item;
            dropdown.style.display = 'none';
            showResultCard(match);
        });
        dropdown.appendChild(div);
    });

    if (matches.length > 30) {
        const moreDiv = document.createElement('div');
        moreDiv.classList.add('dropdown-item');
        moreDiv.style.cssText = 'color:#666; font-size:12px; text-align:center; cursor:default; background:#f8f9fa;';
        moreDiv.textContent = `Showing top 30 of ${matches.length} matches — keep typing to narrow down`;
        dropdown.appendChild(moreDiv);
    }

    dropdown.style.display = 'block';
}

function changeCardQty(delta) {
    const qtyInput = document.getElementById('resItemQty');
    if (!qtyInput) return;
    const current = parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = Math.max(1, current + delta);
}

function showResultCard(selectedEntry) {
    selectedProduct = selectedEntry;
    const nameEl = document.getElementById('resItemName');
    const priceEl = document.getElementById('resItemPrice');
    const metaEl = document.getElementById('resItemMeta');
    const addBtn = document.getElementById('addToBasketBtn');
    const qtyInput = document.getElementById('resItemQty');

    if (nameEl) nameEl.textContent = selectedEntry.item;
    if (priceEl) priceEl.textContent = `₱${selectedEntry.price.toFixed(2)}`;
    if (metaEl) metaEl.textContent = `Logged ${selectedEntry.time} by ${selectedEntry.user || 'a Student'} at ${currentStore}`;
    if (qtyInput) qtyInput.value = 1;
    if (addBtn) {
        addBtn.onclick = () => {
            const qty = qtyInput ? (parseInt(qtyInput.value, 10) || 1) : 1;
            addToBasket(selectedEntry, Math.max(1, qty));
        };
    }
    if (resultCard) resultCard.classList.remove('hidden');
}

function addToBasket(itemObj, quantity = 1) {
    const existing = basket.find(b => b.item === itemObj.item && b.store === currentStore);
    if (existing) {
        existing.qty += quantity;
    } else {
        basket.push({
            basketId: Date.now() + Math.random(),
            item: itemObj.item,
            price: itemObj.price,
            qty: quantity,
            store: currentStore
        });
    }
    renderBasket();
    updateBudgetUI();
}

function updateBasketQty(basketId, newQty) {
    const parsed = parseInt(newQty, 10);
    if (isNaN(parsed) || parsed <= 0) {
        removeFromBasket(basketId);
        return;
    }
    const target = basket.find(b => b.basketId === basketId);
    if (target) {
        target.qty = parsed;
        renderBasket();
        updateBudgetUI();
    }
}

function removeFromBasket(basketId) {
    basket = basket.filter(b => b.basketId !== basketId);
    renderBasket();
    updateBudgetUI();
}

function clearBasket() {
    if (basket.length === 0) return;
    if (!confirm("Are you sure you want to clear all items from your basket?")) return;
    basket = [];
    renderBasket();
    updateBudgetUI();
}

function renderBasket() {
    const basketSection = document.getElementById('basketSection');
    const basketList = document.getElementById('basketList');
    const basketCount = document.getElementById('basketCount');

    if (!basketSection || !basketList) return;

    if (basket.length === 0) {
        basketSection.classList.add('hidden');
        return;
    }

    const totalPieces = basket.reduce((sum, entry) => sum + entry.qty, 0);
    basketSection.classList.remove('hidden');
    if (basketCount) basketCount.textContent = totalPieces;
    basketList.innerHTML = '';

    basket.forEach(entry => {
        const lineTotal = entry.price * entry.qty;
        const li = document.createElement('li');
        li.className = 'basket-item';
        li.innerHTML = `
            <span style="flex: 1; padding-right: 6px;">${entry.item}</span>
            <span style="display: flex; align-items: center; flex-shrink: 0;">
                <span class="basket-qty-control">
                    <button type="button" class="basket-qty-btn" onclick="updateBasketQty(${entry.basketId}, ${entry.qty - 1})">−</button>
                    <input type="number" class="basket-qty-input" value="${entry.qty}" min="1" onchange="updateBasketQty(${entry.basketId}, this.value)">
                    <button type="button" class="basket-qty-btn" onclick="updateBasketQty(${entry.basketId}, ${entry.qty + 1})">+</button>
                </span>
                <strong style="min-width: 62px; text-align: right;">₱${lineTotal.toFixed(2)}</strong>
                <button type="button" class="remove-item-btn" onclick="removeFromBasket(${entry.basketId})">✕</button>
            </span>
        `;
        basketList.appendChild(li);
    });
}

function updateBudgetUI() {
    const maxBudget = maxBudgetInput ? (parseFloat(maxBudgetInput.value) || 0) : 0;
    const totalSpent = basket.reduce((sum, entry) => sum + (entry.price * entry.qty), 0);
    const remaining = maxBudget - totalSpent;

    const percentUsed = maxBudget > 0 ? (totalSpent / maxBudget) * 100 : (totalSpent > 0 ? 100 : 0);
    const cappedWidth = Math.min(percentUsed, 100);

    if (budgetProgressFill) {
        budgetProgressFill.style.width = `${cappedWidth}%`;
        budgetProgressFill.classList.remove('warning', 'danger');
    }
    if (remainingBudgetText) remainingBudgetText.classList.remove('warning', 'danger');
    if (budgetStatusLabel) budgetStatusLabel.classList.remove('hard-stop-alert');

    let ringColor = '#22c55e';
    if (percentUsed >= 100) {
        if (budgetProgressFill) budgetProgressFill.classList.add('danger');
        if (remainingBudgetText) remainingBudgetText.classList.add('danger');
        if (budgetStatusLabel) {
            budgetStatusLabel.classList.add('hard-stop-alert');
            budgetStatusLabel.textContent = "🛑 HARD STOP! Budget Limit Reached";
        }
        ringColor = '#ef4444';
    } else if (percentUsed >= 80) {
        if (budgetProgressFill) budgetProgressFill.classList.add('warning');
        if (remainingBudgetText) remainingBudgetText.classList.add('warning');
        if (budgetStatusLabel) budgetStatusLabel.textContent = "⚠️ Warning: 80%+ of Budget Used";
        ringColor = '#facc15';
    } else if (budgetStatusLabel) {
        budgetStatusLabel.textContent = "✓ Safe Zone";
    }

    if (remainingBudgetText) {
        remainingBudgetText.textContent = remaining < 0
            ? `-₱${Math.abs(remaining).toFixed(2)}`
            : `₱${remaining.toFixed(2)}`;
    }

    if (spentSummaryText) {
        spentSummaryText.textContent = `Spent: ₱${totalSpent.toFixed(2)} (${Math.round(percentUsed)}%)`;
    }

    if (budgetRing) {
        const remainingPct = Math.max(0, Math.min(100, 100 - percentUsed));
        budgetRing.style.background = `conic-gradient(${ringColor} ${remainingPct * 3.6}deg, rgba(255, 255, 255, 0.14) 0deg)`;
    }
}

function toggleLogForm() {
    if (logForm) logForm.classList.toggle('hidden');
}

function submitNewPrice() {
    const nameInputEl = document.getElementById('newItemName');
    const priceInputEl = document.getElementById('newItemPrice');
    const nameInput = nameInputEl ? nameInputEl.value.trim() : '';
    const priceInput = priceInputEl ? parseFloat(priceInputEl.value) : NaN;

    if (!nameInput || isNaN(priceInput) || priceInput <= 0) {
        alert("Please enter a valid item name and price.");
        return;
    }

    const newEntry = {
        id: Date.now(),
        item: nameInput,
        price: priceInput,
        time: "Just now",
        user: "You (Verified Student)"
    };

    if (!storeProducts[currentStore]) storeProducts[currentStore] = [];
    if (!customLoggedItems[currentStore]) customLoggedItems[currentStore] = [];

    storeProducts[currentStore].unshift(newEntry);
    customLoggedItems[currentStore].unshift(newEntry);
    try {
        localStorage.setItem('customLoggedPrices_v2', JSON.stringify(customLoggedItems));
    } catch (err) {
        // Ignore storage quota/permission errors
    }

    if (selectedStoreLabel) {
        selectedStoreLabel.textContent = `📍 ${currentStore} (${storeProducts[currentStore].length.toLocaleString()} items)`;
    }
    if (nameInputEl) nameInputEl.value = '';
    if (priceInputEl) priceInputEl.value = '';
    if (logForm) logForm.classList.add('hidden');

    renderStoreQuickChips();
    if (searchBox) searchBox.value = newEntry.item;
    showResultCard(newEntry);
}

document.addEventListener('click', function(e) {
    if (dropdown && !e.target.closest('.search-container')) {
        dropdown.style.display = 'none';
    }
});

updateBudgetUI();