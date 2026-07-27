const SUBCATEGORIES = {
    rings: [
        { value: "rings_gold", ar: "خواتم ذهبية", en: "Golden Rings" },
        { value: "rings_silver", ar: "خواتم فضية", en: "Silver Rings" },
        { value: "rings_diamond", ar: "خواتم الماس", en: "Diamond Rings" }
    ],
    bracelets: [
        { value: "bracelets_gold", ar: "أساور ذهبية", en: "Golden Bracelets" },
        { value: "bracelets_silver", ar: "أساور فضية", en: "Silver Bracelets" },
        { value: "bracelets_leather", ar: "أساور جلدية", en: "Leather Bracelets" }
    ],
    earrings: [
        { value: "earrings_gold", ar: "حلقان ذهبية", en: "Golden Earrings" },
        { value: "earrings_silver", ar: "حلقان فضية", en: "Silver Earrings" },
        { value: "earrings_pearl", ar: "حلقان لؤلؤ", en: "Pearl Earrings" }
    ],
    necklaces: [
        { value: "necklaces_gold", ar: "سلاسل ذهبية", en: "Golden Necklaces" },
        { value: "necklaces_silver", ar: "سلاسل فضية", en: "Silver Necklaces" },
        { value: "necklaces_choker", ar: "سلاسل شوكر", en: "Choker Necklaces" }
    ],
    sets: [
        { value: "sets_gold", ar: "أطقم ذهبية", en: "Golden Sets" },
        { value: "sets_silver", ar: "أطقم فضية", en: "Silver Sets" }
    ],
    bags_standard: [
        { value: "bags_standard_leather", ar: "حقائب جلدية", en: "Leather Bags" },
        { value: "bags_standard_canvas", ar: "حقائب قماشية", en: "Canvas Bags" }
    ],
    bags_wallet: [
        { value: "bags_wallet_leather", ar: "محافظ جلدية", en: "Leather Wallets" },
        { value: "bags_wallet_mini", ar: "محافظ صغيرة", en: "Mini Wallets" }
    ]
};

const DEFAULT_PRODUCTS = [
    {
        id: 1,
        title: "خاتم ملكي ذهبي مرصع بالكريستال",
        category: "rings",
        subcategory: "rings_gold",
        price: 250,
        badge: "الأكثر مبيعاً",
        image: "assets/ring.png",
        hoverImage: "assets/ring_hover.png",
        stock: 15
    },
    {
        id: 2,
        title: "اسوارة كارتييه ذهبية أنيقة",
        category: "bracelets",
        subcategory: "bracelets_gold",
        price: 350,
        badge: "رائجة",
        image: "assets/bracelets.png",
        hoverImage: "assets/bracelets_hover.png",
        stock: 10
    },
    {
        id: 3,
        title: "حلق لؤلؤي أنيق بلمسة ورقية",
        category: "earrings",
        subcategory: "earrings_pearl",
        price: 180,
        badge: "مميز",
        image: "assets/earrings.png",
        hoverImage: "assets/earrings_hover.png",
        stock: 20
    },
    {
        id: 4,
        title: "سلسلة ناعمة مطلية بالذهب مع دلاية قلب زمردي",
        category: "necklaces",
        subcategory: "necklaces_gold",
        price: 320,
        badge: "جديد",
        image: "assets/necklace.png",
        hoverImage: "assets/necklace_hover.png",
        stock: 8
    },
    {
        id: 5,
        title: "طقم كلاسيك فاخر (سلسلة + حلق + خاتم)",
        category: "sets",
        subcategory: "sets_gold",
        price: 650,
        badge: "توفير / باكج",
        image: "assets/necklace.png",
        hoverImage: "assets/necklace_hover.png",
        stock: 5
    },
    {
        id: 6,
        title: "حقيبة كتف نسائية من الجلد الفاخر البيج",
        category: "bags_standard",
        subcategory: "bags_standard_leather",
        price: 550,
        badge: "حصرية",
        image: "assets/bag.png",
        hoverImage: "assets/bag_hover.png",
        stock: 12
    },
    {
        id: 7,
        title: "محفظة جلدية أنيقة للنقود والبطاقات",
        category: "bags_wallet",
        subcategory: "bags_wallet_leather",
        price: 220,
        badge: "جديد",
        image: "assets/bag.png",
        hoverImage: "assets/bag_hover.png",
        stock: 15
    }
];

