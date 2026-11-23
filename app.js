// Curated real prices pulled directly from your 3 CDO Excel files (fallback if store_catalog.js is not loaded)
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

// Build full catalog if store_catalog.js is loaded; otherwise use fallback list
function initializeCatalog() {
    if (typeof rawStoreCatalog !== 'undefined') {
        const expanded = {};
        let idCounter = 1;
        for (const [storeName, items] of Object.entries(rawStoreCatalog)) {
            expanded[storeName] = items.map(([name, price]) => {
                const entry = {
                    id: idCounter++,
                    item: name,
                    price: price,
                    time: sampleTimes[idCounter % sampleTimes.length],
                    user: sampleUsers[idCounter % sampleUsers.length]
                };
                return entry;
            });
        }
        return expanded;
    }
    return fallbackStoreProducts;
}

// Merge any student-logged items saved in localStorage with the spreadsheet catalog
const customLoggedItems = JSON.parse(localStorage.getItem('customLoggedPrices_v2')) || {
    "Puregold": [],
    "Gaisano": [],
    "Savemore Market": []
};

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

// Budget Bar Elements
const maxBudgetInput = document.getElementById('maxBudgetInput');
const remainingBudgetText = document.getElementById('remainingBudgetText');
const budgetProgressFill = document.getElementById('budgetProgressFill');
const spentSummaryText = document.getElementById('spentSummaryText');
const budgetStatusLabel = document.getElementById('budgetStatusLabel');

updateBudgetUI();

function selectStore(storeName) {
    currentStore = storeName;
    const totalCount = (storeProducts[storeName] || []).length;
    selectedStoreLabel.textContent = `📍 ${storeName} (${totalCount.toLocaleString()} items)`;
    
    storeScreen.classList.add('hidden');
    searchScreen.classList.remove('hidden');
    
    searchBox.value = '';
    dropdown.style.display = 'none';
    resultCard.classList.add('hidden');
    logForm.classList.add('hidden');

    renderStoreQuickChips();
    searchBox.focus();
}

function renderStoreQuickChips() {
    const items = storeProducts[currentStore] || [];
    quickChipsContainer.innerHTML = '';

    // Pick 4 recognizable items for quick-tap chips
    const preferredKeywords = ['tuna', 'sardines', 'bread', 'egg', 'rice', 'water', 'coffee', 'nuggets'];
    const chipItems = [];

    for (const kw of preferredKeywords) {
        const found = items.find(i => i.item.toLowerCase().includes(kw) && !chipItems.includes(i));
        if (found) chipItems.push(found);
        if (chipItems.length === 4) break;
    }

    // Fill remaining slots if fewer than 4 matched
    for (const item of items) {
        if (chipItems.length >= 4) break;
        if (!chipItems.includes(item)) chipItems.push(item);
    }

    chipItems.forEach(entry => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        const shortName = entry.item.split('(')[0].trim().slice(0, 22);
        chip.textContent = shortName;
        chip.onclick = () => {
            searchBox.value = entry.item;
            dropdown.style.display = 'none';
            showResultCard(entry);
        };
        quickChipsContainer.appendChild(chip);
    });
}

function goBack() {
    currentStore = "";
    searchScreen.classList.add('hidden');
    storeScreen.classList.remove('hidden');
}

