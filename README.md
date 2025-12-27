# 🍽️ Culinara | Lezzetin Modern Dijitalleşmesi

[![Versiyon](https://img.shields.io/badge/versiyon-3.0.0--platinum-blueviolet?style=for-the-badge)](https://github.com/)
[![Lisans](https://img.shields.io/badge/lisans-MIT-green?style=for-the-badge)](LICENSE)
[![JS](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS](https://img.shields.io/badge/CSS3-Modern--Design-blue?style=for-the-badge&logo=css3)](https://www.w3.org/TR/css-2023/)

Culinara, modern web teknolojilerini ve estetik tasarım prensiplerini kullanarak gastronomi dünyasını dijital bir platforma taşıyan, yüksek performanslı bir yemek tarifi uygulamasıdır. "Mutfakta Sanat" sloganıyla yola çıkan bu proje, hem amatör aşçılara hem de lezzet tutkunlarına premium bir deneyim sunmayı amaçlar.

![Culinara Hero Banner](hero.png)

---

## 📖 Proje Hakkında (Vision & Mission)

Culinara, geleneksel tariflerin tozlu raflardan dijitalin akışkanlığına geçişini temsil eder. Sadece bir tarif sitesi değil, bir **mutfak asistanı** olarak tasarlanmıştır.

*   **Vizyonumuz**: Her mutfakta bir Culinara ekranının olması ve insanların yemek yaparken sadece bir tarifi değil, bir deneyimi takip etmesi.
*   **Misyonumuz**: Karmaşık tarifleri en sade ve estetik şekilde sunarak, herkesin profesyonel bir şef gibi hissetmesini sağlamak.

---

## ✨ Platinum Özellikler Rehberi

### 1. Ultra-Premium Arayüz
*   **Splash Screen**: Uygulama açılışında marka kimliğini pekiştiren akıcı animasyonlar.
*   **3D Tilt Kartlar**: Kullanıcının mouse hareketlerine duyarlı, derinlik algısı yaratan tarif kartları.
*   **Glassmorphism**: Modern UI trendlerine uygun buzlu cam efektleri ve yumuşak geçişler.

### 2. Gelişmiş Veri ve Arama
*   **80+ Dinamik Tarif**: Türk ve Dünya mutfağından özenle seçilmiş, gerçek içerikli devasa veritabanı.
*   **Mood-Based Filters**: "Hızlı", "Sağlıklı", "Doyurucu" veya "Tatlı Krizi" gibi modlara göre tek tıkla filtreleme.
*   **Çift Yönlü Mutfak Ayrımı**: Türk mutfağı ve Dünya mutfağı arasında geçiş yapabilme imkanı.

### 3. Kullanıcı Deneyimi (UX) Araçları
*   **Favoriler (Local Storage)**: Tarayıcıyı kapatsanız bile kaybolmayan "Favoriler" listesi.
*   **Alışveriş Sepeti Mantığı**: Malzemeleri listenize ekleyip, alışverişe çıktığınızda yan panelden kontrol edebilme.
*   **Kutlama Modu**: Bir tarifi favoriye eklediğinizde veya bültene kaydolduğunuzda ekranda patlayan konfeti efektleri.

---

## 🛠️ Teknik Mimari ve Teknoloji Yığını

Culinara, performans ve sürdürülebilirlik için saf (Vanilla) teknolojiler üzerine inşa edilmiştir.

| Katman | Kullanılan Teknoloji | Açıklama |
| :--- | :--- | :--- |
| **Yapı** | HTML5 (Semantic) | Erişilebilirlik ve SEO uyumlu temiz kod yapısı. |
| **Tasarım** | CSS3 (Modern Hooks) | Custom Properties, Flexbox, Grid ve Animasyonlar. |
| **Mantık** | Vanilla JavaScript | ES6+ modüler yapı, manipülasyonu minimize eden hızlı performans. |
| **Depolama** | Browser LocalStorage | Kullanıcı tercihlerini sunucuya yüklenmeden cihazda saklama. |
| **Efektler** | Canvas Confetti API | Görsel geri bildirimler için optimize edilmiş hafif kütüphane. |

### Kod Standartlarımız
- **DRY (Don't Repeat Yourself)**: `recipes.js` içerisindeki dinamik üretim döngüleri.
- **Responsive-First**: Her türlü ekran boyutuna (Mobile 360px - UltraWide 3440px) uyumluluk.
- **BEM (Block Element Modifier)**: CSS sınıflarının düzenli ve okunabilir olması.

---

## � Proje Dizin Yapısı

```bash
Culinara/
├── FoodImage/             # Yüksek çözünürlüklü yemek görselleri
├── index.html             # Ana giriş noktası ve UI iskeleti
├── recipes.js             # Veri katmanı (Tarifler ve Kategori verileri)
├── script.js              # Uygulama motoru (Filtreleme, Modallar, Event Listeners)
├── style.css              # Görsel kimlik (Modern CSS parametreleri)
├── README.md              # Şu an okuduğunuz döküman
└── yemek_listesi.txt      # Geliştirici özeti ve tarif envanteri
```

---

## 🚀 Kurulum ve Başlatma

Projeyi kendi ortamınıza kurmak oldukça basittir. Herhangi bir framework kurulumuna (React, Vue vb.) gerek duymaz.

1.  **Repoyu Klonlayın**:
    ```bash
    git clone https://github.com/kullaniciadi/culinara.git
    ```
2.  **Dizine Girin**:
    ```bash
    cd culinara
    ```
3.  **Çalıştırın**:
    `index.html` dosyasını tarayıcınıza sürükleyin veya Live Server (VS Code) eklentisini kullanın.

---

## 👨‍💻 Geliştirme Notları

Bu proje sürekli güncellenmekte olan bir yapıya sahiptir. Gelecek versiyonlarda planlanan özellikler:
- [ ] **API Entegrasyonu**: Tarifleri uzaktaki bir sunucudan çekme.
- [ ] **User Registration**: Kullanıcıların kendi profillerini oluşturabilmesi.
- [ ] **Dark/Light Auto-Switch**: Sistem ayarlarına göre otomatik tema değişimi.
- [ ] **Kitchen Timer**: Tarif içerisine entegre zamanlayıcılar.

---

## 🤝 Katkıda Bulunma

1. Bu projeyi fork edin.
2. Yeni bir feature branch açın (`git checkout -b feature/yeniozellik`).
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`).
4. Branch'inizi push edin (`git push origin feature/yeniozellik`).
5. Bir Pull Request oluşturun.

---

## 📄 Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakabilirsiniz.

---

### 📞 İletişim & Sosyal Medya

*   **Portfolyo**: [Link buraya]
*   **LinkedIn**: [LinkedIn profiliniz]
*   **E-posta**: [E-posta adresiniz]

---
*Culinara, mutfaktaki en yakın arkadaşınız.*  
**Developed with ❤️ by Culinara Team**