// ==========================================================================
// 1. إعدادات تخزين البيانات محلياً (Offline LocalStorage Settings)
// ==========================================================================

// إعدادات الواتساب الافتراضية
if (!localStorage.getItem("whatsapp_number") || localStorage.getItem("whatsapp_number") === "201000000000") {
    localStorage.setItem("whatsapp_number", "201019085157");
}

// ==========================================================================
// دوال جلب وحفظ البيانات محلياً
// ==========================================================================
function getProducts() {
    const local = localStorage.getItem("products");
    if (local) {
        try {
            const parsed = JSON.parse(local);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch (e) { }
    }
    return typeof DEFAULT_PRODUCTS !== 'undefined' ? DEFAULT_PRODUCTS : [];
}

function saveProducts(productsList) {
    localStorage.setItem("products", JSON.stringify(productsList));
}

function getWhatsappNumber() {
    return localStorage.getItem("whatsapp_number");
}

function saveWhatsappNumber(num) {
    localStorage.setItem("whatsapp_number", num);
}

function getOrders() {
    return localStorage.getItem("orders") ? JSON.parse(localStorage.getItem("orders")) : [];
}

function saveOrders(ordersList) {
    localStorage.setItem("orders", JSON.stringify(ordersList));
}

// ==========================================================================
// 2. Shopping Cart Logic (برمجة سلة المشتريات)
// ==========================================================================
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cartList) {
    localStorage.setItem("cart", JSON.stringify(cartList));
}

let cart = getCart();

// ==========================================================================
// Translation & Theme State
// ==========================================================================
let currentLanguage = localStorage.getItem("lang") || "ar";
let currentTheme = "dark";