searchBox.addEventListener('input', function() {
    const query = searchBox.value.toLowerCase().trim();
    if (query.length === 0) {
        dropdown.style.display = 'none';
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

function renderDropdown(matches) {
    dropdown.innerHTML = '';
    if (matches.length === 0) {
        dropdown.innerHTML = `<div class="dropdown-item" style="color:#888; cursor:default;">No logged prices yet in ${currentStore}. Log it below!</div>`;
        dropdown.style.display = 'block';
        return;
    }

    // Limit to top 30 results so huge catalogs (4,588 items) render smoothly
    const visibleMatches = matches.slice(0, 30);

    visibleMatches.forEach(match => {
        const div = document.createElement('div');
        div.classList.add('dropdown-item');
        div.innerHTML = `
            <div class="item-name">${match.item}</div>
            <div class="item-details">₱${match.price.toFixed(2)} • <i>logged ${match.time}</i></div>
        `;
        div.addEventListener('click', function() {
            searchBox.value = match.item;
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

function showResultCard(selectedEntry) {
    selectedProduct = selectedEntry;
    document.getElementById('resItemName').textContent = selectedEntry.item;
    document.getElementById('resItemPrice').textContent = `₱${selectedEntry.price.toFixed(2)}`;
    document.getElementById('resItemMeta').textContent = `Logged ${selectedEntry.time} by ${selectedEntry.user || 'a Student'} at ${currentStore}`;

    document.getElementById('addToBasketBtn').onclick = () => addToBasket(selectedEntry);
    resultCard.classList.remove('hidden');
}

/* BASKET & "HARD STOP" BUDGET LOGIC */
function addToBasket(itemObj) {
    basket.push({
        basketId: Date.now() + Math.random(),
        item: itemObj.item,
        price: itemObj.price,
        store: currentStore
    });
    renderBasket();
    updateBudgetUI();
}

function removeFromBasket(basketId) {
    basket = basket.filter(b => b.basketId !== basketId);
    renderBasket();
    updateBudgetUI();
}

function clearBasket() {
    basket = [];
    renderBasket();
    updateBudgetUI();
}

function renderBasket() {
    const basketSection = document.getElementById('basketSection');
    const basketList = document.getElementById('basketList');
    const basketCount = document.getElementById('basketCount');

    if (basket.length === 0) {
        basketSection.classList.add('hidden');
        return;
    }

    basketSection.classList.remove('hidden');
    basketCount.textContent = basket.length;
    basketList.innerHTML = '';

    basket.forEach(entry => {
        const li = document.createElement('li');
        li.className = 'basket-item';
        li.innerHTML = `
            <span>${entry.item}</span>
            <span>
                <strong>₱${entry.price.toFixed(2)}</strong>
                <button class="remove-item-btn" onclick="removeFromBasket(${entry.basketId})">✕</button>
            </span>
        `;
        basketList.appendChild(li);
    });
}

function updateBudgetUI() {
    const maxBudget = parseFloat(maxBudgetInput.value) || 0;
    const totalSpent = basket.reduce((sum, entry) => sum + entry.price, 0);
    const remaining = maxBudget - totalSpent;

    const percentUsed = maxBudget > 0 ? (totalSpent / maxBudget) * 100 : (totalSpent > 0 ? 100 : 0);
    const cappedWidth = Math.min(percentUsed, 100);

    budgetProgressFill.style.width = `${cappedWidth}%`;

    budgetProgressFill.classList.remove('warning', 'danger');
    remainingBudgetText.classList.remove('warning', 'danger');
    budgetStatusLabel.classList.remove('hard-stop-alert');

    if (percentUsed >= 100) {
        budgetProgressFill.classList.add('danger');
        remainingBudgetText.classList.add('danger');
        budgetStatusLabel.classList.add('hard-stop-alert');
        budgetStatusLabel.textContent = "🛑 HARD STOP! Budget Limit Reached";
    } else if (percentUsed >= 80) {
        budgetProgressFill.classList.add('warning');
        remainingBudgetText.classList.add('warning');
        budgetStatusLabel.textContent = "⚠️ Warning: 80%+ of Budget Used";
    } else {
        budgetStatusLabel.textContent = "✅ Within Budget";
    }

    if (remaining < 0) {
        remainingBudgetText.textContent = `-₱${Math.abs(remaining).toFixed(2)}`;
    } else {
        remainingBudgetText.textContent = `₱${remaining.toFixed(2)}`;
    }

    spentSummaryText.textContent = `Spent: ₱${totalSpent.toFixed(2)} (${Math.round(percentUsed)}%)`;
}

function toggleLogForm() {
    logForm.classList.toggle('hidden');
}

function submitNewPrice() {
    const nameInput = document.getElementById('newItemName').value.trim();
    const priceInput = parseFloat(document.getElementById('newItemPrice').value);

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
    localStorage.setItem('customLoggedPrices_v2', JSON.stringify(customLoggedItems));

    selectedStoreLabel.textContent = `📍 ${currentStore} (${storeProducts[currentStore].length.toLocaleString()} items)`;
    document.getElementById('newItemName').value = '';
    document.getElementById('newItemPrice').value = '';
    logForm.classList.add('hidden');
    
    renderStoreQuickChips();
    searchBox.value = newEntry.item;
    showResultCard(newEntry);
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-container')) {
        dropdown.style.display = 'none';
    }
});