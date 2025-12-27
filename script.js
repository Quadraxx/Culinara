/**
 * Culinara - Ana Uygulama Mantığı
 * Bu dosya tariflerin render edilmesi, arama fonksiyonu ve modal etkileşimlerini yönetir.
 */

// Global Değişkenler
// Global Değişkenler
let favorites = JSON.parse(localStorage.getItem('culinara_favs')) || [];
let currentCategory = 'all';
let currentCuisine = 'all';
let currentLang = localStorage.getItem('culinara_lang') || 'tr';

const recipeContainer = document.getElementById('recipe-container');
const categoryGrid = document.querySelector('.category-grid');
const categoryFilters = document.getElementById('category-filters');
const cuisineFilters = document.getElementById('cuisine-filters');
const recipeModal = document.getElementById('recipe-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const favCountBadge = document.getElementById('fav-count');

/**
 * Favori Sayacı Güncelleme
 */
function updateFavCount() {
    favCountBadge.textContent = favorites.length;
}

/**
 * Favori Durumunu Değiştirme
 */
function toggleFavorite(e, id) {
    e.stopPropagation();
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
        triggerConfetti(0.1, 0.5); // Sol tarafta kutlama
    } else {
        favorites.splice(index, 1);
    }
    localStorage.setItem('culinara_favs', JSON.stringify(favorites));
    updateFavCount();

    // Aktif kartın ikonunu güncelle
    e.currentTarget.classList.toggle('active');
}

/**
 * Tarif Kartı HTML Şablonu
 */
function createRecipeCard(recipe) {
    const isFav = favorites.includes(recipe.id);
    const content = {
        title: recipe.title[currentLang] || recipe.title.tr || recipe.title,
        desc: recipe.description ? (recipe.description[currentLang] || recipe.description.tr || recipe.description) : "",
        cat: translations[currentLang][recipe.category] || recipe.category
    };

    // Simgeleri Belirle
    let iconsHTML = '';
    if (recipe.temp === 'hot') iconsHTML += `<span class="icon-badge icon-hot" title="Sıcak">🔥</span>`;
    if (recipe.temp === 'cold') iconsHTML += `<span class="icon-badge icon-cold" title="Soğuk">❄️</span>`;
    if (recipe.spicy) iconsHTML += `<span class="icon-badge icon-spicy" title="Acı">🌶️</span>`;
    if (recipe.veg) iconsHTML += `<span class="icon-badge icon-veg" title="Vejetaryen">🌿</span>`;

    return `
        <div class="recipe-card" onclick="openRecipeDetail(${recipe.id})">
            <div class="card-image-wrapper">
                <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(event, ${recipe.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.82-8.82 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
                <img src="${recipe.image}" alt="${content.title}" class="recipe-image" onerror="this.src='https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=400&fit=crop'">
                <div class="category-tag" style="position:absolute; bottom:15px; left:15px; background:rgba(0,0,0,0.6); color:white; padding:4px 12px; border-radius:50px; font-size:0.75rem; backdrop-filter:blur(5px);">${recipe.cuisine}</div>
            </div>
            <div class="card-content">
                <div class="star-rating">
                    <span>★ ${recipe.rating || '4.5'}</span>
                    <span class="reviews-count">(${recipe.reviewsCount || '40'}+)</span>
                </div>
                <span class="badge" style="background: var(--secondary-color); font-size: 0.7rem; margin-bottom: 8px;">${content.cat}</span>
                <h3>${content.title}</h3>
                <div class="status-icons" style="margin-bottom: 15px;">
                    ${iconsHTML}
                </div>
                <div class="card-meta">
                    <span>⏱ ${recipe.time.replace('dk', translations[currentLang].time)}</span>
                    <span>📊 ${translations[currentLang][recipe.difficulty] || recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `;
}

function renderRecipes(filteredRecipes = recipes) {
    if (filteredRecipes.length === 0) {
        recipeContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                <h3>${currentLang === 'tr' ? 'Maalesef eşleşen tarif bulunamadı. 😢' : 'Sorry, no matching recipes found. 😢'}</h3>
                <p>${currentLang === 'tr' ? 'Başka bir arama yapmayı deneyebilirsiniz.' : 'You can try another search.'}</p>
            </div>
        `;
        return;
    }

    recipeContainer.innerHTML = filteredRecipes.map(recipe => createRecipeCard(recipe)).join('');

    // Günün Tarifini Seç (Eğer tüm tarifler listeleniyorsa ve arama yapılmıyorsa)
    if (filteredRecipes.length > 5 && !document.querySelector('.hero-search input').value) {
        const cards = document.querySelectorAll('.recipe-card');
        const randomIndex = Math.floor(Math.random() * cards.length);
        cards[randomIndex].classList.add('recipe-of-day');
    }

    // Animasyonları tetikle
    setTimeout(applyRevealAnimation, 100);
}

function applyRevealAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.recipe-card').forEach(card => {
        observer.observe(card);

        // Platinum 3D Tilt Logic
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `translateY(0) rotateX(0) rotateY(0)`;
        });
    });
}

function filterRecipesByMood(mood) {
    let filtered = recipes;
    if (mood === "Sağlıklı") filtered = recipes.filter(r => r.tags && (r.tags.includes("Sağlıklı") || r.veg));
    if (mood === "Hızlı") filtered = recipes.filter(r => parseInt(r.time) <= 30);
    if (mood === "Doyurucu") filtered = recipes.filter(r => !r.veg || (r.tags && r.tags.includes("Etli")));
    if (mood === "Tatlı") filtered = recipes.filter(r => r.category === "Tatlı");

    renderRecipes(filtered);
    window.scrollTo({ top: document.getElementById('recipes').offsetTop - 100, behavior: 'smooth' });
}

/**
 * Filtreleri ve Kategorileri Render Etme
 */
/**
 * Filtreleri ve Kategorileri Render Etme
 */
function renderCategories() {
    const t = translations[currentLang];

    // Kategori Kartları (Sadece görsel ana kategoriler)
    categoryGrid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="applyFilters('${cat.name}', 'all')" style="background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('${cat.image}'); background-size: cover; background-position: center; height: 180px; border-radius: 20px; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
            <div style="text-align: center;">
                <h3 style="font-size: 1.4rem;">${t[cat.name] || cat.name}</h3>
                <span style="font-size: 0.9rem; opacity: 0.8;">${cat.count} ${currentLang === 'tr' ? 'Tarif' : 'Recipes'}</span>
            </div>
        </div>
    `).join('');

    // Dinamik Kategori Butonları
    const filterHTML = categories.map(cat => `
        <button class="filter-pill ${currentCategory === cat.name ? 'active' : ''}" onclick="applyFilters('${cat.name}', '${currentCuisine}')">${t[cat.name] || cat.name}</button>
    `).join('');

    categoryFilters.innerHTML = `<button class="filter-pill ${currentCategory === 'all' ? 'active' : ''}" onclick="applyFilters('all', '${currentCuisine}')">${t.all_categories}</button>` + filterHTML;

    // Mutfak Butonlarını güncelle
    const cuisineBtns = document.querySelectorAll('#cuisine-filters .filter-pill');
    if (cuisineBtns.length > 0) {
        // Hardcoded update for known buttons to avoid recreating DOM if possible, or just update text
        cuisineBtns[0].textContent = t.all_cuisines;
        cuisineBtns[1].textContent = t.turkish_cuisine;
        cuisineBtns[2].textContent = t.world_cuisine;

        cuisineBtns.forEach(btn => {
            const c = btn.getAttribute('data-cuisine');
            btn.onclick = () => applyFilters(currentCategory, c);
            btn.className = `filter-pill ${currentCuisine === c ? 'active' : ''}`;
        });
    }
}