const TRANSLATIONS = {
    ar: {
        title: "Linora | لِينُـورا - للأكسسوارات النسائية والحقائب الفاخرة",
        nav_home: "الرئيسية",
        nav_accessories: "اكسسوارات",
        nav_bags: "حقائب",
        nav_contact: "تواصل معنا",
        hero_subtitle: "تشكيلة صيف 2026",
        hero_title: "تألقي بجمال يخطُف الأنظار",
        hero_desc: "اكتشفي مجموعتنا الفاخرة من الإكسسوارات المصنوعة يدوياً والحقائب المصممة خصيصاً لتناسب ذوقك الرفيع.",
        hero_btn: "تسوقي الآن",
        section_title: "مجموعتنا الفاخرة",
        tab_all: "كل الأقسام",
        tab_accessories: "اكسسوارات",
        tab_bags: "حقائب",
        filter_all: "كل المعروضات",
        filter_accessories_all: "كل الاكسسوارات",
        filter_rings: "خواتم",
        filter_bracelets: "أساور",
        filter_earrings: "حلقان",
        filter_necklaces: "سلاسل",
        filter_sets: "أطقم (باكج 3 قطع)",
        filter_bags_all: "كل الحقائب",
        filter_bags_standard: "حقائب",
        filter_bags_wallet: "محفظة",
        cart_title: "سلة التسوق",
        cart_total_label: "الإجمالي:",
        cart_checkout: "تأكيد الطلب",
        footer_about_desc: "وجهتك الأولى للأناقة والجمال. نوفر لك أرقى تشكيلات الإكسسوارات النسائية والحقائب الفاخرة المنتقاة بعناية فائقة لتضفي لمسة ساحرة على إطلالتك اليومية وفي مناسباتك السعيدة.",
        footer_links_title: "روابط سريعة",
        footer_link_home: "الرئيسية",
        footer_link_cats: "أقسام المتجر",
        footer_link_admin: "لوحة تحكم المتجر ⚙️",
        footer_contact_title: "تواصل معنا",
        social_wa: "واتساب",
        social_ig: "إنستجرام",
        social_fb: "فيسبوك",
        social_tt: "تيك توك",
        footer_copyright: "© 2026 Linora | لِينُـورا للأكسسوارات. جميع الحقوق محفوظة.",
        add_to_cart: "إضافة للسلة",
        no_products: "لا توجد منتجات متوفرة حالياً في هذا القسم.",
        empty_cart: "سلة التسوق فارغة حالياً.",
        pound: "جنيه",
        prompt_name: "من فضلك أدخل اسمك الكامل لتأكيد الطلب:",
        prompt_phone: "من فضلك أدخل رقم هاتفك المحمول للاتصال بك:",
        prompt_address: "من فضلك أدخل عنوان الشحن بالتفصيل (المدينة، اسم الشارع، رقم العمارة):",
        order_wa_title: "👋 *طلب جديد من المتجر الإلكتروني!*\n\n",
        order_wa_cust: "👤 *بيانات العميل:*\n",
        order_wa_name: "• الاسم: ",
        order_wa_phone: "• الهاتف: ",
        order_wa_address: "• العنوان: ",
        order_wa_details: "🛍️ *تفاصيل الطلب:*\n",
        order_wa_qty: "الكمية:",
        order_wa_price: "السعر:",
        order_wa_total: "💰 *إجمالي الحساب:* ",
        order_wa_thanks: "شكراً جزيلاً لطلبك!",
        cart_currency: "جنيه",
        category_rings: "خواتم",
        category_bracelets: "أساور",
        category_earrings: "حلقان",
        category_necklaces: "سلاسل",
        category_sets: "طقم كامل (باكج 3 قطع)",
        category_bags_standard: "حقائب",
        category_bags_wallet: "محفظة",
        subcategory_rings_gold: "خواتم ذهبية",
        subcategory_rings_silver: "خواتم فضية",
        subcategory_rings_diamond: "خواتم الماس",
        subcategory_bracelets_gold: "أساور ذهبية",
        subcategory_bracelets_silver: "أساور فضية",
        subcategory_bracelets_leather: "أساور جلدية",
        subcategory_earrings_gold: "حلقان ذهبية",
        subcategory_earrings_silver: "حلقان فضية",
        subcategory_earrings_pearl: "حلقان لؤلؤ",
        subcategory_necklaces_gold: "سلاسل ذهبية",
        subcategory_necklaces_silver: "سلاسل فضية",
        subcategory_necklaces_choker: "سلاسل شوكر",
        subcategory_sets_gold: "أطقم ذهبية",
        subcategory_sets_silver: "أطقم فضية",
        subcategory_bags_standard_leather: "حقائب جلدية",
        subcategory_bags_standard_canvas: "حقائب قماشية",
        subcategory_bags_wallet_leather: "محافظ جلدية",
        subcategory_bags_wallet_mini: "محافظ صغيرة",
        admin_logout: "تسجيل الخروج",
        admin_back_store: "← العودة للمتجر",
        admin_title: "لوحة تحكم المتجر",
        admin_subtitle: "مرحباً بك! هنا يمكنك متابعة طلبات العملاء وتعديل منتجات المعرض بسهولة بدون أكواد.",
        admin_orders_title: "📋 طلبات العملاء الواردة",
        admin_th_customer: "العميل والاتصال",
        admin_th_address: "العنوان",
        admin_th_products: "المنتجات المطلوبة",
        admin_th_total: "إجمالي الحساب",
        admin_th_action: "حالة الطلب / إجراء",
        admin_settings_title: "⚙️ إعدادات استقبال الطلبات",
        admin_wa_label: "رقم الواتساب الخاص بك:",
        admin_wa_help: "اكتب الرقم كاملاً مع رمز الدولة وبدون علامة + (مثال لمصر: 2010xxxxxxxx، السعودية: 966xxxxxxxxx).",
        admin_save_settings: "حفظ الإعدادات",
        admin_add_product_title: "✨ إضافة منتج جديد للمعرض",
        admin_prod_name_label: "اسم المنتج:",
        admin_prod_price_label: "سعر المنتج (جنيه):",
        admin_prod_cat_label: "قسم المنتج:",
        admin_prod_badge_label: "شارة المنتج (اختياري):",
        admin_prod_img_label: "رابط صورة المنتج (اختياري):",
        admin_prod_img_help: "اتركها فارغة ليتم وضع صورة افتراضية حسب القسم تلقائياً.",
        admin_add_product_btn: "إضافة المنتج الآن",
        admin_manage_products_title: "🛍️ المنتجات المعروضة حالياً",
        login_title: "لوحة التحكم",
        login_subtitle: "يرجى تسجيل الدخول للمتابعة",
        login_error: "اسم المستخدم أو كلمة المرور غير صحيحة!",
        login_user_label: "اسم المستخدم:",
        login_pass_label: "كلمة المرور:",
        login_btn: "دخول",
        admin_no_orders: "لا توجد طلبات مسجلة حتى الآن.",
        admin_delete_order_confirm: "هل أنت متأكد من رغبتك في حذف هذا الطلب؟",
        admin_delete_product_confirm: "هل أنت متأكد من رغبتك في حذف هذا المنتج؟",
        admin_delete: "حذف",
        admin_saved_wa: "تم حفظ رقم الواتساب بنجاح!",
        admin_added_prod: "تم إضافة المنتج بنجاح!",
        admin_prod_stock_label: "عدد القطع في المخزون (الستوك):",
        stock_label: "القطع المتاحة:",
        out_of_stock: "نفذت الكمية",
        admin_edit_price: "السعر",
        admin_edit_stock: "الستوك",
        not_enough_stock: "عذراً، لا توجد كمية كافية في المخزون!"
    },
    en: {
        title: "Linora | Accessories & Luxury Bags",
        nav_home: "Home",
        nav_accessories: "Accessories",
        nav_bags: "Bags",
        nav_contact: "Contact Us",
        hero_subtitle: "Summer Collection 2026",
        hero_title: "Shine with Captivating Beauty",
        hero_desc: "Discover our premium collection of handmade accessories and designer bags custom made to suit your high-class taste.",
        hero_btn: "Shop Now",
        section_title: "Our Premium Collection",
        tab_all: "All Sections",
        tab_accessories: "Accessories",
        tab_bags: "Bags",
        filter_all: "All Items",
        filter_accessories_all: "All Accessories",
        filter_rings: "Rings",
        filter_bracelets: "Bracelets",
        filter_earrings: "Earrings",
        filter_necklaces: "Necklaces",
        filter_sets: "Sets (3pcs Package)",
        filter_bags_all: "All Bags",
        filter_bags_standard: "Bags",
        filter_bags_wallet: "Wallet",
        cart_title: "Shopping Cart",
        cart_total_label: "Total:",
        cart_checkout: "Confirm Order",
        footer_about_desc: "Your premier destination for elegance and beauty. We provide the finest selections of women's accessories and luxury handbags carefully selected to add a charming touch to your daily look and happy occasions.",
        footer_links_title: "Quick Links",
        footer_link_home: "Home",
        footer_link_cats: "Store Sections",
        footer_link_admin: "Store Dashboard ⚙️",
        footer_contact_title: "Contact Us",
        social_wa: "WhatsApp",
        social_ig: "Instagram",
        social_fb: "Facebook",
        social_tt: "TikTok",
        footer_copyright: "© 2026 Linora. All rights reserved.",
        add_to_cart: "Add to Cart",
        no_products: "No products available in this section.",
        empty_cart: "Your shopping cart is currently empty.",
        pound: "EGP",
        prompt_name: "Please enter your full name to confirm the order:",
        prompt_phone: "Please enter your mobile phone number:",
        prompt_address: "Please enter your detailed shipping address (City, Street, Building No.):",
        order_wa_title: "👋 *New Order from Online Store!*\n\n",
        order_wa_cust: "👤 *Customer Details:*\n",
        order_wa_name: "• Name: ",
        order_wa_phone: "• Phone: ",
        order_wa_address: "• Address: ",
        order_wa_details: "🛍️ *Order Details:*\n",
        order_wa_qty: "Qty: ",
        order_wa_price: "Price: ",
        order_wa_total: "💰 *Total Amount:* ",
        order_wa_thanks: "Thank you so much for your order!",
        cart_currency: "EGP",
        category_rings: "Rings",
        category_bracelets: "Bracelets",
        category_earrings: "Earrings",
        category_necklaces: "Necklaces",
        category_sets: "Full Set (3pcs Package)",
        category_bags_standard: "Bags",
        category_bags_wallet: "Wallet",
        subcategory_rings_gold: "Golden Rings",
        subcategory_rings_silver: "Silver Rings",
        subcategory_rings_diamond: "Diamond Rings",
        subcategory_bracelets_gold: "Golden Bracelets",
        subcategory_bracelets_silver: "Silver Bracelets",
        subcategory_bracelets_leather: "Leather Bracelets",
        subcategory_earrings_gold: "Golden Earrings",
        subcategory_earrings_silver: "Silver Earrings",
        subcategory_earrings_pearl: "Pearl Earrings",
        subcategory_necklaces_gold: "Golden Necklaces",
        subcategory_necklaces_silver: "Silver Necklaces",
        subcategory_necklaces_choker: "Choker Necklaces",
        subcategory_sets_gold: "Golden Sets",
        subcategory_sets_silver: "Silver Sets",
        subcategory_bags_standard_leather: "Leather Bags",
        subcategory_bags_standard_canvas: "Canvas Bags",
        subcategory_bags_wallet_leather: "Leather Wallets",
        subcategory_bags_wallet_mini: "Mini Wallets",
        admin_logout: "Logout",
        admin_back_store: "← Back to Store",
        admin_title: "Store Dashboard",
        admin_subtitle: "Welcome! Here you can monitor customer orders and easily edit showcase products without coding.",
        admin_orders_title: "📋 Incoming Customer Orders",
        admin_th_customer: "Customer & Contact",
        admin_th_address: "Address",
        admin_th_products: "Ordered Items",
        admin_th_total: "Total Price",
        admin_th_action: "Order Status / Action",
        admin_settings_title: "⚙️ Order Reception Settings",
        admin_wa_label: "Your WhatsApp number:",
        admin_wa_help: "Type the full number with country code and no + sign (e.g. Egypt: 2010xxxxxxxx, Saudi: 966xxxxxxxxx).",
        admin_save_settings: "Save Settings",
        admin_add_product_title: "✨ Add New Product to Showcase",
        admin_prod_name_label: "Product Name:",
        admin_prod_price_label: "Product Price (EGP):",
        admin_prod_cat_label: "Product Section:",
        admin_prod_badge_label: "Product Badge (Optional):",
        admin_prod_img_label: "Product Image URL (Optional):",
        admin_prod_img_help: "Leave empty to set a default section image automatically.",
        admin_add_product_btn: "Add Product Now",
        admin_manage_products_title: "🛍️ Currently Showcase Products",
        login_title: "Control Panel",
        login_subtitle: "Please log in to continue",
        login_error: "Incorrect username or password!",
        login_user_label: "Username:",
        login_pass_label: "Password:",
        login_btn: "Login",
        admin_no_orders: "No orders registered yet.",
        admin_delete_order_confirm: "Are you sure you want to delete this order?",
        admin_delete_product_confirm: "Are you sure you want to delete this product?",
        admin_delete: "Delete",
        admin_saved_wa: "WhatsApp number saved successfully!",
        admin_added_prod: "Product added successfully!",
        admin_prod_stock_label: "Stock Quantity:",
        stock_label: "Stock Available:",
        out_of_stock: "Out of Stock",
        admin_edit_price: "Price",
        admin_edit_stock: "Stock",
        not_enough_stock: "Sorry, not enough stock available!"
    }
};

