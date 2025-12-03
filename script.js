/**
 * Fashion Shop - Premium Men's Fashion Store
 * Bilingual FR/AR support with RTL
 */

// ============================================
// TRANSLATIONS
// ============================================
const translations = {
    fr: {
        'nav.home': 'Accueil', 'nav.categories': 'Catégories', 'nav.products': 'Produits', 'nav.about': 'À propos', 'nav.contact': 'Contact',
        'hero.subtitle': 'Collection Exclusive 2025', 'hero.title1': "L'Élégance", 'hero.title2': 'Masculine',
        'hero.description': 'Découvrez notre collection exclusive de vêtements et baskets pour homme.',
        'hero.cta1': 'Découvrir', 'hero.cta2': 'Nos Catégories', 'hero.scroll': 'Défiler',
        'about.subtitle': 'Notre Histoire', 'about.title': "Fashion Shop, L'Excellence au Masculin",
        'about.description': "Depuis notre création, Fashion Shop s'est imposé comme la référence de la mode masculine premium.",
        'about.feature1.title': 'Qualité Premium', 'about.feature1.text': 'Produits authentiques',
        'about.feature2.title': 'Livraison Rapide', 'about.feature2.text': 'Expédition sous 24-48h',
        'about.feature3.title': 'Service Client', 'about.feature3.text': 'Assistance 7j/7',
        'about.feature4.title': 'Paiement Sécurisé', 'about.feature4.text': 'Transactions sécurisées',
        'categories.subtitle': 'Explorez', 'categories.title': 'Nos Catégories',
        'categories.description': 'Découvrez notre sélection de vêtements et baskets pour homme.',
        'categories.clothing': 'Vêtements Homme', 'categories.sneakers': 'Baskets Homme',
        'categories.clothingCount': '+50 Produits', 'categories.sneakersCount': '+30 Produits',
        'products.subtitle': 'Nouveautés 2025', 'products.title': 'Nos Produits',
        'products.description': 'Les dernières tendances de la mode masculine.', 'products.new': 'Nouveau',
        'gallery.subtitle': 'Inspiration', 'gallery.title': 'Notre Galerie',
        'testimonials.subtitle': 'Avis Clients', 'testimonials.title': "Ce Qu'ils Disent",
        'testimonials.t1.text': 'Excellent service et produits de qualité.', 'testimonials.t1.role': 'Client Fidèle',
        'testimonials.t2.text': 'Les baskets sont authentiques et la livraison rapide.', 'testimonials.t2.role': 'Nouveau Client',
        'testimonials.t3.text': 'Une boutique de confiance avec un excellent choix.', 'testimonials.t3.role': 'Client VIP',
        'footer.description': 'Votre destination premium pour la mode masculine.',
        'footer.links': 'Liens Rapides', 'footer.categories': 'Catégories', 'footer.contact': 'Contact',
        'footer.address': 'Alger, Algérie', 'footer.copyright': '© 2025 Fashion Shop. Tous droits réservés.',
        'product.size': 'Taille', 'product.quantity': 'Quantité', 'product.addToCart': 'Ajouter au panier',
        'product.relatedSubtitle': 'Vous aimerez aussi', 'product.relatedTitle': 'Produits Similaires',
        'cart.subtitle': 'Votre Sélection', 'cart.title': 'Panier', 'cart.itemsTitle': 'Articles',
        'cart.summaryTitle': 'Résumé', 'cart.subtotal': 'Sous-total', 'cart.shipping': 'Livraison',
        'cart.freeShipping': 'Gratuite', 'cart.total': 'Total', 'cart.checkout': 'Passer la commande',
        'cart.emptyTitle': 'Votre panier est vide', 'cart.emptyText': 'Découvrez notre collection.',
        'cart.continueShopping': 'Continuer mes achats', 'cart.remove': 'Supprimer',
        'order.subtitle': 'Finaliser', 'order.title': 'Votre Commande',
        'order.personalInfo': 'Informations Personnelles', 'order.firstName': 'Prénom *', 'order.lastName': 'Nom *',
        'order.email': 'Email *', 'order.phone': 'Téléphone *', 'order.shippingInfo': 'Adresse de Livraison',
        'order.address': 'Adresse *', 'order.city': 'Ville *', 'order.postalCode': 'Code Postal',
        'order.notes': 'Notes (optionnel)', 'order.orderSummary': 'Récapitulatif', 'order.submit': 'Confirmer la commande',
        'order.successTitle': 'Commande Confirmée!', 'order.successMessage': 'Merci pour votre commande!',
        'order.successText': 'Votre commande a été enregistrée.', 'order.orderNumber': 'Numéro de commande:',
        'order.backToHome': "Retour à l'accueil",
        'admin.dashboard': 'Tableau de bord', 'admin.products': 'Produits', 'admin.orders': 'Commandes',
        'admin.settings': 'Paramètres', 'admin.backToSite': 'Retour au site', 'admin.dashboardTitle': 'Tableau de Bord',
        'admin.totalRevenue': "Chiffre d'affaires", 'admin.totalOrders': 'Commandes', 'admin.totalProducts': 'Produits',
        'admin.bestSeller': 'Meilleure vente', 'admin.monthlySales': 'Ventes Mensuelles',
        'admin.productsTitle': 'Gestion des Produits', 'admin.addProduct': 'Ajouter',
        'admin.ordersTitle': 'Gestion des Commandes', 'admin.settingsTitle': 'Paramètres',
        'admin.storeInfo': 'Informations du Magasin', 'admin.storeName': 'Nom du magasin',
        'admin.sloganFr': 'Slogan (FR)', 'admin.sloganAr': 'Slogan (AR)',
        'admin.descriptionFr': 'Description (FR)', 'admin.descriptionAr': 'Description (AR)',
        'admin.language': 'Langue', 'admin.defaultLang': 'Langue par défaut', 'admin.saveSettings': 'Enregistrer',
        'admin.image': 'Image', 'admin.productName': 'Nom', 'admin.brand': 'Marque', 'admin.category': 'Catégorie',
        'admin.price': 'Prix', 'admin.actions': 'Actions', 'admin.orderId': 'ID', 'admin.customer': 'Client',
        'admin.orderTotal': 'Total', 'admin.status': 'Statut', 'admin.date': 'Date', 'admin.phone': 'Téléphone',
        'admin.nameFr': 'Nom (FR) *', 'admin.nameAr': 'Nom (AR) *', 'admin.descFr': 'Description (FR)',
        'admin.descAr': 'Description (AR)', 'admin.sizes': 'Tailles', 'admin.imageUrl': "URL de l'image *",
        'admin.newProduct': 'Nouveau produit', 'admin.cancel': 'Annuler', 'admin.save': 'Enregistrer',
        'admin.orderDetails': 'Détails de la commande', 'admin.statusPending': 'En attente',
        'admin.statusProcessing': 'En préparation', 'admin.statusShipped': 'Expédiée',
        'admin.statusDelivered': 'Livrée', 'admin.updateStatus': 'Mettre à jour', 'admin.editProduct': 'Modifier'
    },
    ar: {
        'nav.home': 'الرئيسية', 'nav.categories': 'الفئات', 'nav.products': 'المنتجات', 'nav.about': 'من نحن', 'nav.contact': 'اتصل بنا',
        'hero.subtitle': 'مجموعة حصرية 2025', 'hero.title1': 'الأناقة', 'hero.title2': 'الرجالية',
        'hero.description': 'اكتشف مجموعتنا الحصرية من الملابس والأحذية الرياضية للرجال.',
        'hero.cta1': 'اكتشف', 'hero.cta2': 'فئاتنا', 'hero.scroll': 'مرر',
        'about.subtitle': 'قصتنا', 'about.title': 'فاشن شوب، التميز الرجالي',
        'about.description': 'منذ تأسيسنا، أصبح فاشن شوب المرجع في الأزياء الرجالية الفاخرة.',
        'about.feature1.title': 'جودة فاخرة', 'about.feature1.text': 'منتجات أصلية',
        'about.feature2.title': 'توصيل سريع', 'about.feature2.text': 'شحن خلال 24-48 ساعة',
        'about.feature3.title': 'خدمة العملاء', 'about.feature3.text': 'دعم 7 أيام/7',
        'about.feature4.title': 'دفع آمن', 'about.feature4.text': 'معاملات آمنة',
        'categories.subtitle': 'استكشف', 'categories.title': 'فئاتنا',
        'categories.description': 'اكتشف مجموعتنا من الملابس والأحذية الرياضية للرجال.',
        'categories.clothing': 'ملابس رجالية', 'categories.sneakers': 'أحذية رياضية',
        'categories.clothingCount': '+50 منتج', 'categories.sneakersCount': '+30 منتج',
        'products.subtitle': 'جديد 2025', 'products.title': 'منتجاتنا',
        'products.description': 'أحدث صيحات الموضة الرجالية.', 'products.new': 'جديد',
        'gallery.subtitle': 'إلهام', 'gallery.title': 'معرضنا',
        'testimonials.subtitle': 'آراء العملاء', 'testimonials.title': 'ماذا يقولون',
        'testimonials.t1.text': 'خدمة ممتازة ومنتجات عالية الجودة.', 'testimonials.t1.role': 'عميل دائم',
        'testimonials.t2.text': 'الأحذية أصلية والتوصيل سريع.', 'testimonials.t2.role': 'عميل جديد',
        'testimonials.t3.text': 'متجر موثوق مع اختيار ممتاز.', 'testimonials.t3.role': 'عميل VIP',
        'footer.description': 'وجهتك المميزة للأزياء الرجالية.',
        'footer.links': 'روابط سريعة', 'footer.categories': 'الفئات', 'footer.contact': 'اتصل بنا',
        'footer.address': 'الجزائر العاصمة', 'footer.copyright': '© 2025 فاشن شوب. جميع الحقوق محفوظة.',
        'product.size': 'المقاس', 'product.quantity': 'الكمية', 'product.addToCart': 'أضف إلى السلة',
        'product.relatedSubtitle': 'قد يعجبك أيضاً', 'product.relatedTitle': 'منتجات مشابهة',
        'cart.subtitle': 'اختيارك', 'cart.title': 'السلة', 'cart.itemsTitle': 'المنتجات',
        'cart.summaryTitle': 'الملخص', 'cart.subtotal': 'المجموع الفرعي', 'cart.shipping': 'التوصيل',
        'cart.freeShipping': 'مجاني', 'cart.total': 'المجموع', 'cart.checkout': 'إتمام الطلب',
        'cart.emptyTitle': 'سلتك فارغة', 'cart.emptyText': 'اكتشف مجموعتنا.',
        'cart.continueShopping': 'متابعة التسوق', 'cart.remove': 'حذف',
        'order.subtitle': 'إنهاء', 'order.title': 'طلبك',
        'order.personalInfo': 'المعلومات الشخصية', 'order.firstName': 'الاسم الأول *', 'order.lastName': 'اسم العائلة *',
        'order.email': 'البريد الإلكتروني *', 'order.phone': 'الهاتف *', 'order.shippingInfo': 'عنوان التوصيل',
        'order.address': 'العنوان *', 'order.city': 'المدينة *', 'order.postalCode': 'الرمز البريدي',
        'order.notes': 'ملاحظات', 'order.orderSummary': 'ملخص الطلب', 'order.submit': 'تأكيد الطلب',
        'order.successTitle': 'تم تأكيد الطلب!', 'order.successMessage': 'شكراً لطلبك!',
        'order.successText': 'تم تسجيل طلبك بنجاح.', 'order.orderNumber': 'رقم الطلب:',
        'order.backToHome': 'العودة للرئيسية',
        'admin.dashboard': 'لوحة التحكم', 'admin.products': 'المنتجات', 'admin.orders': 'الطلبات',
        'admin.settings': 'الإعدادات', 'admin.backToSite': 'العودة للموقع', 'admin.dashboardTitle': 'لوحة التحكم',
        'admin.totalRevenue': 'إجمالي المبيعات', 'admin.totalOrders': 'الطلبات', 'admin.totalProducts': 'المنتجات',
        'admin.bestSeller': 'الأكثر مبيعاً', 'admin.monthlySales': 'المبيعات الشهرية',
        'admin.productsTitle': 'إدارة المنتجات', 'admin.addProduct': 'إضافة',
        'admin.ordersTitle': 'إدارة الطلبات', 'admin.settingsTitle': 'الإعدادات',
        'admin.storeInfo': 'معلومات المتجر', 'admin.storeName': 'اسم المتجر',
        'admin.sloganFr': 'الشعار (فرنسي)', 'admin.sloganAr': 'الشعار (عربي)',
        'admin.descriptionFr': 'الوصف (فرنسي)', 'admin.descriptionAr': 'الوصف (عربي)',
        'admin.language': 'اللغة', 'admin.defaultLang': 'اللغة الافتراضية', 'admin.saveSettings': 'حفظ',
        'admin.image': 'الصورة', 'admin.productName': 'الاسم', 'admin.brand': 'العلامة', 'admin.category': 'الفئة',
        'admin.price': 'السعر', 'admin.actions': 'الإجراءات', 'admin.orderId': 'الرقم', 'admin.customer': 'العميل',
        'admin.orderTotal': 'المجموع', 'admin.status': 'الحالة', 'admin.date': 'التاريخ', 'admin.phone': 'الهاتف',
        'admin.nameFr': 'الاسم (فرنسي) *', 'admin.nameAr': 'الاسم (عربي) *', 'admin.descFr': 'الوصف (فرنسي)',
        'admin.descAr': 'الوصف (عربي)', 'admin.sizes': 'المقاسات', 'admin.imageUrl': 'رابط الصورة *',
        'admin.newProduct': 'منتج جديد', 'admin.cancel': 'إلغاء', 'admin.save': 'حفظ',
        'admin.orderDetails': 'تفاصيل الطلب', 'admin.statusPending': 'قيد الانتظار',
        'admin.statusProcessing': 'قيد التحضير', 'admin.statusShipped': 'تم الشحن',
        'admin.statusDelivered': 'تم التوصيل', 'admin.updateStatus': 'تحديث', 'admin.editProduct': 'تعديل'
    }
};