/**
 * Kombine Filtreleme Sistemi
 */
function applyFilters(category, cuisine) {
    currentCategory = category;
    currentCuisine = cuisine;

    renderCategories(); // Butonların aktiflik durumunu güncelle

    let filtered = recipes.filter(r => {
        const catMatch = category === 'all' || r.category === category || (category === 'Ana Yemekler' && r.category === 'Ana Yemek');
        const cuiMatch = cuisine === 'all' || r.cuisine === cuisine;
        return catMatch && cuiMatch;
    });

    // Başlık güncelleme
    const t = translations[currentLang];
    let title = currentLang === 'tr' ? "Tüm Tarifler" : "All Recipes";
    if (category !== 'all' && cuisine !== 'all') title = `${t[cuisine] || cuisine} ${currentLang === 'tr' ? 'Mutfağı' : 'Cuisine'}: ${t[category] || category}`;
    else if (category !== 'all') title = `${t[category] || category} ${currentLang === 'tr' ? 'Tarifleri' : 'Recipes'}`;
    else if (cuisine !== 'all') title = `${t[cuisine] || cuisine} ${currentLang === 'tr' ? 'Mutfağı' : 'Cuisine'}`;

    document.getElementById('recipes-title').textContent = title;
    document.getElementById('recipes-desc').textContent = ``; // Açıklamayı temizle
    renderRecipes(filtered);
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Favorileri Filtreleme
 */
function showFavorites() {
    const t = translations[currentLang];
    const filtered = recipes.filter(r => favorites.includes(r.id));
    document.getElementById('recipes-title').textContent = t.favorites_title;
    document.getElementById('recipes-desc').textContent = `${favorites.length} ${currentLang === 'tr' ? 'özel seçiminiz.' : 'your special selection.'}`;
    renderRecipes(filtered);
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

// --- Yeni Özellik Değişkenleri ---
let currentServings = 4;
let timerInterval;
let shopList = JSON.parse(localStorage.getItem('culinara_shop')) || [];

/**
 * Porsiyon Güncelleme
 */
function updatePortion(change, baseIngredients) {
    currentServings += change;
    if (currentServings < 1) currentServings = 1;
    if (currentServings > 20) currentServings = 20;

    const t = translations[currentLang];
    document.getElementById('servings-count').innerText = `${currentServings} ${t.persons || (currentLang === 'tr' ? 'Kişilik' : 'Persons')}`;

    const ingredientsList = document.getElementById('modal-ingredients');
    ingredientsList.innerHTML = baseIngredients.map(ing => {
        const match = ing.match(/(\d+(?:\.\d+)?)\s*(.*)/);
        if (match) {
            const amount = parseFloat(match[1]);
            const unit = match[2];
            const newAmount = ((amount / 4) * currentServings).toFixed(match[1].includes('.') ? 1 : 0);
            return `
                <li class="ing-item" onclick="this.classList.toggle('checked')">
                    <span class="ing-checkbox"></span>
                    <span>${newAmount}${unit}</span>
                </li>
            `;
        }
        return `
            <li class="ing-item" onclick="this.classList.toggle('checked')">
                <span class="ing-checkbox"></span>
                <span>${ing}</span>
            </li>
        `;
    }).join('');
}

/**
 * Mutfak Zamanlayıcısı
 */
function controlTimer(action) {
    const display = document.getElementById('timer-display');
    const startBtn = document.querySelector('.timer-btn.start');

    if (action === 'start') {
        if (timerInterval) return;
        let [m, s] = display.textContent.split(':').map(Number);
        let totalSeconds = m * 60 + s;

        if (totalSeconds <= 0) return;

        timerInterval = setInterval(() => {
            totalSeconds--;
            const mins = Math.floor(totalSeconds / 60);
            const secs = totalSeconds % 60;
            display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

            if (totalSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                alert(translations[currentLang].timer_alert);
                display.textContent = "15:00";
            }
        }, 1000);
        startBtn.disabled = true;
    } else if (action === 'stop') {
        clearInterval(timerInterval);
        timerInterval = null;
        startBtn.disabled = false;
    } else if (action === 'reset') {
        clearInterval(timerInterval);
        timerInterval = null;
        display.textContent = "15:00";
        startBtn.disabled = false;
    }
}

/**
 * Alışveriş Listesi İşlemleri
 */
function toggleShop() {
    document.getElementById('shop-sidebar').classList.toggle('active');
    renderShopList();
}

function addToShop(ingredients) {
    ingredients.forEach(ing => {
        if (!shopList.includes(ing)) {
            shopList.push(ing);
        }
    });
    localStorage.setItem('culinara_shop', JSON.stringify(shopList));
    triggerConfetti(0.9, 0.5); // Sağ tarafta kutlama
    renderShopList();
}

function removeFromShop(index) {
    shopList.splice(index, 1);
    localStorage.setItem('culinara_shop', JSON.stringify(shopList));
    renderShopList();
}

function renderShopList() {
    const list = document.getElementById('shop-list');
    if (shopList.length === 0) {
        list.innerHTML = `<li style="text-align:center; padding: 20px; color: var(--light-text);">${translations[currentLang].favorites_empty}</li>`;
        return;
    }
    list.innerHTML = shopList.map((item, index) => `
        <li class="shop-item">
            <span>${item}</span>
            <span class="remove-item" onclick="removeFromShop(${index})">&times;</span>
        </li>
    `).join('');
}

/**
 * Tarif Detay Modalı Açma
 */
function openRecipeDetail(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    currentServings = 4; // Her açılışta sıfırla
    if (window.updateUserStats) window.updateUserStats('view');

    // Dynamic Content Resolution
    const content = {
        title: recipe.title[currentLang] || recipe.title.tr || recipe.title,
        desc: recipe.description ? (recipe.description[currentLang] || recipe.description.tr || recipe.description) : "",
        cat: translations[currentLang][recipe.category] || recipe.category,
        ingredients: recipe.ingredients[currentLang] || recipe.ingredients.tr || recipe.ingredients,
        instructions: recipe.instructions[currentLang] || recipe.instructions.tr || recipe.instructions
    };

    const nutrition = recipe.nutrition || { calories: '?', protein: '?', carbs: '?', fat: '?' };

    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${recipe.image}" alt="${content.title}" class="modal-hero-image" onerror="this.src='https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=400&fit=crop'">
            <div class="modal-title-area">
                <span class="badge">${recipe.cuisine} Mutfağı • ${content.cat}</span>
                <h1>${content.title}</h1>
                <div class="rating-display" style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                    <div class="star-rating" style="font-size:1.2rem;">★ ${recipe.rating || '4.5'}</div>
                </div>
                <p>${content.desc}</p>
                
                <div class="nutrition-bars">
                    <div class="nutrition-item">
                        <span class="nutrition-label">Kalori</span>
                        <span class="nutrition-value">${nutrition.calories} kcal</span>
                    </div>
                    <!-- ... other nutrition items ... -->
                </div>
            </div>
        </div>
        <div class="modal-grid">
            <div class="ingredients">
                <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <h3>${translations[currentLang].studio_label_ing || "Malzemeler"}</h3>
                    <div class="portion-selector">
                        <button class="portion-btn" onclick="updatePortion(-1, ${JSON.stringify(content.ingredients).replace(/"/g, '&quot;')})">-</button>
                        <span id="servings-count" style="font-weight:600; min-width: 70px; text-align:center;">4 ${translations[currentLang].persons}</span>
                        <button class="portion-btn" onclick="updatePortion(1, ${JSON.stringify(content.ingredients).replace(/"/g, '&quot;')})">+</button>
                    </div>
                    <button class="timer-btn" style="padding: 5px 10px; font-size: 0.8rem; background: var(--glass-bg);" onclick="window.print()">${translations[currentLang].print}</button>
                </div>
                <ul id="modal-ingredients">
                    ${content.ingredients.map(ing => `
                        <li class="ing-item" onclick="this.classList.toggle('checked')">
                            <span class="ing-checkbox"></span>
                            <span>${ing}</span>
                        </li>
                    `).join('')}
                </ul>
                <button class="add-shop-btn" style="width: 100%; border-radius: 12px;" onclick="addToShop(${JSON.stringify(content.ingredients).replace(/"/g, '&quot;')})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    ${translations[currentLang].add_to_list}
                </button>
                
                <div class="timer-card">
                    <h4 style="margin:0; font-size: 0.9rem; color: var(--light-text);">${translations[currentLang].timer_title}</h4>
                    <div class="timer-display" id="timer-display">15:00</div>
                    <div class="timer-controls">
                        <button class="timer-btn start" onclick="controlTimer('start')">${translations[currentLang].timer_start}</button>
                        <button class="timer-btn stop" onclick="controlTimer('stop')">${translations[currentLang].timer_stop}</button>
                        <button class="timer-btn reset" onclick="controlTimer('reset')">${translations[currentLang].timer_reset}</button>
                    </div>
                </div>
            </div>
            <div class="instructions">
                <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <h3>${translations[currentLang].studio_label_instr || "Hazırlanışı"}</h3>
                    <div class="modes-toggle" style="display:flex; align-items:center; gap:10px;">
                        <button class="voice-btn" onclick="startFocusMode(${recipe.id})" title="Odaklanma Modu">🧘‍♂️</button>
                        <button id="voice-trigger-btn" class="voice-btn" onclick="toggleVoiceMode(${recipe.id})" title="Sesli Mod">🎤</button>
                    </div>
                </div>
                <ol>
                    ${content.instructions.map(step => `<li>${step}</li>`).join('')}
                </ol>
                <div class="social-sharing" style="margin-top:30px; padding-top:20px; border-top:1px solid var(--glass-border);">
                    <p style="font-size:0.8rem; color:var(--light-text); margin-bottom:10px;">${translations[currentLang].share_text}</p>
                    <div style="display:flex; gap:10px; flex-wrap: wrap;">
                        <button class="nav-btn" onclick="window.open('https://api.whatsapp.com/send?text=${encodeURIComponent(content.title + (translations[currentLang].recipe_link_msg || " tarifini mutlaka denemelisin: ") + window.location.href)}')" style="background:#25d366; color:white; border-radius:10px; width:auto; padding:8px 15px;">${translations[currentLang].whatsapp}</button>
                        <button class="nav-btn" onclick="window.open('https://twitter.com/intent/tweet?text=${encodeURIComponent(content.title + (translations[currentLang].recipe_link_tweet || " tarifini Culinara'da buldum! ") + window.location.href)}')" style="background:#1da1f2; color:white; border-radius:10px; width:auto; padding:8px 15px;">${translations[currentLang].twitter}</button>
                        <button class="nav-btn" onclick="copyRecipeLink('${content.title}')" style="background:var(--secondary-color); color:white; border-radius:10px; width:auto; padding:8px 15px;">🔗 ${translations[currentLang].copy_link || "Bağlantıyı Kopyala"}</button>
                        <button class="export-card-btn" onclick="exportRecipeToImage()">${translations[currentLang].download_card}</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    recipeModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