function getTranslation(key) {
    try {
        const customTrans = JSON.parse(localStorage.getItem("custom_translations")) || {};
        if (customTrans[key]) {
            return customTrans[key];
        }
    } catch (e) { }
    return TRANSLATIONS[currentLanguage][key] || key;
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem("lang", lang);
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    // Translate title
    document.title = getTranslation("title");

    // Translate elements
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = getTranslation(key);
    });

    // Translate placeholders
    document.querySelectorAll("[placeholder]").forEach(el => {
        if (el.id === "prod-title") {
            el.setAttribute("placeholder", currentLanguage === "ar" ? "مثال: سلسلة ذهبية ناعمة" : "e.g. Elegant Gold Necklace");
        } else if (el.id === "prod-price") {
            el.setAttribute("placeholder", currentLanguage === "ar" ? "250" : "250");
        } else if (el.id === "prod-badge") {
            el.setAttribute("placeholder", currentLanguage === "ar" ? "مثال: الأكثر مبيعاً، جديد، عرض" : "e.g. Best Seller, New, Sale");
        } else if (el.id === "prod-image") {
            el.setAttribute("placeholder", currentLanguage === "ar" ? "مثال: assets/ring.png" : "e.g. assets/ring.png");
        } else if (el.id === "admin-wa-number") {
            el.setAttribute("placeholder", "201019085157");
        } else if (el.id === "login-username") {
            el.setAttribute("placeholder", currentLanguage === "ar" ? "اسم المستخدم" : "Username");
        } else if (el.id === "login-password") {
            el.setAttribute("placeholder", currentLanguage === "ar" ? "كلمة المرور" : "Password");
        }
    });

    // Update button text
    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
        langBtn.textContent = lang === "ar" ? "EN" : "العربية";
    }

    // Re-render storefront components
    if (productsGrid) {
        const activeFilterBtn = document.querySelector(".filter-btn.active");
        const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";
        renderProducts(currentFilter);
    }

    // Re-render admin components if present
    if (document.getElementById("admin-orders-table")) {
        renderAdminOrders();
        renderAdminProducts();
    }

    updateCartUI();
}