// Default Products
const defaultProducts = [
    { id: 1, nameFr: 'Veste Premium Gucci', nameAr: 'جاكيت غوتشي الفاخر', descFr: 'Veste élégante en cuir véritable.', descAr: 'جاكيت أنيق من الجلد الطبيعي.', brand: 'Gucci', category: 'clothing', price: 45000, sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', isNew: true },
    { id: 2, nameFr: 'Pantalon Versace Slim', nameAr: 'بنطلون فرساتشي سليم', descFr: 'Pantalon slim fit de haute qualité.', descAr: 'بنطلون سليم فيت عالي الجودة.', brand: 'Versace', category: 'clothing', price: 28000, sizes: ['S', 'M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', isNew: false },
    { id: 3, nameFr: 'Nike Air Max 2025', nameAr: 'نايك اير ماكس 2025', descFr: 'Les nouvelles Nike Air Max.', descAr: 'نايك اير ماكس الجديدة.', brand: 'Nike', category: 'sneakers', price: 18500, sizes: ['40', '41', '42', '43', '44', '45'], image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', isNew: true },
    { id: 4, nameFr: 'Adidas Ultraboost', nameAr: 'اديداس الترابوست', descFr: 'Baskets Adidas Ultraboost.', descAr: 'حذاء اديداس الترابوست.', brand: 'Adidas', category: 'sneakers', price: 22000, sizes: ['40', '41', '42', '43', '44'], image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', isNew: false },
    { id: 5, nameFr: 'Pull Ralph Lauren', nameAr: 'بلوفر رالف لورين', descFr: 'Pull en cachemire Ralph Lauren.', descAr: 'بلوفر كشمير رالف لورين.', brand: 'Ralph Lauren', category: 'clothing', price: 35000, sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', isNew: true },
    { id: 6, nameFr: 'Survêtement Puma', nameAr: 'بدلة رياضية بوما', descFr: 'Survêtement sportif Puma.', descAr: 'بدلة رياضية بوما.', brand: 'Puma', category: 'clothing', price: 15000, sizes: ['S', 'M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', isNew: false },
    { id: 7, nameFr: 'Nike Jordan Retro', nameAr: 'نايك جوردان ريترو', descFr: 'Les légendaires Nike Jordan.', descAr: 'نايك جوردان الأسطورية.', brand: 'Nike', category: 'sneakers', price: 32000, sizes: ['40', '41', '42', '43', '44', '45'], image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&q=80', isNew: true },
    { id: 8, nameFr: 'T-Shirt Zara Premium', nameAr: 'تيشيرت زارا بريميوم', descFr: 'T-shirt en coton premium Zara.', descAr: 'تيشيرت قطن بريميوم زارا.', brand: 'Zara', category: 'clothing', price: 4500, sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', isNew: false }
];

// State
let currentLang = localStorage.getItem('fashionshop_lang') || 'fr';
let cart = JSON.parse(localStorage.getItem('fashionshop_cart')) || [];
let products = JSON.parse(localStorage.getItem('fashionshop_products')) || defaultProducts;
let orders = JSON.parse(localStorage.getItem('fashionshop_orders')) || [];
let currentProductQuantity = 1, selectedSize = null, currentOrderId = null, editingProductId = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (!localStorage.getItem('fashionshop_products')) localStorage.setItem('fashionshop_products', JSON.stringify(defaultProducts));
    applyLanguage(currentLang);
    setTimeout(() => { const loader = document.getElementById('loader'); if (loader) loader.classList.add('hidden'); }, 1500);
    initHeaderScroll(); initMobileMenu(); initScrollAnimations(); updateCartCount();
    if (document.getElementById('productsGrid')) renderProducts();
});

// Language
function applyLanguage(lang) {
    currentLang = lang; localStorage.setItem('fashionshop_lang', lang);
    if (lang === 'ar') { document.body.classList.add('rtl'); document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl'; }
    else { document.body.classList.remove('rtl'); document.documentElement.lang = 'fr'; document.documentElement.dir = 'ltr'; }
    document.querySelectorAll('[data-i18n]').forEach(el => { const key = el.getAttribute('data-i18n'); if (translations[lang][key]) el.textContent = translations[lang][key]; });
    const langBtn = document.getElementById('langToggle'), adminLangBtn = document.getElementById('adminLangToggle');
    if (langBtn) langBtn.textContent = lang === 'fr' ? 'AR' : 'FR';
    if (adminLangBtn) adminLangBtn.textContent = lang === 'fr' ? 'AR' : 'FR';
}

function toggleLanguage() {
    applyLanguage(currentLang === 'fr' ? 'ar' : 'fr');
    if (document.getElementById('productsGrid')) renderProducts();
    if (document.getElementById('cartItems')) renderCart();
    if (document.getElementById('productsTable')) renderAdminProducts();
    if (document.getElementById('ordersTable')) renderAdminOrders();
}

document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);

// Header & Navigation
function initHeaderScroll() {
    const header = document.getElementById('header'); if (!header) return;
    window.addEventListener('scroll', () => { header.classList.toggle('scrolled', window.scrollY > 100); });
}

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle'), nav = document.getElementById('nav');
    if (menuToggle && nav) menuToggle.addEventListener('click', () => nav.classList.toggle('active'));
}

function initScrollAnimations() {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.1 });
    document.querySelectorAll('.animate-fade-in-up, .animate-slide-in-left, .animate-slide-in-right, .animate-scale-in').forEach(el => observer.observe(el));
}

// Products
function renderProducts(category = null) {
    const grid = document.getElementById('productsGrid'); if (!grid) return;
    let filtered = category ? products.filter(p => p.category === category) : products;
    grid.innerHTML = filtered.map(p => `
        <div class="product-card animate-fade-in-up" onclick="viewProduct(${p.id})">
            ${p.isNew ? `<span class="product-card__badge">${translations[currentLang]['products.new']}</span>` : ''}
            <div class="product-card__image"><img src="${p.image}" alt="${currentLang === 'fr' ? p.nameFr : p.nameAr}">
                <div class="product-card__actions">
                    <button class="product-card__action-btn" onclick="event.stopPropagation(); quickAddToCart(${p.id})"><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></button>
                    <button class="product-card__action-btn" onclick="event.stopPropagation(); viewProduct(${p.id})"><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                </div>
            </div>
            <div class="product-card__info"><p class="product-card__brand">${p.brand}</p><h3 class="product-card__name">${currentLang === 'fr' ? p.nameFr : p.nameAr}</h3><p class="product-card__price">${p.price.toLocaleString()} DA</p></div>
        </div>`).join('');
    initScrollAnimations();
}

function filterProducts(category) { renderProducts(category); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }
function viewProduct(id) { window.location.href = `product.html?id=${id}`; }

// Product Detail
function loadProductDetail() {
    const id = parseInt(new URLSearchParams(window.location.search).get('id'));
    const product = products.find(p => p.id === id); if (!product) { window.location.href = 'index.html'; return; }
    document.getElementById('productMainImage').src = product.image;
    document.getElementById('productBrand').textContent = product.brand;
    document.getElementById('productName').textContent = currentLang === 'fr' ? product.nameFr : product.nameAr;
    document.getElementById('productPrice').textContent = `${product.price.toLocaleString()} DA`;
    document.getElementById('productDescription').textContent = currentLang === 'fr' ? product.descFr : product.descAr;
    document.getElementById('productSizes').innerHTML = product.sizes.map((s, i) => `<button class="product-detail__size ${i === 0 ? 'active' : ''}" onclick="selectSize('${s}', this)">${s}</button>`).join('');
    selectedSize = product.sizes[0]; window.currentProduct = product;
    loadRelatedProducts(product);
}

function selectSize(size, btn) { document.querySelectorAll('.product-detail__size').forEach(b => b.classList.remove('active')); btn.classList.add('active'); selectedSize = size; }
function increaseQuantity() { currentProductQuantity++; document.getElementById('productQuantity').textContent = currentProductQuantity; }
function decreaseQuantity() { if (currentProductQuantity > 1) { currentProductQuantity--; document.getElementById('productQuantity').textContent = currentProductQuantity; } }

function addToCartFromDetail() {
    if (!window.currentProduct) return;
    const item = { id: window.currentProduct.id, quantity: currentProductQuantity, size: selectedSize };
    const idx = cart.findIndex(i => i.id === item.id && i.size === item.size);
    if (idx > -1) cart[idx].quantity += item.quantity; else cart.push(item);
    saveCart(); updateCartCount(); alert(currentLang === 'fr' ? 'Produit ajouté!' : 'تمت الإضافة!');
}

function quickAddToCart(id) {
    const product = products.find(p => p.id === id); if (!product) return;
    const item = { id, quantity: 1, size: product.sizes[0] };
    const idx = cart.findIndex(i => i.id === item.id && i.size === item.size);
    if (idx > -1) cart[idx].quantity++; else cart.push(item);
    saveCart(); updateCartCount();
}

function loadRelatedProducts(current) {
    const grid = document.getElementById('relatedProducts'); if (!grid) return;
    const related = products.filter(p => p.category === current.category && p.id !== current.id).slice(0, 4);
    grid.innerHTML = related.map(p => `<div class="product-card" onclick="viewProduct(${p.id})"><div class="product-card__image"><img src="${p.image}" alt=""></div><div class="product-card__info"><p class="product-card__brand">${p.brand}</p><h3 class="product-card__name">${currentLang === 'fr' ? p.nameFr : p.nameAr}</h3><p class="product-card__price">${p.price.toLocaleString()} DA</p></div></div>`).join('');
}

// Cart
function saveCart() { localStorage.setItem('fashionshop_cart', JSON.stringify(cart)); }
function updateCartCount() { const count = cart.reduce((s, i) => s + i.quantity, 0); const el = document.getElementById('cartCount'); if (el) el.textContent = count; }

function renderCart() {
    const itemsEl = document.getElementById('cartItems'), emptyEl = document.getElementById('cartEmpty'), containerEl = document.getElementById('cartContainer');
    if (!itemsEl) return;
    if (cart.length === 0) { if (containerEl) containerEl.style.display = 'none'; if (emptyEl) emptyEl.style.display = 'block'; return; }
    if (containerEl) containerEl.style.display = 'grid'; if (emptyEl) emptyEl.style.display = 'none';
    let subtotal = 0;
    const html = cart.map((item, idx) => {
        const p = products.find(pr => pr.id === item.id); if (!p) return '';
        const total = p.price * item.quantity; subtotal += total;
        return `<div class="cart-item"><div class="cart-item__image"><img src="${p.image}" alt=""></div><div class="cart-item__info"><p class="cart-item__brand">${p.brand}</p><h3 class="cart-item__name">${currentLang === 'fr' ? p.nameFr : p.nameAr}</h3><p class="cart-item__details">${translations[currentLang]['product.size']}: ${item.size}</p></div><div class="cart-item__actions"><p class="cart-item__price">${total.toLocaleString()} DA</p><div class="cart-item__quantity"><button class="cart-item__qty-btn" onclick="updateCartQuantity(${idx}, -1)">-</button><span class="cart-item__qty-value">${item.quantity}</span><button class="cart-item__qty-btn" onclick="updateCartQuantity(${idx}, 1)">+</button></div><button class="cart-item__remove" onclick="removeFromCart(${idx})">${translations[currentLang]['cart.remove']}</button></div></div>`;
    }).join('');
    itemsEl.innerHTML = `<div class="cart__header"><h2 class="cart__title">${translations[currentLang]['cart.itemsTitle']}</h2><span class="cart__count">${cart.length} articles</span></div>${html}`;
    document.getElementById('cartSubtotal').textContent = `${subtotal.toLocaleString()} DA`;
    document.getElementById('cartTotal').textContent = `${subtotal.toLocaleString()} DA`;
}

function updateCartQuantity(idx, change) { cart[idx].quantity += change; if (cart[idx].quantity <= 0) cart.splice(idx, 1); saveCart(); updateCartCount(); renderCart(); }
function removeFromCart(idx) { cart.splice(idx, 1); saveCart(); updateCartCount(); renderCart(); }

// Order
function loadOrderSummary() {
    const el = document.getElementById('orderSummaryItems'), totalEl = document.getElementById('orderTotal');
    if (!el || cart.length === 0) { window.location.href = 'cart.html'; return; }
    let total = 0;
    el.innerHTML = cart.map(item => { const p = products.find(pr => pr.id === item.id); if (!p) return ''; const t = p.price * item.quantity; total += t; return `<div class="cart__summary-row"><span>${currentLang === 'fr' ? p.nameFr : p.nameAr} x${item.quantity}</span><span>${t.toLocaleString()} DA</span></div>`; }).join('');
    totalEl.textContent = `${total.toLocaleString()} DA`;
}

function submitOrder(e) {
    e.preventDefault();
    const order = {
        id: Date.now(),
        customer: { firstName: document.getElementById('firstName').value, lastName: document.getElementById('lastName').value, email: document.getElementById('email').value, phone: document.getElementById('phone').value, address: document.getElementById('address').value, city: document.getElementById('city').value, postalCode: document.getElementById('postalCode').value, notes: document.getElementById('notes').value },
        items: cart.map(item => { const p = products.find(pr => pr.id === item.id); return { ...item, productName: currentLang === 'fr' ? p.nameFr : p.nameAr, price: p.price }; }),
        total: cart.reduce((s, item) => { const p = products.find(pr => pr.id === item.id); return s + (p.price * item.quantity); }, 0),
        status: 'pending', date: new Date().toISOString()
    };
    orders.push(order); localStorage.setItem('fashionshop_orders', JSON.stringify(orders));
    cart = []; saveCart(); updateCartCount();
    document.getElementById('orderNumber').textContent = `#${order.id}`;
    document.getElementById('successModal').classList.add('active');
}

function closeSuccessModal() { document.getElementById('successModal').classList.remove('active'); window.location.href = 'index.html'; }

// Admin
function initAdmin() { applyLanguage(currentLang); renderDashboard(); renderAdminProducts(); renderAdminOrders(); loadSettings(); }

function switchPanel(name) {
    document.querySelectorAll('.admin__nav-item').forEach(i => { i.classList.remove('active'); if (i.dataset.panel === name) i.classList.add('active'); });
    document.querySelectorAll('.admin__panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`panel-${name}`).classList.add('active');
    if (name === 'dashboard') renderDashboard(); if (name === 'products') renderAdminProducts(); if (name === 'orders') renderAdminOrders();
}

function renderDashboard() {
    const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
    document.getElementById('statRevenue').textContent = `${totalRevenue.toLocaleString()} DA`;
    document.getElementById('statOrders').textContent = orders.length;
    document.getElementById('statProducts').textContent = products.length;
    const sales = {}; orders.forEach(o => o.items.forEach(i => { sales[i.id] = (sales[i.id] || 0) + i.quantity; }));
    let best = '-', max = 0; Object.entries(sales).forEach(([id, s]) => { if (s > max) { max = s; const p = products.find(pr => pr.id === parseInt(id)); if (p) best = (currentLang === 'fr' ? p.nameFr : p.nameAr).substring(0, 12); } });
    document.getElementById('statBestSeller').textContent = best;
    renderSalesChart(); renderRecentOrders();
}

function renderSalesChart() {
    const canvas = document.getElementById('salesChart'); if (!canvas) return;
    const ctx = canvas.getContext('2d'); canvas.width = canvas.parentElement.offsetWidth; canvas.height = 300;
    const monthly = new Array(12).fill(0); orders.forEach(o => { monthly[new Date(o.date).getMonth()] += o.total; });
    const maxSale = Math.max(...monthly, 1), padding = 50, chartW = canvas.width - padding * 2, chartH = canvas.height - padding * 2, barW = chartW / 12 - 10;
    const months = currentLang === 'fr' ? ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'] : ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    monthly.forEach((sale, i) => {
        const h = (sale / maxSale) * chartH, x = padding + i * (chartW / 12) + 5, y = canvas.height - padding - h;
        const grad = ctx.createLinearGradient(x, y, x, canvas.height - padding); grad.addColorStop(0, '#c0c0c0'); grad.addColorStop(1, '#4a4a4a');
        ctx.fillStyle = grad; ctx.fillRect(x, y, barW, h);
        ctx.fillStyle = '#8a8a8a'; ctx.font = '10px Poppins'; ctx.textAlign = 'center'; ctx.fillText(months[i], x + barW / 2, canvas.height - padding + 20);
    });
}

function renderRecentOrders() {
    const tbody = document.getElementById('recentOrdersTable'); if (!tbody) return;
    tbody.innerHTML = orders.slice(-5).reverse().map(o => `<tr><td>#${o.id}</td><td>${o.customer.firstName} ${o.customer.lastName}</td><td>${o.total.toLocaleString()} DA</td><td><span class="status-badge status-badge--${o.status}">${getStatusText(o.status)}</span></td><td>${new Date(o.date).toLocaleDateString()}</td></tr>`).join('');
}

function getStatusText(s) { return { pending: currentLang === 'fr' ? 'En attente' : 'قيد الانتظار', processing: currentLang === 'fr' ? 'En préparation' : 'قيد التحضير', shipped: currentLang === 'fr' ? 'Expédiée' : 'تم الشحن', delivered: currentLang === 'fr' ? 'Livrée' : 'تم التوصيل' }[s] || s; }

function renderAdminProducts() {
    const tbody = document.getElementById('productsTable'); if (!tbody) return;
    tbody.innerHTML = products.map(p => `<tr><td><img src="${p.image}" class="admin__table-image"></td><td>${currentLang === 'fr' ? p.nameFr : p.nameAr}</td><td>${p.brand}</td><td>${p.category === 'clothing' ? translations[currentLang]['categories.clothing'] : translations[currentLang]['categories.sneakers']}</td><td>${p.price.toLocaleString()} DA</td><td><div class="admin__table-actions"><button class="admin__table-btn" onclick="editProduct(${p.id})"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button class="admin__table-btn admin__table-btn--delete" onclick="deleteProduct(${p.id})"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button></div></td></tr>`).join('');
}

function openProductModal() { editingProductId = null; document.getElementById('productModalTitle').textContent = translations[currentLang]['admin.addProduct']; document.getElementById('productForm').reset(); document.getElementById('productModal').classList.add('active'); }
function closeProductModal() { document.getElementById('productModal').classList.remove('active'); editingProductId = null; }

function editProduct(id) {
    const p = products.find(pr => pr.id === id); if (!p) return; editingProductId = id;
    document.getElementById('productModalTitle').textContent = translations[currentLang]['admin.editProduct'];
    document.getElementById('productNameFr').value = p.nameFr; document.getElementById('productNameAr').value = p.nameAr;
    document.getElementById('productDescFr').value = p.descFr || ''; document.getElementById('productDescAr').value = p.descAr || '';
    document.getElementById('productBrand').value = p.brand; document.getElementById('productCategory').value = p.category;
    document.getElementById('productPrice').value = p.price; document.getElementById('productSizes').value = p.sizes.join(', ');
    document.getElementById('productImage').value = p.image; document.getElementById('productNew').checked = p.isNew;
    document.getElementById('productModal').classList.add('active');
}

function saveProduct() {
    const data = { id: editingProductId || Date.now(), nameFr: document.getElementById('productNameFr').value, nameAr: document.getElementById('productNameAr').value, descFr: document.getElementById('productDescFr').value, descAr: document.getElementById('productDescAr').value, brand: document.getElementById('productBrand').value, category: document.getElementById('productCategory').value, price: parseInt(document.getElementById('productPrice').value), sizes: document.getElementById('productSizes').value.split(',').map(s => s.trim()).filter(s => s), image: document.getElementById('productImage').value, isNew: document.getElementById('productNew').checked };
    if (editingProductId) { const idx = products.findIndex(p => p.id === editingProductId); if (idx > -1) products[idx] = data; } else products.push(data);
    localStorage.setItem('fashionshop_products', JSON.stringify(products)); closeProductModal(); renderAdminProducts(); renderDashboard();
}

function deleteProduct(id) { if (!confirm(currentLang === 'fr' ? 'Supprimer?' : 'حذف؟')) return; products = products.filter(p => p.id !== id); localStorage.setItem('fashionshop_products', JSON.stringify(products)); renderAdminProducts(); renderDashboard(); }

function renderAdminOrders() {
    const tbody = document.getElementById('ordersTable'); if (!tbody) return;
    tbody.innerHTML = orders.map(o => `<tr><td>#${o.id}</td><td>${o.customer.firstName} ${o.customer.lastName}</td><td>${o.customer.phone}</td><td>${o.total.toLocaleString()} DA</td><td><span class="status-badge status-badge--${o.status}">${getStatusText(o.status)}</span></td><td>${new Date(o.date).toLocaleDateString()}</td><td><div class="admin__table-actions"><button class="admin__table-btn" onclick="viewOrder(${o.id})"><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button><button class="admin__table-btn admin__table-btn--delete" onclick="deleteOrder(${o.id})"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button></div></td></tr>`).join('');
}

function viewOrder(id) {
    const o = orders.find(or => or.id === id); if (!o) return; currentOrderId = id;
    document.getElementById('orderModalBody').innerHTML = `<p><strong>${o.customer.firstName} ${o.customer.lastName}</strong></p><p>${o.customer.email} | ${o.customer.phone}</p><p>${o.customer.address}, ${o.customer.city}</p><hr style="margin:1rem 0;border-color:var(--glass-border)"><p><strong>Articles:</strong></p>${o.items.map(i => `<p>${i.productName} x${i.quantity} - ${(i.price * i.quantity).toLocaleString()} DA</p>`).join('')}<p style="margin-top:1rem"><strong>Total: ${o.total.toLocaleString()} DA</strong></p>`;
    document.getElementById('orderStatusSelect').value = o.status;
    document.getElementById('orderModal').classList.add('active');
}

function closeOrderModal() { document.getElementById('orderModal').classList.remove('active'); currentOrderId = null; }

function updateOrderStatus() {
    if (!currentOrderId) return;
    const idx = orders.findIndex(o => o.id === currentOrderId); if (idx === -1) return;
    orders[idx].status = document.getElementById('orderStatusSelect').value;
    localStorage.setItem('fashionshop_orders', JSON.stringify(orders));
    closeOrderModal(); renderAdminOrders(); renderDashboard();
}

function deleteOrder(id) { if (!confirm(currentLang === 'fr' ? 'Supprimer?' : 'حذف؟')) return; orders = orders.filter(o => o.id !== id); localStorage.setItem('fashionshop_orders', JSON.stringify(orders)); renderAdminOrders(); renderDashboard(); }

// Settings
function loadSettings() {
    const s = JSON.parse(localStorage.getItem('fashionshop_settings')) || {};
    if (document.getElementById('settingStoreName')) document.getElementById('settingStoreName').value = s.storeName || 'Fashion Shop';
    if (document.getElementById('settingSloganFr')) document.getElementById('settingSloganFr').value = s.sloganFr || '';
    if (document.getElementById('settingSloganAr')) document.getElementById('settingSloganAr').value = s.sloganAr || '';
    if (document.getElementById('settingDescFr')) document.getElementById('settingDescFr').value = s.descFr || '';
    if (document.getElementById('settingDescAr')) document.getElementById('settingDescAr').value = s.descAr || '';
    if (document.getElementById('settingDefaultLang')) document.getElementById('settingDefaultLang').value = s.defaultLang || 'fr';
}

function saveSettings() {
    const s = { storeName: document.getElementById('settingStoreName').value, sloganFr: document.getElementById('settingSloganFr').value, sloganAr: document.getElementById('settingSloganAr').value, descFr: document.getElementById('settingDescFr').value, descAr: document.getElementById('settingDescAr').value, defaultLang: document.getElementById('settingDefaultLang').value };
    localStorage.setItem('fashionshop_settings', JSON.stringify(s));
    alert(currentLang === 'fr' ? 'Paramètres enregistrés!' : 'تم حفظ الإعدادات!');
}