/**
 * Premium: Tarifi Görsel Olarak İndir (Recipe Card Export)
 */
async function exportRecipeToImage() {
    const modalContent = document.querySelector('.modal-content');
    if (!modalContent) return;

    // Geçici olarak kapatılacak butonlar
    const buttonsToHide = modalContent.querySelectorAll('button, .close-modal, .social-sharing');
    buttonsToHide.forEach(btn => btn.style.visibility = 'hidden');

    try {
        const canvas = await html2canvas(modalContent, {
            backgroundColor: '#0f0f10',
            scale: 2, // Yüksek kalite
            logging: false,
            useCORS: true
        });

        const image = canvas.toDataURL("image/png");
        const link = document.createElement('a');
        link.download = `Culinara_${document.querySelector('.modal-title-area h1').innerText}.png`;
        link.href = image;
        link.click();
    } catch (err) {
        console.error("Görsel oluşturulamadı:", err);
        alert("Görsel oluşturulurken bir hata oluştu.");
    } finally {
        buttonsToHide.forEach(btn => btn.style.visibility = 'visible');
    }
}

/**
 * Premium: Bağlantıyı Kopyala
 */
function copyRecipeLink(title) {
    const text = `${title} ${translations[currentLang].recipe_link_msg || "tarifini mutlaka denemelisin: "} ${window.location.href}`;
    navigator.clipboard.writeText(text).then(() => {
        const feedback = document.createElement('div');
        feedback.className = 'copy-feedback';
        feedback.textContent = currentLang === 'tr' ? 'Bağlantı Kopyalandı! ✅' : 'Link Copied! ✅';
        document.body.appendChild(feedback);
        setTimeout(() => feedback.remove(), 2000);
    });
}