function setTheme(theme) {
    currentTheme = "dark";
    localStorage.setItem("theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
}

// DOM Elements (Only search if they exist on the page)
const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartToggleBtn = document.getElementById("cart-toggle-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountElements = document.querySelectorAll(".cart-count");
const cartTotalElement = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    // Apply saved language & theme
    setLanguage(currentLanguage);
    setTheme(currentTheme);

    // Setup toggle listeners
    const langToggleBtn = document.getElementById("lang-toggle-btn");
    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            setLanguage(currentLanguage === "ar" ? "en" : "ar");
        });
    }

    // Only run storefront logic if storefront elements exist
    if (productsGrid || cartDrawer) {
        setupStorefrontEventListeners();

        // Handle accessories.html initial state and subcategory query parameters
        if (window.location.pathname.includes("accessories.html")) {
            const urlParams = new URLSearchParams(window.location.search);
            const filterParam = urlParams.get("filter");
            if (filterParam) {
                filterByGroup('accessories');
                filterProductsByCategory(filterParam);
            } else {
                filterByGroup('accessories');
            }
        }

        // Handle bags.html initial state and subcategory query parameters
        if (window.location.pathname.includes("bags.html")) {
            const urlParams = new URLSearchParams(window.location.search);
            const filterParam = urlParams.get("filter");
            if (filterParam) {
                filterByGroup('bags');
                filterProductsByCategory(filterParam);
            } else {
                filterByGroup('bags');
            }
        }
    }

    // Smooth scroll to top for home navigation links
    const homeLinks = document.querySelectorAll('[data-i18n="nav_home"]');
    homeLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            if (!window.location.pathname.includes("index.html") && window.location.pathname !== "/" && window.location.pathname !== "") {
                window.location.href = "index.html";
            } else {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    });
});

