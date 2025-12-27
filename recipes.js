/**
 * Culinara - Gelişmiş Tarif Veritabanı
 * Bu dosya Türk ve Dünya Mutfağı ayrımı ile 60+ tarif içerir.
 * Tüm metin içerikleri translate.js içerisindeki translations objesinden çekilir.
 */

// Helper function to get text content from translations
const getRecipeText = (id, field) => {
    return {
        tr: translations.tr[`recipe_${id}_${field}`],
        en: translations.en[`recipe_${id}_${field}`]
    };
};

const recipes = [
    // --- TÜRK MUTFAĞI ---
    {
        id: 1,
        title: getRecipeText(1, 'title'),
        category: "Ana Yemek",
        cuisine: "Türk",
        time: "90 dk",
        difficulty: "Zor",
        image: "FoodImage/Kayseri Mantısı.jpg",
        tags: ["Geleneksel", "Etli", "Hamur İşi"],
        temp: "hot", spicy: false, veg: false,
        isVegan: false, isGlutenFree: false, isDairyFree: false,
        rating: 4.8, reviewsCount: 124,
        description: getRecipeText(1, 'desc'),
        nutrition: { calories: 450, protein: "18g", carbs: "55g", fat: "15g" },
        ingredients: getRecipeText(1, 'ing'),
        instructions: getRecipeText(1, 'ins')
    },
    {
        id: 2,
        title: getRecipeText(2, 'title'),
        category: "Ana Yemek",
        cuisine: "Türk",
        time: "60 dk",
        difficulty: "Orta",
        image: "FoodImage/Adana Kebap.jpg",
        tags: ["Et", "Acılı", "Izgara"],
        temp: "hot", spicy: true, veg: false,
        isVegan: false, isGlutenFree: true, isDairyFree: true,
        rating: 4.9, reviewsCount: 310,
        description: getRecipeText(2, 'desc'),
        nutrition: { calories: 600, protein: "35g", carbs: "10g", fat: "45g" },
        ingredients: getRecipeText(2, 'ing'),
        instructions: getRecipeText(2, 'ins')
    },
    {
        id: 3,
        title: getRecipeText(3, 'title'),
        category: "Tatlı",
        cuisine: "Türk",
        time: "120 dk",
        difficulty: "Zor",
        image: "FoodImage/Antep Fıstıklı Baklava.jpg",
        tags: ["Şerbetli", "Fıstıklı", "Lüks"],
        temp: "hot", spicy: false, veg: true,
        isVegan: false, isGlutenFree: false, isDairyFree: false,
        rating: 5.0, reviewsCount: 450,
        description: getRecipeText(3, 'desc'),
        nutrition: { calories: 850, protein: "10g", carbs: "90g", fat: "50g" },
        ingredients: getRecipeText(3, 'ing'),
        instructions: getRecipeText(3, 'ins')
    },
    {
        id: 4,
        title: getRecipeText(4, 'title'),
        category: "Atıştırmalık",
        cuisine: "Türk",
        time: "75 dk",
        difficulty: "Zor",
        image: "FoodImage/Zeytinyağlı Sarma.jpg",
        tags: ["Zeytinyağlı", "Vegan", "Hafif"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(4, 'desc'),
        nutrition: { calories: 320, protein: "5g", carbs: "40g", fat: "18g" },
        ingredients: getRecipeText(4, 'ing'),
        instructions: getRecipeText(4, 'ins')
    },
    {
        id: 5,
        title: getRecipeText(5, 'title'),
        category: "Çorba",
        cuisine: "Türk",
        time: "30 dk",
        difficulty: "Kolay",
        image: "FoodImage/Mercimek Çorbası.jpg",
        tags: ["Klasik", "Şifalı", "Besleyici"],
        temp: "hot", spicy: false, veg: true,
        description: getRecipeText(5, 'desc'),
        nutrition: { calories: 180, protein: "12g", carbs: "25g", fat: "4g" },
        ingredients: getRecipeText(5, 'ing'),
        instructions: getRecipeText(5, 'ins')
    },

    // --- DÜNYA MUTFAĞI ---
    {
        id: 6,
        title: getRecipeText(6, 'title'),
        category: "Ana Yemek",
        cuisine: "Dünya",
        time: "40 dk",
        difficulty: "Orta",
        image: "FoodImage/İtalyan Fettuccine.jpg",
        tags: ["İtalyan", "Makarna", "Kremalı"],
        temp: "hot", spicy: false, veg: true,
        description: getRecipeText(6, 'desc'),
        nutrition: { calories: 550, protein: "15g", carbs: "60g", fat: "28g" },
        ingredients: getRecipeText(6, 'ing'),
        instructions: getRecipeText(6, 'ins')
    },
    {
        id: 7,
        title: getRecipeText(7, 'title'),
        category: "Ana Yemek",
        cuisine: "Dünya",
        time: "30 dk",
        difficulty: "Orta",
        image: "FoodImage/Meksika Burger.jpg",
        tags: ["Meksika", "Burger", "Acılı"],
        temp: "hot", spicy: true, veg: false,
        description: getRecipeText(7, 'desc'),
        nutrition: { calories: 720, protein: "40g", carbs: "35g", fat: "42g" },
        ingredients: getRecipeText(7, 'ing'),
        instructions: getRecipeText(7, 'ins')
    },
    {
        id: 8,
        title: getRecipeText(8, 'title'),
        category: "Tatlı",
        cuisine: "Dünya",
        time: "20 dk",
        difficulty: "Orta",
        image: "FoodImage/Fransız Sufle.jpg",
        tags: ["Fransız", "Çikolata", "Akışkan"],
        temp: "hot", spicy: false, veg: true,
        description: getRecipeText(8, 'desc'),
        nutrition: { calories: 400, protein: "8g", carbs: "30g", fat: "25g" },
        ingredients: getRecipeText(8, 'ing'),
        instructions: getRecipeText(8, 'ins')
    },
    {
        id: 9,
        title: getRecipeText(9, 'title'),
        category: "Atıştırmalık",
        cuisine: "Dünya",
        time: "25 dk",
        difficulty: "Kolay",
        image: "FoodImage/Taco Supreme.jpg",
        tags: ["Meksika", "Atıştırmalık", "Çıtır"],
        temp: "hot", spicy: true, veg: false,
        description: getRecipeText(9, 'desc'),
        nutrition: { calories: 350, protein: "20g", carbs: "22g", fat: "20g" },
        ingredients: getRecipeText(9, 'ing'),
        instructions: getRecipeText(9, 'ins')
    },
    {
        id: 10,
        title: getRecipeText(10, 'title'),
        category: "Tatlı",
        cuisine: "Türk",
        time: "45 dk",
        difficulty: "Orta",
        image: "FoodImage/Şekerpare.jpg",
        tags: ["Şerbetli", "Geleneksel"],
        temp: "hot", spicy: false, veg: true,
        description: getRecipeText(10, 'desc'),
        nutrition: { calories: 350, protein: "5g", carbs: "60g", fat: "12g" },
        ingredients: getRecipeText(10, 'ing'),
        instructions: getRecipeText(10, 'ins')
    },
    {
        id: 11,
        title: getRecipeText(11, 'title'),
        category: "Salata",
        cuisine: "Türk",
        time: "15 dk",
        difficulty: "Kolay",
        image: "FoodImage/Gavurdağı Salatası.jpg",
        tags: ["Sağlıklı", "Yöresel"],
        temp: "cold", spicy: true, veg: true,
        description: getRecipeText(11, 'desc'),
        nutrition: { calories: 210, protein: "4g", carbs: "12g", fat: "18g" },
        ingredients: getRecipeText(11, 'ing'),
        instructions: getRecipeText(11, 'ins')
    },
    {
        id: 12,
        title: getRecipeText(12, 'title'),
        category: "Tatlı",
        cuisine: "Dünya",
        time: "30 dk",
        difficulty: "Kolay",
        image: "FoodImage/Magnolia.jpg",
        tags: ["Sütlü", "Meyveli"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(12, 'desc'),
        nutrition: { calories: 340, protein: "6g", carbs: "45g", fat: "16g" },
        ingredients: getRecipeText(12, 'ing'),
        instructions: getRecipeText(12, 'ins')
    },
    {
        id: 13,
        title: getRecipeText(13, 'title'),
        category: "Tatlı",
        cuisine: "Dünya",
        time: "50 dk",
        difficulty: "Orta",
        image: "FoodImage/San Sebastian Cheesecake.jpg",
        tags: ["Peynirli", "Modern", "İspanyol"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(13, 'desc'),
        nutrition: { calories: 480, protein: "9g", carbs: "30g", fat: "35g" },
        ingredients: getRecipeText(13, 'ing'),
        instructions: getRecipeText(13, 'ins')
    },
    {
        id: 14,
        title: getRecipeText(14, 'title'),
        category: "Salata",
        cuisine: "Dünya",
        time: "20 dk",
        difficulty: "Kolay",
        image: "FoodImage/Sezar Salata.jpg",
        tags: ["Doyurucu", "Tavuklu"],
        temp: "cold", spicy: false, veg: false,
        description: getRecipeText(14, 'desc'),
        nutrition: { calories: 380, protein: "25g", carbs: "15g", fat: "22g" },
        ingredients: getRecipeText(14, 'ing'),
        instructions: getRecipeText(14, 'ins')
    },
    {
        id: 15,
        title: getRecipeText(15, 'title'),
        category: "Salata",
        cuisine: "Dünya",
        time: "15 dk",
        difficulty: "Kolay",
        image: "FoodImage/Grek Salata.jpg",
        tags: ["Sağlıklı", "Akdeniz", "Veggie"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(15, 'desc'),
        nutrition: { calories: 240, protein: "8g", carbs: "14g", fat: "16g" },
        ingredients: getRecipeText(15, 'ing'),
        instructions: getRecipeText(15, 'ins')
    },
    {
        id: 16,
        title: getRecipeText(16, 'title'),
        category: "Tatlı",
        cuisine: "Dünya",
        time: "40 dk",
        difficulty: "Orta",
        image: "FoodImage/Tiramisu.jpg",
        tags: ["Kahveli", "İtalyan"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(16, 'desc'),
        nutrition: { calories: 420, protein: "7g", carbs: "48g", fat: "22g" },
        ingredients: getRecipeText(16, 'ing'),
        instructions: getRecipeText(16, 'ins')
    },
    {
        id: 17,
        title: getRecipeText(17, 'title'),
        category: "Salata",
        cuisine: "Türk",
        time: "10 dk",
        difficulty: "Kolay",
        image: "FoodImage/Roka Salatası.jpg",
        tags: ["Sağlıklı", "Balık Yanı"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(17, 'desc'),
        nutrition: { calories: 120, protein: "3g", carbs: "6g", fat: "9g" },
        ingredients: getRecipeText(17, 'ing'),
        instructions: getRecipeText(17, 'ins')
    },
    {
        id: 18,
        title: getRecipeText(18, 'title'),
        category: "Salata",
        cuisine: "Dünya",
        time: "25 dk",
        difficulty: "Kolay",
        image: "FoodImage/Kinoa Salatası.jpg",
        tags: ["Sağlıklı", "Süper Besin", "Vegan"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(18, 'desc'),
        nutrition: { calories: 290, protein: "12g", carbs: "42g", fat: "8g" },
        ingredients: getRecipeText(18, 'ing'),
        instructions: getRecipeText(18, 'ins')
    },
    {
        id: 19,
        title: getRecipeText(19, 'title'),
        category: "Tatlı",
        cuisine: "Dünya",
        time: "15 dk",
        difficulty: "Orta",
        image: "FoodImage/Fransız Sufle.jpg",
        tags: ["Çikolatalı", "Akışkan"],
        temp: "hot", spicy: false, veg: true,
        description: getRecipeText(19, 'desc'),
        nutrition: { calories: 410, protein: "7g", carbs: "35g", fat: "28g" },
        ingredients: getRecipeText(19, 'ing'),
        instructions: getRecipeText(19, 'ins')
    },
    {
        id: 20,
        title: getRecipeText(20, 'title'),
        category: "Tatlı",
        cuisine: "Türk",
        time: "50 dk",
        difficulty: "Orta",
        image: "FoodImage/Sütlaç.jpg",
        tags: ["Sütlü", "Geleneksel"],
        temp: "cold", spicy: false, veg: true,
        description: getRecipeText(20, 'desc'),
        nutrition: { calories: 320, protein: "8g", carbs: "52g", fat: "9g" },
        ingredients: getRecipeText(20, 'ing'),
        instructions: getRecipeText(20, 'ins')
    }
];

// --- Otomatik Üretim Sistemi (Generation System) ---

for (let i = 21; i < 81; i++) {
    const isTurkish = Math.random() > 0.5;
    const cat = ["Ana Yemek", "Tatlı", "Atıştırmalık", "Salata", "Çorba"][Math.floor(Math.random() * 5)];
    const listKey = `gen_${isTurkish ? 'tr' : 'wd'}_${cat === 'Ana Yemek' ? 'meats' : (cat === 'Tatlı' ? 'sweets' : (cat === 'Salata' ? 'salads' : (cat === 'Çorba' ? 'soups' : 'snacks')))}`;

    const trList = translations.tr[listKey];
    const enList = translations.en[listKey];
    const itemIndex = i % 10;

    const title = {
        tr: trList[itemIndex],
        en: enList[itemIndex]
    };

    const description = {
        tr: `${translations.tr[`gen_desc_prefix_tr_${isTurkish ? 'tr' : 'wd'}`]}${cat}${translations.tr.gen_desc_suffix}`,
        en: `${translations.en[`gen_desc_prefix_${isTurkish ? 'tr' : 'wd'}_wd`]}${cat}${translations.en.gen_desc_suffix}`
    };

    recipes.push({
        id: i,
        title: title,
        category: cat,
        cuisine: isTurkish ? "Türk" : "Dünya",
        time: `${20 + (i % 40)} dk`,
        difficulty: i % 3 === 0 ? "Zor" : (i % 2 === 0 ? "Orta" : "Kolay"),
        image: `FoodImage/${title.tr.trim()}.jpg`,
        tags: [isTurkish ? "Türk" : "Dünya", cat],
        temp: Math.random() > 0.2 ? "hot" : "cold",
        spicy: Math.random() > 0.7,
        veg: Math.random() > 0.6,
        isVegan: Math.random() > 0.8,
        isGlutenFree: Math.random() > 0.7,
        isDairyFree: Math.random() > 0.7,
        rating: (4 + Math.random()).toFixed(1),
        reviewsCount: Math.floor(Math.random() * 500) + 50,
        description: description,
        nutrition: { calories: 250 + (i * 2), protein: `${10 + (i % 20)}g`, carbs: `${20 + (i % 30)}g`, fat: `${15 + (i % 15)}g` },
        ingredients: { tr: translations.tr.gen_ing_default, en: translations.en.gen_ing_default },
        instructions: { tr: translations.tr.gen_ins_default, en: translations.en.gen_ins_default }
    });
}

const categories = [
    { name: "Ana Yemekler", count: 35, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&fit=crop" },
    { name: "Tatlılar", count: 25, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&fit=crop" },
    { name: "Salatalar", count: 12, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&fit=crop" },
    { name: "Atıştırmalıklar", count: 15, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&fit=crop" },
    { name: "Çorbalar", count: 8, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&fit=crop" }
];