// Modalı Kapatma
closeModal.onclick = () => {
    recipeModal.style.display = 'none';
    document.body.style.overflow = 'auto';
};

// Modal dışına tıklayınca kapatma
window.onclick = (event) => {
    if (event.target == recipeModal) {
        recipeModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// Uygulama yüklendiğinde çalışacak ana fonksiyon
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderRecipes();
    updateFavCount();

    // --- Platinum Splash Screen ---
    const splash = document.getElementById('splash-screen');
    setTimeout(() => {
        splash.classList.add('hide');
        setTimeout(() => splash.style.display = 'none', 800);
    }, 2000);

    // --- Premium Özelliklerin Bağlanması ---
    const btt = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) btt.classList.add('show');
        else btt.classList.remove('show');
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Mood Filtreleri
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.dataset.mood;
            filterRecipesByMood(mood);
        });
    });

    // --- Yeni Özelliklerin Bağlanması ---
    document.getElementById('favorites-toggle').addEventListener('click', showFavorites);

    // Navbar kaydırma (scroll) animasyonu
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.top = '10px';
            navbar.style.width = '95%';
            navbar.style.padding = '10px 30px';
        } else {
            navbar.style.top = '20px';
            navbar.style.width = '90%';
            navbar.style.padding = '15px 30px';
        }
    });

    // Tema Değiştirme
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        const theme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('culinara_theme', theme);
    });

    // Varsayılan tema ayarı
    if (localStorage.getItem('culinara_theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }

    // --- Dil Desteği (Language Support) ---
    const langTrBtn = document.getElementById('lang-tr');
    const langEnBtn = document.getElementById('lang-en');

    const updateLanguageUI = () => {
        const t = translations[currentLang];

        // Highlight active button
        if (currentLang === 'tr') {
            langTrBtn.style.color = 'var(--accent-color)';
            langTrBtn.style.opacity = '1';
            langEnBtn.style.color = 'var(--text-color)';
            langEnBtn.style.opacity = '0.7';
        } else {
            langEnBtn.style.color = 'var(--accent-color)';
            langEnBtn.style.opacity = '1';
            langTrBtn.style.color = 'var(--text-color)';
            langTrBtn.style.opacity = '0.7';
        }

        // Static Text Updates
        document.querySelector('.hero-search input').placeholder = t.search_placeholder;
        document.getElementById('main-search-btn').textContent = t.search_btn;
        document.getElementById('menu-generator-btn').textContent = t.menu_wizard;
        document.getElementById('recipes-title').textContent = t.recipes_title;
        document.getElementById('recipes-desc').textContent = t.recipes_desc;

        // Nav Links
        const navLinks = document.querySelectorAll('.nav-links a');
        if (navLinks.length >= 4) {
            navLinks[0].textContent = t.nav_home || 'Home';
            navLinks[1].textContent = t.nav_recipes || 'Recipes';
            navLinks[2].textContent = t.nav_categories || 'Categories';
            navLinks[3].textContent = t.nav_about || 'About';
        }

        const moodBtns = document.querySelectorAll('.mood-btn');
        moodBtns.forEach(btn => {
            const moodKey = btn.getAttribute('data-mood');
            if (t[moodKey]) btn.textContent = t[moodKey];
        });

        // Data Lang Key Updates (Generic)
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (t[key]) {
                el.textContent = t[key];
            }
        });

        // Placeholders
        document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
            const key = el.getAttribute('data-lang-placeholder');
            if (t[key]) {
                el.placeholder = t[key];
            }
        });

        // AI Bot Initial Message Update
        const firstBotMsg = document.querySelector('.ai-message.bot');
        if (firstBotMsg) firstBotMsg.textContent = t.ai_bot_greeting;

        // Re-render components that need translation
        renderCategories();
        renderRecipes(); // Re-render to update cards
        renderPlanner(); // Re-render planner
    };

    langTrBtn.addEventListener('click', () => {
        currentLang = 'tr';
        localStorage.setItem('culinara_lang', currentLang);
        updateLanguageUI();
    });

    langEnBtn.addEventListener('click', () => {
        currentLang = 'en';
        localStorage.setItem('culinara_lang', currentLang);
        updateLanguageUI();
    });

    // Initialize Language
    if (currentLang === 'en') updateLanguageUI();

    // Bülten Formu
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input').value;
        const msg = translations[currentLang].newsletter_success.replace('{email}', email);
        alert(msg);
        e.target.reset();
    });

    // Arama İşlemleri
    const searchInput = document.querySelector('.hero-search input');
    const searchButton = document.getElementById('main-search-btn');

    const handleSearch = () => {
        const query = searchInput.value.toLowerCase();
        const filtered = recipes.filter(r => {
            const trTitle = r.title.tr ? r.title.tr.toLowerCase() : "";
            const enTitle = r.title.en ? r.title.en.toLowerCase() : "";
            const cat = r.category.toLowerCase();
            return trTitle.includes(query) || enTitle.includes(query) || cat.includes(query);
        });
        document.getElementById('recipes-title').textContent = `"${searchInput.value}" ${translations[currentLang].search_results}`;
        renderRecipes(filtered);
        document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
    };

    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // --- Chef AI Logic ---
    const aiToggle = document.getElementById('ai-chat-toggle');
    const aiWindow = document.getElementById('ai-chat-window');
    const closeAi = document.getElementById('close-ai');
    const aiInput = document.getElementById('ai-input');
    const aiSendBtn = document.getElementById('ai-send-btn');
    const aiMessages = document.getElementById('ai-messages');

    aiToggle.addEventListener('click', () => aiWindow.classList.toggle('active'));
    closeAi.addEventListener('click', () => aiWindow.classList.remove('active'));

    const addAiMessage = (text, sender) => {
        const msg = document.createElement('div');
        msg.className = `ai-message ${sender}`;
        msg.textContent = text;
        aiMessages.appendChild(msg);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    };

    const handleAiResponse = () => {
        const query = aiInput.value.trim().toLowerCase();
        if (!query) return;

        addAiMessage(aiInput.value, 'user');
        aiInput.value = '';

        setTimeout(() => {
            const ingredients = query.split(',').map(i => i.trim());
            const matchedRecipes = recipes.filter(r =>
                ingredients.every(ing =>
                    r.ingredients.some(ri => ri.toLowerCase().includes(ing))
                )
            ).slice(0, 3);

            if (matchedRecipes.length > 0) {
                const names = matchedRecipes.map(r => r.title[currentLang] || r.title.tr || r.title).join(', ');
                addAiMessage(`${translations[currentLang].ai_match_found}${names}.`, 'bot');
            } else {
                addAiMessage(translations[currentLang].ai_no_match, 'bot');
            }
        }, 800);
    };

    aiSendBtn.addEventListener('click', handleAiResponse);
    aiInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleAiResponse(); });

    // --- Weekly Planner Logic ---
    const plannerGrid = document.getElementById('planner-grid');
    const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    let planData = JSON.parse(localStorage.getItem('culinara_plan')) || {};

    const renderPlanner = () => {
        const t = translations[currentLang];
        const currentDays = t.days || days;
        plannerGrid.innerHTML = currentDays.map((day, idx) => `
            <div class="planner-day">
                <span class="day-name">${day}</span>
                <div class="planner-slots">
                    <div class="planner-slot ${planData[day] ? 'filled' : ''}" onclick="addToPlanner('${day}')">
                        ${planData[day] ? planData[day] : t.add_recipe}
                    </div>
                </div>
            </div>
        `).join('');
    };

    window.addToPlanner = (day) => {
        const selected = prompt(`${day} için hangi tarifi istersiniz? (Örn: Mantı)`);
        if (selected) {
            planData[day] = selected;
            localStorage.setItem('culinara_plan', JSON.stringify(planData));
            renderPlanner();
        }
    };

    renderPlanner();

    // --- Shopping List Logic (Restored) ---
    const shopToggle = document.getElementById('shop-toggle');
    const closeShop = document.getElementById('close-shop');
    const clearShop = document.getElementById('clear-shop');

    if (shopToggle) shopToggle.addEventListener('click', toggleShop);
    if (closeShop) closeShop.addEventListener('click', toggleShop);
    if (clearShop) clearShop.addEventListener('click', () => {
        if (confirm('Alışveriş listenizi temizlemek istediğinize emin misiniz?')) {
            shopList = [];
            localStorage.setItem('culinara_shop', JSON.stringify(shopList));
            renderShopList();
        }
    });

    document.addEventListener('mousedown', (e) => {
        const sidebar = document.getElementById('shop-sidebar');
        const toggleBtn = document.getElementById('shop-toggle');
        if (sidebar && sidebar.classList.contains('active') && !sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
            toggleShop();
        }
    });

    // --- Voice Cooking Mode Logic ---
    window.toggleVoiceMode = (recipeId) => {
        const recipe = recipes.find(r => r.id === recipeId);
        if (!recipe) return;

        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert("Üzgünüm, tarayıcınız ses tanımayı desteklemiyor.");
            return;
        }

        const btn = document.getElementById('voice-trigger-btn');
        btn.classList.toggle('active');

        if (btn.classList.contains('active')) {
            const synth = window.speechSynthesis;
            const utter = new SpeechSynthesisUtterance("Sesli yemek modu aktif. İlk adım: " + recipe.instructions[0]);
            utter.lang = 'tr-TR';
            synth.speak(utter);
            alert("Sesli mod aktif: 'Sonraki' diyerek ilerleyebilirsiniz (Simüle ediliyor).");
        }
    };

    // --- Gamification Logic ---
    const userStats = JSON.parse(localStorage.getItem('culinara_stats')) || {
        recipesViewed: 0,
        favoritesCount: 0,
        xp: 0,
        level: 'Çırak',
        badges: []
    };

    const badges = [
        { id: 'first_step', name: 'İlk Adım', icon: '🥚', desc: 'İlk tarifini inceledin', trigger: (s) => s.recipesViewed >= 1 },
        { id: 'apprentice', name: 'Meraklı', icon: '👨‍🍳', desc: '5 tarif inceledin', trigger: (s) => s.recipesViewed >= 5 },
        { id: 'collector', name: 'Koleksiyoncu', icon: '⭐', desc: '3 tarifi favoriledin', trigger: (s) => s.favoritesCount >= 3 },
        { id: 'master', name: 'Usta Şef', icon: '👑', desc: '500 XP kazandın', trigger: (s) => s.xp >= 500 }
    ];

    window.updateUserStats = (action) => {
        if (action === 'view') {
            userStats.recipesViewed++;
            userStats.xp += 10;
        } else if (action === 'favorite') {
            userStats.favoritesCount = favorites.length;
            userStats.xp += 20;
        }

        // Level Up Logic
        if (userStats.xp >= 1000) userStats.level = 'Efsane Şef';
        else if (userStats.xp >= 500) userStats.level = 'Usta Şef';
        else if (userStats.xp >= 200) userStats.level = 'Kalfa';
        else userStats.level = 'Çırak';

        // Badge Check
        badges.forEach(badge => {
            if (!userStats.badges.includes(badge.id) && badge.trigger(userStats)) {
                userStats.badges.push(badge.id);
                triggerConfetti(0.5, 0.5);
                alert(`Tebrikler! Yeni Rozet Kazandın: ${badge.name} ${badge.icon}`);
            }
        });

        localStorage.setItem('culinara_stats', JSON.stringify(userStats));
        renderProfile();
    };

    const renderProfile = () => {
        document.getElementById('user-rank-title').innerText = userStats.level;
        document.getElementById('stat-recipes-viewed').innerText = userStats.recipesViewed;
        document.getElementById('stat-favorites-count').innerText = userStats.favoritesCount;

        const xpPercent = Math.min((userStats.xp / 1000) * 100, 100);
        document.getElementById('user-xp-bar').style.width = `${xpPercent}%`;

        const badgeContainer = document.getElementById('badges-container');
        badgeContainer.innerHTML = badges.map(badge => `
            <div class="badge-item ${userStats.badges.includes(badge.id) ? 'unlocked' : ''}">
                <div class="badge-icon">${badge.icon}</div>
                <span class="badge-name">${badge.name}</span>
            </div>
        `).join('');
    };

    // Profile UI Handlers
    const profileModal = document.getElementById('profile-modal');
    document.getElementById('profile-toggle').addEventListener('click', () => {
        renderProfile();
        profileModal.style.display = 'block';
    });
    document.getElementById('close-profile').addEventListener('click', () => profileModal.style.display = 'none');


    // --- Menu Generator Logic ---
    const menuModal = document.getElementById('menu-generator-modal');
    window.generateRandomMenu = () => {
        const soups = recipes.filter(r => r.category === 'Çorba');
        const mains = recipes.filter(r => r.category === 'Ana Yemek');
        const sweets = recipes.filter(r => r.category === 'Tatlı');

        if (!soups.length || !mains.length || !sweets.length) {
            alert('Menü oluşturmak için yeterli tarif yok.');
            return;
        }

        const menu = [
            soups[Math.floor(Math.random() * soups.length)],
            mains[Math.floor(Math.random() * mains.length)],
            sweets[Math.floor(Math.random() * sweets.length)]
        ];

        const display = document.getElementById('generated-menu-display');
        display.innerHTML = menu.map((item, index) => `
            <div class="menu-course-card" onclick="openRecipeDetail(${item.id})">
                <span class="course-label">${index === 0 ? 'Başlangıç' : (index === 1 ? 'Ana Yemek' : 'Tatlı')}</span>
                <img src="${item.image}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c'">
                <h4>${item.title}</h4>
            </div>
        `).join('');

        menuModal.style.display = 'block';
        triggerConfetti(0.5, 0.5);
    };

    const menuGenBtn = document.getElementById('menu-generator-btn');
    if (menuGenBtn) menuGenBtn.addEventListener('click', window.generateRandomMenu);

    document.getElementById('close-menu-gen').addEventListener('click', () => menuModal.style.display = 'none');

    // --- Focus Mode Logic ---
    let currentFocusRecipe = null;
    let focusStepIndex = 0;
    const focusOverlay = document.getElementById('focus-mode-overlay');

    window.startFocusMode = (recipeId) => {
        currentFocusRecipe = recipes.find(r => r.id === recipeId);
        if (!currentFocusRecipe) return;

        focusStepIndex = 0;
        document.getElementById('focus-recipe-title').innerText = currentFocusRecipe.title;
        document.getElementById('focus-ingredients-list').innerHTML = currentFocusRecipe.ingredients.map(i => `<li>${i}</li>`).join('');

        updateFocusStep();
        focusOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Start Timer
        let seconds = 0;
        const timerEl = document.getElementById('focus-timer');
        if (window.focusTimerInt) clearInterval(window.focusTimerInt);
        window.focusTimerInt = setInterval(() => {
            seconds++;
            const m = Math.floor(seconds / 60).toString().padStart(2, '0');
            const s = (seconds % 60).toString().padStart(2, '0');
            timerEl.innerText = `${m}:${s}`;
        }, 1000);
    };

    const updateFocusStep = () => {
        const step = (currentFocusRecipe.instructions[currentLang] || currentFocusRecipe.instructions.tr || currentFocusRecipe.instructions)[focusStepIndex];
        document.getElementById('focus-step-text').innerText = step;

        const totalSteps = (currentFocusRecipe.instructions[currentLang] || currentFocusRecipe.instructions.tr || currentFocusRecipe.instructions).length;
        document.getElementById('focus-step-counter').innerText = `${translations[currentLang].step_prefix} ${focusStepIndex + 1} / ${totalSteps}`;

        // Progress Bar
        const progress = ((focusStepIndex + 1) / totalSteps) * 100;
        document.getElementById('focus-progress-bar').style.width = `${progress}%`;

        document.getElementById('focus-prev-btn').disabled = focusStepIndex === 0;
        document.getElementById('focus-next-btn').innerText = focusStepIndex === totalSteps - 1 ? (currentLang === 'tr' ? 'Tamamla 🎉' : 'Complete 🎉') : (currentLang === 'tr' ? 'Sonraki →' : 'Next →');
    };

    document.getElementById('focus-next-btn').addEventListener('click', () => {
        if (focusStepIndex < currentFocusRecipe.instructions.length - 1) {
            focusStepIndex++;
            updateFocusStep();
        } else {
            triggerConfetti(0.5, 0.5);
            alert('Tebrikler! Tarifi tamamladın.');
            closeFocusMode();
        }
    });

    document.getElementById('focus-prev-btn').addEventListener('click', () => {
        if (focusStepIndex > 0) {
            focusStepIndex--;
            updateFocusStep();
        }
    });

    const closeFocusMode = () => {
        focusOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (window.focusTimerInt) clearInterval(window.focusTimerInt);
    };

    document.getElementById('exit-focus-btn').addEventListener('click', closeFocusMode);

    // --- Background Music Logic ---
    const bgMusic = document.getElementById('bg-music');
    const musicControl = document.getElementById('music-control');
    const musicIcon = document.getElementById('music-icon');
    let isPlaying = false;

    if (bgMusic) {
        bgMusic.volume = 0.4;
        musicControl.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                musicIcon.textContent = '🎵';
                musicControl.classList.remove('playing');
                isPlaying = false;
            } else {
                bgMusic.play().then(() => {
                    musicIcon.textContent = '⏸';
                    musicControl.classList.add('playing');
                    isPlaying = true;
                }).catch(err => {
                    console.log("Müzik başlatılamadı:", err);
                    alert("Tarayıcı engelinden dolayı müzik başlatılamadı. Lütfen sayfayla etkileşime geçip tekrar deneyin.");
                });
            }
        });
    }

    // --- Ambience Mixer Logic ---
    const ambPanel = document.getElementById('ambience-panel');
    const mixerToggle = document.getElementById('ambience-mixer-toggle');
    const closeAmb = document.getElementById('close-ambience');

    if (mixerToggle) {
        mixerToggle.addEventListener('click', () => ambPanel.classList.toggle('active'));
        closeAmb.addEventListener('click', () => ambPanel.classList.remove('active'));
    }

    const tracks = {
        cafe: document.getElementById('ambience-cafe'),
        rain: document.getElementById('ambience-rain'),
        fire: document.getElementById('ambience-fire')
    };

    window.toggleTrack = (trackName) => {
        const audio = tracks[trackName];
        const btn = document.getElementById(`btn-${trackName}`);

        if (audio.paused) {
            audio.play().then(() => {
                btn.classList.add('active');
                btn.innerHTML = '⏸';
            }).catch(e => console.log("Audio play error:", e));
        } else {
            audio.pause();
            btn.classList.remove('active');
            btn.innerHTML = '▶';
        }
    };

    window.setVolume = (trackName, val) => {
        if (tracks[trackName]) {
            tracks[trackName].volume = val / 100;
        }
    };

    // --- Culinara Studio Logic ---
    const studioModal = document.getElementById('recipe-studio-modal');
    const createBtn = document.getElementById('create-recipe-btn');
    const closeStudio = document.getElementById('close-studio');

    if (createBtn) {
        createBtn.addEventListener('click', () => studioModal.style.display = 'block');
        closeStudio.addEventListener('click', () => studioModal.style.display = 'none');
    }

    // Load User Recipes on Startup
    const userRecipes = JSON.parse(localStorage.getItem('culinara_user_recipes')) || [];
    if (userRecipes.length > 0) {
        userRecipes.forEach(r => recipes.push(r));
        // Re-render only if we are on the main view (initially renderRecipes is called at start)
        renderRecipes();
    }

    window.saveUserRecipe = (e) => {
        e.preventDefault();

        const newRecipe = {
            id: Date.now(), // Unique ID based on timestamp
            title: document.getElementById('r-title').value,
            category: document.getElementById('r-category').value,
            cuisine: document.getElementById('r-cuisine').value || 'Ev Yapımı',
            time: '45 dk', // Default or add input
            difficulty: 'Orta', // Default
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500', // Default placeholder
            tags: ['Özel'],
            temp: 'hot',
            description: document.getElementById('r-desc').value,
            nutrition: { calories: 500, protein: '20g', carbs: '40g', fat: '15g' }, // Default
            ingredients: document.getElementById('r-ingredients').value.split(',').map(i => i.trim()),
            instructions: document.getElementById('r-instructions').value.split('\n').filter(i => i.trim() !== ''),
            rating: 5.0,
            reviewsCount: 1
        };

        recipes.unshift(newRecipe); // Add to beginning
        userRecipes.push(newRecipe);
        localStorage.setItem('culinara_user_recipes', JSON.stringify(userRecipes));

        renderRecipes();
        studioModal.style.display = 'none';
        triggerConfetti(0.5, 0.5);
        alert('Tarifiniz başarıyla oluşturuldu! 🎉');
        e.target.reset();
    };

    // --- Season 7: Smart Agenda & Global ---

    // 1. Smart Greeting
    const checkTimeAndGreeting = () => {
        const hour = new Date().getHours();
        const greetingEl = document.getElementById('smart-greeting');
        if (!greetingEl) return;

        const t = translations[currentLang];
        let msg = '';
        if (hour >= 6 && hour < 12) msg = currentLang === 'tr' ? 'Günaydın! Harika bir kahvaltıya ne dersin? 🍳' : 'Good Morning! How about a great breakfast? 🍳';
        else if (hour >= 12 && hour < 18) msg = currentLang === 'tr' ? 'İyi Günler! Öğle yemeği için lezzetli seçenekler seni bekliyor. 🥗' : 'Good Afternoon! Delicious lunch options are waiting for you. 🥗';
        else if (hour >= 18 && hour < 23) msg = currentLang === 'tr' ? 'İyi Akşamlar! Günün yorgunluğunu leziz bir yemekle at. 🍷' : 'Good Evening! Shake off the day with a delicious meal. 🍷';
        else msg = currentLang === 'tr' ? 'Gece acıktın mı? Hafif atıştırmalıklar burada. 🌙' : 'Hungry at night? Light snacks are here. 🌙';

        greetingEl.textContent = msg;
        greetingEl.style.opacity = 1;

        // Auto-theme suggestion (Simple implementation)
        // if(hour >= 19 || hour < 6) document.body.dataset.theme = 'dark'; // Optional: Auto dark mode
    };
    checkTimeAndGreeting();

    // 2. Multi-language Support (Using translate.js)




    // 3. Community Wall (Social Feed)
    const feedTrack = document.getElementById('feed-track');
    const mockUsers = [
        { name: "Ayşe Y.", param: "ayse", comment: "Mantı tarifi harikaydı, teşekkürler!", img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=300" },
        { name: "Mehmet K.", param: "mehmet", comment: "Sufle tam kıvamında oldu.", img: "https://images.unsplash.com/photo-1563729768-269145376ea0?w=300" },
        { name: "Elif S.", param: "elif", comment: "Menü sihirbazı hayat kurtarıcı! 😍", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300" },
        { name: "Can B.", param: "can", comment: "Focus modunda yemek yapmak çok rahat.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300" },
        { name: "Zeynep T.", param: "zeynep", comment: "Bu site bağımlılık yaptı.", img: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=300" }
    ];

    if (feedTrack) {
        // Double the items for infinite scroll feel
        const items = [...mockUsers, ...mockUsers];
        feedTrack.innerHTML = items.map(u => `
            <div class="feed-item">
                <div class="feed-user">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${u.param}" class="feed-avatar">
                    <span class="feed-username">@${u.param}</span>
                </div>
                <img src="${u.img}" class="feed-img">
                <p class="feed-comment">"${u.comment}"</p>
            </div>
        `).join('');
    }

    // --- RAMAZAN SPECIAL ---
    const ramadanModal = document.getElementById('ramadan-modal');
    if (ramadanModal) {
        document.getElementById('ramadan-toggle').addEventListener('click', () => {
            ramadanModal.style.display = 'block';
            if (document.getElementById('ramadan-menu-display').innerHTML.trim() === '') {
                generateRamadanMenu();
            }
        });
        document.getElementById('close-ramadan').addEventListener('click', () => ramadanModal.style.display = 'none');
    }

    window.generateRamadanMenu = () => {
        const soups = recipes.filter(r => r.category === 'Çorba');
        const mains = recipes.filter(r => r.category === 'Ana Yemek');
        const sweets = recipes.filter(r => r.category === 'Tatlı' && (r.tags.includes('Geleneksel') || r.tags.includes('Şerbetli')));
        const fallbackSweets = recipes.filter(r => r.category === 'Tatlı');

        if (!soups.length || !mains.length) {
            alert('Menü için yeterli tarif yok.');
            return;
        }

        const selectedSweet = sweets.length > 0 ? sweets[Math.floor(Math.random() * sweets.length)] : fallbackSweets[Math.floor(Math.random() * fallbackSweets.length)];

        const menu = [
            soups[Math.floor(Math.random() * soups.length)],
            mains[Math.floor(Math.random() * mains.length)],
            selectedSweet
        ];

        const display = document.getElementById('ramadan-menu-display');
        display.innerHTML = menu.map((item, index) => `
            <div class="menu-course-card" onclick="openRecipeDetail(${item.id})" style="border-color: #d4af37;">
                <span class="course-label" style="background: #d4af37; color: black;">${index === 0 ? 'İftar Çorbası' : (index === 1 ? 'Ana Yemek' : 'Tatlı')}</span>
                <img src="${item.image}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c'">
                <h4>${item.title}</h4>
            </div>
        `).join('');

        triggerConfetti(0.5, 0.5);
    };

});

/**
 * Platinum Platinum Kutlama Efekti
 */
function triggerConfetti(x, y) {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { x, y },
            colors: ['#5d4037', '#8d6e63', '#2e7d32', '#ff4757'],
            ticks: 200,
            gravity: 1.2
        });
    }
}