// Render products dynamically on frontpage
function renderProducts(filter = "all") {
    if (!productsGrid) return;
    productsGrid.innerHTML = "";

    const isAccessoriesPage = window.location.pathname.includes("accessories.html");
    const isBagsPage = window.location.pathname.includes("bags.html");

    if (filter === "all") {
        if (isAccessoriesPage) filter = "accessories_all";
        else if (isBagsPage) filter = "bags_all";
    }

    const currentProducts = getProducts();
    let filteredProducts = currentProducts;

    if (filter === "accessories_all") {
        const accessoryCategories = ["rings", "bracelets", "earrings", "necklaces", "sets"];
        filteredProducts = currentProducts.filter(p => accessoryCategories.includes(p.category));
    } else if (filter === "bags_all") {
        const bagCategories = ["bags_standard", "bags_wallet"];
        filteredProducts = currentProducts.filter(p => bagCategories.includes(p.category));
    } else if (filter !== "all") {
        filteredProducts = currentProducts.filter(p => p.category === filter || p.subcategory === filter);
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px 0;">${getTranslation("no_products")}</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        let displayTitle = product.title;
        if (currentLanguage === "en") {
            if (product.title === "خاتم ملكي ذهبي مرصع بالكريستال") displayTitle = "Royal Golden Crystal Ring";
            else if (product.title === "اسوارة كارتييه ذهبية أنيقة" || product.title === "غويشة كارتييه ذهبية أنيقة") displayTitle = "Elegant Cartier Gold Bracelet";
            else if (product.title === "حلق لؤلؤي أنيق بلمسة ورقية") displayTitle = "Elegant Pearl Earrings";
            else if (product.title === "سلسلة ناعمة مطلية بالذهب مع دلاية قلب زمردي") displayTitle = "Gold Plated Necklace with Emerald Heart";
            else if (product.title === "طقم كلاسيك فاخر (سلسلة + حلق + خاتم)") displayTitle = "Luxury Classic Set (Necklace + Earrings + Ring)";
            else if (product.title === "حقيبة كتف نسائية من الجلد الفاخر البيج") displayTitle = "Beige Luxury Leather Shoulder Bag";
            else if (product.title === "محفظة جلدية أنيقة للنقود والبطاقات") displayTitle = "Elegant Leather Wallet";
        }

        const categoryKey = `category_${product.category}`;
        const translatedCat = getTranslation(categoryKey);

        const stockCount = product.stock !== undefined ? product.stock : 10;
        const isOutOfStock = stockCount <= 0;
        const stockHtml = isOutOfStock
            ? `<span style="color: #ef4444; font-size: 13px; font-weight: bold; display: block; margin-bottom: 8px;">${getTranslation("out_of_stock")}</span>`
            : `<span style="color: var(--text-muted); font-size: 13px; display: block; margin-bottom: 8px;">${getTranslation("stock_label")} ${stockCount}</span>`;

        const hoverImg = product.hoverImage || product.image;
        card.innerHTML = `
            <a href="product.html?id=${product.id}" style="text-decoration: none; color: inherit; display: block;">
                <div class="product-img-holder">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                    <img src="${product.image}" alt="${displayTitle}" class="main-prod-img" onerror="this.src='https://placehold.co/400x400?text=منتج'">
                    <img src="${hoverImg}" alt="${displayTitle} hover" class="product-img-hover" onerror="this.style.display='none'">
                </div>
            </a>
            <div class="product-details">
                <span class="product-category">${translatedCat}</span>
                <h4 class="product-title">
                    <a href="product.html?id=${product.id}" style="text-decoration: none; color: inherit;">${displayTitle}</a>
                </h4>
                ${stockHtml}
                <div class="product-price">
                    ${product.price} <span>${getTranslation("cart_currency")}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" ${isOutOfStock ? 'disabled style="opacity: 0.6; cursor: not-allowed;"' : ''}>
                    <span>${isOutOfStock ? getTranslation("out_of_stock") : getTranslation("add_to_cart")}</span>
                    <i class="cart-plus-icon fa-solid fa-cart-plus"></i>
                </button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function getCategoryArabicName(category) {
    const categoryKey = `category_${category}`;
    return getTranslation(categoryKey);
}

window.filterByGroup = function (group) {
    const groupTabs = document.querySelectorAll(".group-tab");
    groupTabs.forEach(tab => {
        if (tab.getAttribute("data-group") === group) {
            tab.classList.add("active");
        } else {
            tab.classList.remove("active");
        }
    });

    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        const btnGroup = btn.getAttribute("data-group");
        if (btnGroup === group) {
            btn.style.display = "inline-block";
        } else {
            btn.style.display = "none";
        }
    });

    let defaultFilter = "all";
    if (group === "accessories") defaultFilter = "accessories_all";
    if (group === "bags") defaultFilter = "bags_all";

    filterProductsByCategory(defaultFilter);
};

window.filterProductsByCategory = function (category) {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        if (btn.getAttribute("data-filter") === category) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    renderNestedSubfilters(category);
    renderProducts(category);
};

function renderNestedSubfilters(parentCategory) {
    const nestedContainer = document.getElementById("nested-filter-container");
    if (!nestedContainer) return;

    nestedContainer.innerHTML = "";
    const subcats = SUBCATEGORIES[parentCategory];
    if (!subcats) {
        nestedContainer.style.display = "none";
        return;
    }

    nestedContainer.style.display = "flex";

    const allBtn = document.createElement("button");
    allBtn.className = "filter-btn active";
    allBtn.style.padding = "6px 14px";
    allBtn.style.fontSize = "12px";
    allBtn.style.borderRadius = "20px";
    allBtn.style.border = "1px solid var(--primary-color)";
    allBtn.style.backgroundColor = "var(--primary-color)";
    allBtn.style.color = "#ffffff";
    allBtn.style.cursor = "pointer";
    allBtn.textContent = currentLanguage === "ar" ? "الكل" : "All";
    allBtn.addEventListener("click", () => {
        const btns = nestedContainer.querySelectorAll("button");
        btns.forEach(b => {
            b.classList.remove("active");
            b.style.backgroundColor = "transparent";
            b.style.color = "var(--text-main)";
            b.style.borderColor = "var(--border-color)";
        });
        allBtn.classList.add("active");
        allBtn.style.backgroundColor = "var(--primary-color)";
        allBtn.style.color = "#ffffff";
        allBtn.style.borderColor = "var(--primary-color)";

        renderProducts(parentCategory);
    });
    nestedContainer.appendChild(allBtn);

    subcats.forEach(sub => {
        const btn = document.createElement("button");
        btn.className = "filter-btn";
        btn.style.padding = "6px 14px";
        btn.style.fontSize = "12px";
        btn.style.borderRadius = "20px";
        btn.style.border = "1px solid var(--border-color)";
        btn.style.backgroundColor = "transparent";
        btn.style.color = "var(--text-main)";
        btn.style.cursor = "pointer";
        btn.style.transition = "var(--transition-smooth)";
        btn.textContent = currentLanguage === "ar" ? sub.ar : sub.en;

        btn.addEventListener("click", () => {
            const btns = nestedContainer.querySelectorAll("button");
            btns.forEach(b => {
                b.classList.remove("active");
                b.style.backgroundColor = "transparent";
                b.style.color = "var(--text-main)";
                b.style.borderColor = "var(--border-color)";
            });
            btn.classList.add("active");
            btn.style.backgroundColor = "var(--primary-color)";
            btn.style.color = "#ffffff";
            btn.style.borderColor = "var(--primary-color)";

            renderProducts(sub.value);
        });
        nestedContainer.appendChild(btn);
    });
}

function setupStorefrontEventListeners() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(button => {
        button.addEventListener("click", (e) => {
            const filterValue = e.target.getAttribute("data-filter");
            filterProductsByCategory(filterValue);
        });
    });

    if (cartToggleBtn) {
        cartToggleBtn.addEventListener("click", () => document.body.classList.add("cart-open"));
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener("click", () => document.body.classList.remove("cart-open"));
    }
    if (cartOverlay) {
        cartOverlay.addEventListener("click", () => document.body.classList.remove("cart-open"));
    }
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", processCheckout);
    }
}

window.addToCart = function (productId) {
    const currentProducts = getProducts();
    const product = currentProducts.find(p => p.id === productId);
    if (!product) return;

    const stockCount = product.stock !== undefined ? product.stock : 10;
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        if (cartItem.quantity >= stockCount) {
            alert(getTranslation("not_enough_stock"));
            return;
        }
        cartItem.quantity += 1;
    } else {
        if (stockCount <= 0) {
            alert(getTranslation("not_enough_stock"));
            return;
        }
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartUI();
    document.body.classList.add("cart-open");
};

window.changeQuantity = function (productId, delta) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) return;

    if (delta > 0) {
        const currentProducts = getProducts();
        const product = currentProducts.find(p => p.id === productId);
        const stockCount = product && product.stock !== undefined ? product.stock : 10;

        if (cartItem.quantity >= stockCount) {
            alert(getTranslation("not_enough_stock"));
            return;
        }
    }

    cartItem.quantity += delta;

    if (cartItem.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart(cart);
        updateCartUI();
    }
};

window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartUI();
};

function updateCartUI() {
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="cart-empty-message">${getTranslation("empty_cart")}</div>`;
        if (checkoutBtn) checkoutBtn.style.display = "none";
    } else {
        if (checkoutBtn) checkoutBtn.style.display = "flex";

        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;

            let displayTitle = item.title;
            if (currentLanguage === "en") {
                if (item.title === "خاتم ملكي ذهبي مرصع بالكريستال") displayTitle = "Royal Golden Crystal Ring";
                else if (item.title === "اسوارة كارتييه ذهبية أنيقة" || item.title === "غويشة كارتييه ذهبية أنيقة") displayTitle = "Elegant Cartier Gold Bracelet";
                else if (item.title === "حلق لؤلؤي أنيق بلمسة ورقية") displayTitle = "Elegant Pearl Earrings";
                else if (item.title === "سلسلة ناعمة مطلية بالذهب مع دلاية قلب زمردي") displayTitle = "Gold Plated Necklace with Emerald Heart";
                else if (item.title === "طقم كلاسيك فاخر (سلسلة + حلق + خاتم)") displayTitle = "Luxury Classic Set";
                else if (item.title === "حقيبة كتف نسائية من الجلد الفاخر البيج") displayTitle = "Beige Luxury Leather Shoulder Bag";
                else if (item.title === "محفظة جلدية أنيقة للنقود والبطاقات") displayTitle = "Elegant Leather Wallet";
            }

            const itemElement = document.createElement("div");
            itemElement.className = "cart-item";
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${displayTitle}" class="cart-item-img" onerror="this.src='https://placehold.co/100x100?text=منتج'">
                <div class="cart-item-info">
                    <h5 class="cart-item-title">${displayTitle}</h5>
                    <div class="cart-item-price">${item.price} ${getTranslation("cart_currency")}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartCountElements.forEach(el => {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? "flex" : "none";
    });

    if (cartTotalElement) {
        cartTotalElement.textContent = totalPrice + " " + getTranslation("cart_currency");
    }
}

function processCheckout() {
    if (cart.length === 0) return;
    window.location.href = "checkout.html";
}