/**
 * Season 8: Gelişmiş Sesli Komut ve Mutfak Asistanı
 */
let voiceModeActive = false;
let recognition = null;

window.toggleVoiceMode = (recipeId) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const bubble = document.getElementById('voice-status-bubble');
    const statusText = document.getElementById('voice-status-text');
    const trans = translations[currentLang];

    if (!SpeechRecognition) {
        alert(trans.voice_not_supported);
        return;
    }

    if (voiceModeActive) {
        // Kapat
        if (recognition) recognition.stop();
        voiceModeActive = false;
        bubble.classList.remove('active');
        return;
    }

    // Aç
    voiceModeActive = true;
    bubble.classList.add('active');
    statusText.innerText = trans.voice_listening;

    recognition = new SpeechRecognition();
    recognition.lang = currentLang === 'tr' ? 'tr-TR' : 'en-US';
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
        const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
        console.log("Sesli Komut:", command);
        statusText.innerText = `"${command}"`;

        // Komut işleme
        if (command.includes('sonraki') || command.includes('next')) {
            document.getElementById('focus-next-btn').click();
        } else if (command.includes('önceki') || command.includes('previous') || command.includes('back')) {
            document.getElementById('focus-prev-btn').click();
        } else if (command.includes('kapat') || command.includes('close') || command.includes('çık')) {
            document.getElementById('exit-focus-btn').click();
            window.toggleVoiceMode();
        }

        // 2 saniye sonra geri eski yazıya dön
        setTimeout(() => {
            if (voiceModeActive) statusText.innerText = trans.voice_listening;
        }, 2000);
    };

    recognition.onerror = (event) => {
        console.error("Ses tanıma hatası:", event.error);
        if (event.error === 'not-allowed') {
            alert(currentLang === 'tr' ? "Mikrofon izni reddedildi." : "Microphone permission denied.");
            window.toggleVoiceMode();
        }
    };

    recognition.onend = () => {
        if (voiceModeActive) recognition.start(); // Tekrar başlat (sürekli dinleme)
    };

    recognition.start();

    // Otomatik Focus Modunu Başlat (Eğer açık değilse)
    if (!document.getElementById('focus-mode-overlay').classList.contains('active')) {
        window.startFocusMode(recipeId);
    }
};
