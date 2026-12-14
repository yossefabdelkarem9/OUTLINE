const seedProducts = [
  {
    id: "p1",
    name: "Core Oversized Hoodie",
    category: "hoodie",
    categoryName: "هودي",
    price: 1890,
    stock: 18,
    badge: "الأكثر مبيعًا",
    colors: ["#393b36", "#beb9ae", "#6a7660"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    description: "هودي بقصة واسعة وخامة قطنية ناعمة."
  },
  {
    id: "p2",
    name: "Outline Heavy Crew",
    category: "crewneck",
    categoryName: "سويتشيرت",
    price: 1590,
    stock: 12,
    badge: "جديد",
    colors: ["#d4cfc3", "#343530"],
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85",
    description: "سويتشيرت ثقيل بتفاصيل بسيطة."
  },
  {
    id: "p3",
    name: "Off Grid Zip Hoodie",
    category: "hoodie",
    categoryName: "هودي",
    price: 2190,
    stock: 7,
    badge: "كمية محدودة",
    colors: ["#81786a", "#242522"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    description: "هودي بسحاب كامل لطبقات مرنة."
  },
  {
    id: "p4",
    name: "Everyday Boxy Sweat",
    category: "crewneck",
    categoryName: "سويتشيرت",
    price: 1490,
    stock: 22,
    badge: "",
    colors: ["#b6b4aa", "#81796d", "#33342f"],
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
    description: "قصة مريحة وخامة يومية سهلة التنسيق."
  }
];

const initialOrders = [
  { id: "OL-1048", customer: "مريم أحمد", email: "maryam@email.com", phone: "010 1234 5678", address: "الزمالك، القاهرة", product: "Core Oversized Hoodie", qty: 1, total: 1890, status: "pending", date: "اليوم، 10:42 ص" },
  { id: "OL-1047", customer: "عمر خالد", email: "omar@email.com", phone: "011 1234 5678", address: "المعادي، القاهرة", product: "Off Grid Zip Hoodie", qty: 1, total: 2190, status: "processing", date: "اليوم، 09:18 ص" },
  { id: "OL-1046", customer: "سلمى محمد", email: "salma@email.com", phone: "012 1234 5678", address: "الإسكندرية", product: "Outline Heavy Crew", qty: 2, total: 3180, status: "shipped", date: "أمس، 06:35 م" },
  { id: "OL-1045", customer: "يوسف علي", email: "youssef@email.com", phone: "010 9988 7766", address: "مدينة نصر، القاهرة", product: "Everyday Boxy Sweat", qty: 1, total: 1490, status: "delivered", date: "أمس، 02:10 م" }
];

const englishText = {
  "الشحن مجاني للطلبات فوق ٢٬٥٠٠ جنيه": "Free shipping on orders over EGP 2,500",
  "مجموعة FW / 25 وصلت": "The FW / 25 collection has arrived",
  "فتح القائمة": "Open menu", "لوحة الإدارة": "Admin dashboard", "حقيبة التسوق": "Shopping bag",
  "المجموعة": "Collection", "حكايتنا": "Our story", "تواصل معنا": "Contact",
  "خارج": "OUT OF", "الخط": "LINE", "تمامًا.": "YOUR LINE.",
  "قطع أساسية، بتفاصيل مش عادية.": "Everyday essentials, with a different point of view.",
  "مصممة لحركتك، ومزاجك، وكل يوم.": "Made for your movement, your mood, every day.",
  "اكتشف المجموعة": "Explore the collection", "مصنوع عشان يفضل": "Made to last",
  "مصنوع بحب في مصر": "Made with love in Egypt", "راحة من أول لبسة": "Comfort from the first wear",
  "خليك على طبيعتك": "Stay true to yourself", "قيم العلامة": "Our values",
  "اختيارات الموسم": "Season picks", "المجموعة الجديدة": "The new collection",
  "القطع اللي هتلبسها على طول.": "The pieces you'll keep reaching for.",
  "ومش هتزهق منها.": "And never get tired of.",
  "كل القطع": "All pieces", "هوديز": "Hoodies", "سويتشيرتس": "Sweatshirts",
  "الأحدث أولًا": "Newest first", "الأقدم أولًا": "Oldest first", "أضف للحقيبة": "Add to bag",
  "نفدت الكمية": "Sold out", "الأكثر مبيعًا": "Bestseller", "جديد": "New",
  "كمية محدودة": "Limited stock", "هودي": "Hoodie", "سويتشيرت": "Sweatshirt",
  "قطن ثقيل": "Heavy cotton", "مفيش منتجات في القسم ده حاليًا.": "No products in this collection yet.",
  "مصممة في القاهرة، لكل حتة.": "Designed in Cairo, made to go anywhere.",
  "اقرأ حكاية OUTLINE": "Read the OUTLINE story", "مش مجرد لبس": "More than clothes",
  "إلبس اللي": "Wear what", "يشبهك": "feels like you",
  "OUTLINE مساحة لكل شخص بيختار طريقه بنفسه. بنعمل قطع مريحة، بخامات تعيش، وتصميمات تسيبلك مساحة تكون أنت.":
    "OUTLINE is for everyone choosing their own way. We make comfortable, lasting pieces that leave room for you to be yourself.",
  "اعرف أكتر عن المجموعة": "Learn more about the collection", "خليك في الصورة": "Stay in the loop",
  "أول ما الجديد": "When something new", "ينزل، هتعرف.": "drops, you'll know.",
  "بريدك الإلكتروني": "Your email address", "اشترك": "Subscribe", "من غير إزعاج. وعد.": "No spam. Promise.",
  "ملابس خارج الخط.": "Wear outside the lines.", "مصنوعة عشان تعيش.": "Made to last.",
  "تصفح": "Explore", "مساعدتك": "Need help?", "تابعنا": "Follow us",
  "تواصل معنا": "Contact us", "الشحن والاستبدال": "Shipping & returns", "دليل المقاسات": "Size guide",
  "دخول الإدارة": "Admin login", "جميع الحقوق محفوظة.": "All rights reserved.",
  "صُنع بحب في مصر": "Made with love in Egypt", "العودة للمتجر": "Back to store",
  "مساحة الإدارة": "Admin space", "مسؤول المتجر": "Store admin", "إدارة OUTLINE": "OUTLINE management",
  "مساحة العمل /": "Workspace /", "المتجر نشط": "Store is live",
  "نظرة عامة": "Overview", "الطلبات": "Orders", "المنتجات": "Products", "إعدادات المتجر": "Store settings",
  "أهلاً بعودتك 👋": "Welcome back 👋", "إليك ملخص سريع لأداء متجرك.": "Here's a quick look at how your store is doing.",
  "إضافة منتج": "Add product", "إجمالي المبيعات": "Total sales", "الطلبات": "Orders",
  "منتجات المتجر": "Store products", "طلبات جديدة": "New orders", "تحتاج المتابعة": "Needs attention",
  "مخزون منخفض": "Low stock", "نظرة على المبيعات": "Sales overview", "آخر ١٢ أسبوعًا": "Last 12 weeks",
  "إجمالي الإيرادات": "Total revenue", "هذا الشهر": "This month", "أحدث الطلبات": "Recent orders",
  "عرض الكل": "View all", "لا توجد طلبات حتى الآن.": "No orders yet.",
  "كل الطلبات": "All orders", "تابع طلبات العملاء وحدّث حالتها.": "Track customer orders and update their status.",
  "ابحث برقم الطلب أو اسم العميل...": "Search by order number or customer name...",
  "كل الحالات": "All statuses", "رقم الطلب": "Order ID", "العميل": "Customer", "المنتجات": "Products",
  "التاريخ": "Date", "الإجمالي": "Total", "الحالة": "Status", "إجراء": "Action",
  "مفيش طلبات مطابقة.": "No matching orders.", "قيد التجهيز": "Processing", "تم الشحن": "Shipped",
  "تم التسليم": "Delivered", "ملغي": "Cancelled", "تحديث حالة": "Update status",
  "منتجات متجرك": "Your products", "أضف المنتجات وعدّل الأسعار والمخزون.": "Add products and manage pricing and inventory.",
  "ابحث عن منتج...": "Search products...", "قطعة في المخزون": "items in stock",
  "التصنيف": "Category", "السعر": "Price", "المخزون": "Inventory", "متوفر": "In stock",
  "نفد المخزون": "Out of stock", "تعديل": "Edit", "حذف": "Delete",
  "مفيش منتجات. أضف أول منتج للمتجر.": "No products yet. Add your first product.",
  "تحكم في معلومات متجرك وسياسات الشحن.": "Manage your store information and shipping policies.",
  "معلومات المتجر": "Store information", "البيانات الأساسية التي تظهر لعملائك.": "Basic details your customers see.",
  "اسم المتجر": "Store name", "البريد الإلكتروني": "Email address", "رسالة الشريط العلوي": "Announcement bar message",
  "الشحن والطلبات": "Shipping & orders", "حدد رسوم التوصيل وحد الشحن المجاني.": "Set delivery fees and the free-shipping threshold.",
  "رسوم الشحن (ج.م)": "Shipping fee (EGP)", "الشحن المجاني من (ج.م)": "Free shipping over (EGP)",
  "إظهار المنتجات غير المتوفرة": "Show out-of-stock products", "تفعيل إشعارات الطلبات": "Enable order notifications",
  "حفظ التغييرات": "Save changes", "تعديل المنتج": "Edit product", "إضافة منتج جديد": "Add a new product",
  "اسم المنتج": "Product name", "الكمية المتاحة": "Available quantity", "شارة المنتج": "Product badge",
  "رابط الصورة": "Image URL", "وصف مختصر": "Short description", "حفظ المنتج": "Save product",
  "إلغاء": "Cancel", "هل تريد حذف": "Delete", "اتضاف لحقيبتك بنجاح.": "Added to your bag.",
  "الكمية غير متوفرة حاليًا.": "This item is currently unavailable.",
  "وصلت للكمية المتاحة من المنتج.": "You've reached the available stock.",
  "لسه ما اخترتش حاجة.": "Your bag is empty for now.", "حقيبتك": "Your bag", "اختياراتك": "Your picks",
  "الشحن مجاني على طلبك!": "Your order ships free!", "تأكيد الطلب": "Place order",
  "تأكيد الطلب —": "Place order —", "خطوة أخيرة": "One last step", "بيانات التوصيل": "Delivery details",
  "اكتب بياناتك، وهنكلمك لتأكيد الطلب.": "Enter your details and we'll call to confirm your order.",
  "الاسم بالكامل": "Full name", "رقم الموبايل": "Phone number", "اختياري": "optional",
  "عنوان التوصيل بالتفصيل": "Full delivery address", "الإجمالي شامل الشحن": "Total including shipping",
  "الدفع عند الاستلام · التوصيل داخل مصر": "Cash on delivery · Delivery within Egypt",
  "اكتب اسمك لإكمال الطلب.": "Enter your name to continue.", "اكتب رقم الموبايل لإكمال الطلب.": "Enter your phone number to continue.",
  "اكتب عنوان التوصيل لإكمال الطلب.": "Enter your delivery address to continue.",
  "تم تسجيل طلبك! هنتواصل معاك قريبًا.": "Your order is in! We'll be in touch soon.",
  "تم تحديث حالة الطلب.": "Order status updated.", "تم حفظ إعدادات المتجر.": "Store settings saved.",
  "تم تحديث بيانات المنتج.": "Product updated.", "تمت إضافة المنتج بنجاح.": "Product added successfully.",
  "تم حذف المنتج.": "Product deleted.", "شكرًا! هنبعتلك كل جديد.": "Thanks! We'll keep you posted.",
  "اللون": "Color", "المقاس": "Size", "دليل المقاسات": "Size guide", "عرض التفاصيل": "View details",
  "أضف للحقيبة —": "Add to bag —", "اختار مقاس": "Choose a size", "جدول المقاسات": "Size chart",
  "اللون والصور": "Color & photos", "أضف لونًا": "Add color", "صور هذا اللون": "Images for this color",
  "رفع صور": "Upload photos", "اسم اللون": "Color name", "اختر اللون": "Choose a color",
  "افصل روابط الصور بفاصلة أو سطر جديد.": "Separate image URLs with commas or new lines.",
  "المقاسات المتاحة (افصل بفاصلة)": "Available sizes (comma-separated)",
  "شرح المقاسات": "Size guide / fit notes", "اسم Cloudinary": "Cloudinary cloud name",
  "Unsigned upload preset": "Unsigned upload preset", "حساب Cloudinary غير مضبوط. أضف اسم Cloudinary واسم الرفع preset من إعدادات المتجر أولًا.":
    "Cloudinary isn't configured. Add your cloud name and upload preset in Store settings first.",
  "تعذر تحميل Cloudinary Upload Widget. حدّث الصفحة وحاول مرة أخرى.": "Cloudinary Upload Widget could not load. Refresh and try again.",
  "حصل خطأ أثناء رفع الصورة.": "An error occurred while uploading the image.",
  "إعداد الرفع المجاني": "Free upload setup",
  "أنشئ Upload preset من Cloudinary Console واجعله Unsigned، ثم أدخل Cloud name واسم preset هنا. الرفع غير الموقّع مناسب للنموذج الأولي؛ قيد الصيغ والحجم والمجلدات من إعدادات preset، وللنشر الفعلي استخدم رفعًا موقّعًا عبر خادم.":
    "Create an unsigned upload preset in your Cloudinary Console, then enter your cloud name and preset here. Unsigned uploads suit a prototype; restrict formats, size, and folders in the preset. For production, use signed uploads through a server.",
  "من Cloudinary Console": "From Cloudinary Console"
};

const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
let language = localStorage.getItem("outline-language") || "ar";
let theme = localStorage.getItem("outline-theme") || "light";
let selectedProductVariant = 0;
let selectedProductSize = "";

const readStore = (key, fallback) => {
  try {
    const saved = localStorage.getItem(`outline-${key}`);
    return saved ? JSON.parse(saved) : structuredClone(fallback);
  } catch (error) {
    console.error(`Unable to load ${key} from local storage`, error);
    return structuredClone(fallback);
  }
};
let products = readStore("products", seedProducts).map((product) => ({
  ...product,
  sizes: product.sizes || ["S", "M", "L", "XL"],
  sizeGuide: product.sizeGuide || "قصة واسعة ومريحة. اختار مقاسك المعتاد.",
  variants: product.variants?.length ? product.variants : (product.colors || ["#393b36"]).map((color, index) => ({
    id: `color-${index + 1}`,
    name: ["أسود", "رمادي", "زيتي", "بيج"][index % 4],
    color,
    images: [product.image],
    stock: product.stock
  }))
}));
let orders = readStore("orders", initialOrders);
let cart = readStore("cart", []);
let settings = readStore("settings", { storeName: "OUTLINE", email: "hello@outline-eg.com", shipping: 75, freeShipping: 2500, message: "الشحن مجاني للطلبات فوق ٢٬٥٠٠ جنيه", emailNotifications: true, showOutOfStock: false, cloudName: "", uploadPreset: "" });
let activeFilter = "all";
let sortNewestFirst = true;
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const save = (key, value) => {
  try {
    localStorage.setItem(`outline-${key}`, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key} to local storage`, error);
    showToast("تعذر حفظ التغييرات. تحقق من مساحة التخزين في المتصفح.");
  }
};
const egp = (value) => language === "en" ? `EGP ${Number(value).toLocaleString("en-US")}` : `${Number(value).toLocaleString("ar-EG")} ج.م`;
const digits = (value) => Number(value).toLocaleString(language === "en" ? "en-US" : "ar-EG", { minimumIntegerDigits: 2 });
const statusNames = { pending: "جديد", processing: "قيد التجهيز", shipped: "تم الشحن", delivered: "تم التسليم", cancelled: "ملغي" };

function tr(value) {
  return language === "en" ? (englishText[value] || value) : value;
}

function localize(root = document) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    let value = originalTextNodes.get(node);
    if (language === "en") {
      for (const [arabic, english] of Object.entries(englishText).sort((a, b) => b[0].length - a[0].length)) {
        value = value.replaceAll(arabic, english);
      }
    }
    node.nodeValue = value;
  }
  root.querySelectorAll?.("[placeholder], [aria-label], [title]").forEach((element) => {
    for (const attribute of ["placeholder", "aria-label", "title"]) {
      if (!element.hasAttribute(attribute)) continue;
      let originals = originalAttributes.get(element);
      if (!originals) originalAttributes.set(element, originals = {});
      if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
      let value = originals[attribute];
      if (language === "en") {
        for (const [arabic, english] of Object.entries(englishText).sort((a, b) => b[0].length - a[0].length)) value = value.replaceAll(arabic, english);
      }
      element.setAttribute(attribute, value);
    }
  });
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("outline-language", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  $$(".locale-button").forEach((button) => { button.textContent = language === "ar" ? "EN" : "ع"; });
  $$(".theme-button").forEach((button) => {
    button.setAttribute("aria-label", language === "ar" ? "تبديل الوضع الداكن" : "Toggle dark mode");
    button.title = language === "ar" ? "تبديل الوضع الداكن" : "Toggle dark mode";
  });
  localize();
  renderProducts();
  renderCart();
  if (!$("#admin-app").classList.contains("hidden")) renderAdmin(tabCurrent());
  if ($("#product-detail-modal")) renderProductDetail($("#product-detail-modal").dataset.productId);
}

function setTheme(nextTheme) {
  theme = nextTheme;
  document.body.dataset.theme = theme;
  localStorage.setItem("outline-theme", theme);
  $$(".theme-button").forEach((button) => {
    button.textContent = theme === "dark" ? "☼" : "◐";
    button.setAttribute("aria-label", language === "ar" ? (theme === "dark" ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن") : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode"));
  });
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateAnnouncement() {
  $(".announcement").innerHTML = `<span>${escapeHtml(settings.message)}</span><span class="announcement-dot"></span><span>مجموعة FW / 25 وصلت</span>`;
  localize($(".announcement"));
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function renderProducts() {
  const visible = products.filter((product) => (activeFilter === "all" || product.category === activeFilter) && (settings.showOutOfStock || product.stock > 0));
  const ordered = sortNewestFirst ? visible : [...visible].reverse();
  $("#product-grid").innerHTML = ordered.length ? ordered.map((product) => `
    <article class="product-card" data-product-card="${escapeHtml(product.id)}" tabindex="0" role="button" aria-label="${escapeHtml(product.name)}">
      <div class="product-image-wrap">
        <img class="product-image" src="${escapeHtml(product.variants[0]?.images?.[0] || product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
        ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        <button class="product-quick-add" data-add-cart="${escapeHtml(product.id)}"><span>${product.stock > 0 ? "أضف للحقيبة" : "نفدت الكمية"}</span><span>+</span></button>
      </div>
      <div class="product-info">
        <div class="product-info-top"><h3 class="product-title">${escapeHtml(product.name)}</h3><span class="product-price">${egp(product.price)}</span></div>
        <div class="product-meta"><span>${product.category === "hoodie" ? "هودي" : "سويتشيرت"} · قطن ثقيل</span><span class="color-dots">${product.variants.map((variant) => `<i class="color-dot" title="${escapeHtml(variant.name)}" style="background:${escapeHtml(variant.color)}"></i>`).join("")}</span></div>
      </div>
    </article>`).join("") : `<div class="empty-state" style="grid-column:1/-1">مفيش منتجات في القسم ده حاليًا.</div>`;
  $("#product-total").textContent = digits(visible.length);
  localize($("#product-grid"));
  $$("#product-grid [data-product-card]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-add-cart]")) return;
      openProductDetail(card.dataset.productCard);
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProductDetail(card.dataset.productCard);
      }
    });
  });
  $$("#product-grid [data-add-cart]").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation();
    openProductDetail(button.dataset.addCart);
  }));
}

function openProductDetail(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;
  selectedProductVariant = product.variants[0]?.id || "";
  selectedProductSize = "";
  const modal = document.createElement("div");
  modal.className = "admin-modal product-detail-modal";
  modal.id = "product-detail-modal";
  modal.dataset.productId = product.id;
  document.body.append(modal);
  renderProductDetail(product.id);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProductDetail();
  });
  modal.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProductDetail();
  });
}

function renderProductDetail(productId) {
  const modal = $("#product-detail-modal");
  const product = products.find((entry) => entry.id === productId);
  if (!modal || !product) return;
  const variant = product.variants.find((entry) => entry.id === selectedProductVariant) || product.variants[0];
  if (!variant) return;
  selectedProductVariant = variant.id;
  const images = variant.images?.length ? variant.images : [product.image];
  const currentImage = Number(modal.dataset.imageIndex || 0);
  const safeIndex = Math.min(currentImage, images.length - 1);
  const soldOut = (variant.stock ?? product.stock) < 1;
  modal.innerHTML = `<section class="modal-card product-detail-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(product.name)}">
    <div class="modal-heading"><span class="eyebrow">${escapeHtml(product.category === "hoodie" ? "هودي" : "سويتشيرت")}</span><button class="modal-close" type="button" aria-label="${language === "ar" ? "إغلاق" : "Close"}">×</button></div>
    <div class="product-detail-layout">
      <div class="product-gallery">
        <img class="gallery-main" src="${escapeHtml(images[safeIndex] || product.image)}" alt="${escapeHtml(product.name)} — ${escapeHtml(variant.name)}" />
        <div class="gallery-thumbs">${images.map((image, index) => `<button class="gallery-thumb ${index === safeIndex ? "active" : ""}" type="button" data-gallery-image="${index}" aria-label="${language === "ar" ? "الصورة" : "Image"} ${index + 1}"><img src="${escapeHtml(image)}" alt="" /></button>`).join("")}</div>
      </div>
      <div class="product-detail-info">
        <h2>${escapeHtml(product.name)}</h2>
        <span class="product-detail-price">${egp(product.price)}</span>
        <p class="product-description">${escapeHtml(product.description || "")}</p>
        <div class="detail-option-title"><span>اللون</span><span>${escapeHtml(variant.name)}</span></div>
        <div class="variant-options">${product.variants.map((item) => `<button class="variant-option ${item.id === variant.id ? "active" : ""}" type="button" data-detail-variant="${escapeHtml(item.id)}"><i style="background:${escapeHtml(item.color)}"></i>${escapeHtml(item.name)}</button>`).join("")}</div>
        <div class="detail-option-title"><span>المقاس</span><span>${selectedProductSize ? escapeHtml(selectedProductSize) : "اختار مقاس"}</span></div>
        <div class="size-options">${product.sizes.map((size) => `<button class="size-option ${selectedProductSize === size ? "active" : ""}" type="button" data-detail-size="${escapeHtml(size)}">${escapeHtml(size)}</button>`).join("")}</div>
        ${product.sizeGuide ? `<p class="size-guide"><b>${language === "ar" ? "دليل المقاسات" : "Size guide"}:</b> ${escapeHtml(product.sizeGuide)}</p>` : ""}
        <button class="checkout-button detail-add" type="button" data-detail-add ${soldOut ? "disabled" : ""}>${soldOut ? tr("نفدت الكمية") : `${tr("أضف للحقيبة —")} ${egp(product.price)}`}</button>
      </div>
    </div>
  </section>`;
  modal.querySelector(".modal-close").addEventListener("click", closeProductDetail);
  modal.querySelectorAll("[data-gallery-image]").forEach((button) => button.addEventListener("click", () => {
    modal.dataset.imageIndex = button.dataset.galleryImage;
    renderProductDetail(productId);
  }));
  modal.querySelectorAll("[data-detail-variant]").forEach((button) => button.addEventListener("click", () => {
    selectedProductVariant = button.dataset.detailVariant;
    modal.dataset.imageIndex = "0";
    renderProductDetail(productId);
  }));
  modal.querySelectorAll("[data-detail-size]").forEach((button) => button.addEventListener("click", () => {
    selectedProductSize = button.dataset.detailSize;
    renderProductDetail(productId);
  }));
  modal.querySelector("[data-detail-add]")?.addEventListener("click", () => addToCart(productId));
  localize(modal);
}

function closeProductDetail() {
  $("#product-detail-modal")?.remove();
}

function updateCartBadge() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  $("#cart-count").textContent = count.toLocaleString("ar-EG");
  $("#drawer-count").textContent = count.toLocaleString("ar-EG");
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product || product.stock < 1) return showToast("الكمية غير متوفرة حاليًا.");
  const variant = product.variants.find((item) => item.id === selectedProductVariant) || product.variants[0];
  if (!selectedProductSize) return showToast("اختار مقاس");
  const existing = cart.find((item) => item.id === id && item.variantId === variant.id && item.size === selectedProductSize);
  if (existing && existing.quantity >= (variant.stock ?? product.stock)) return showToast("وصلت للكمية المتاحة من المنتج.");
  if (existing) existing.quantity += 1;
  else cart.push({ id, variantId: variant.id, color: variant.name, size: selectedProductSize, quantity: 1 });
  save("cart", cart);
  updateCartBadge();
  renderCart();
  closeProductDetail();
  showToast("اتضاف لحقيبتك بنجاح.");
}

function renderCart() {
  const items = $("#cart-items");
  if (!cart.length) {
    items.innerHTML = `<div class="empty-cart"><span style="font-size:30px;margin-bottom:12px">○</span><span>لسه ما اخترتش حاجة.</span></div>`;
    $("#cart-footer").innerHTML = "";
    return;
  }
  items.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return "";
    const variant = product.variants.find((entry) => entry.id === item.variantId) || product.variants[0];
    return `<article class="cart-line">
      <img src="${escapeHtml(variant?.images?.[0] || product.image)}" alt="${escapeHtml(product.name)}" />
      <div><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(item.color || variant?.name || "")} · ${escapeHtml(item.size || "")} · ${egp(product.price)}</p><div class="quantity-control"><button data-cart-change="${product.id}" data-variant="${variant?.id || ""}" data-size="${escapeHtml(item.size || "")}" data-change="-1" aria-label="تقليل">−</button><span>${item.quantity}</span><button data-cart-change="${product.id}" data-variant="${variant?.id || ""}" data-size="${escapeHtml(item.size || "")}" data-change="1" aria-label="زيادة">+</button></div></div>
      <span class="cart-line-price">${egp(product.price * item.quantity)}</span>
    </article>`;
  }).join("");
  const subtotal = cart.reduce((sum, item) => sum + (products.find((entry) => entry.id === item.id)?.price || 0) * item.quantity, 0);
  const shipping = subtotal >= Number(settings.freeShipping) ? 0 : Number(settings.shipping);
  $("#cart-footer").innerHTML = `<p class="shipping-note">${shipping ? `الشحن ${egp(shipping)} — شحن مجاني للطلبات فوق ${egp(settings.freeShipping)}` : "الشحن مجاني على طلبك!"}</p><div class="subtotal-row"><span>الإجمالي</span><span>${egp(subtotal + shipping)}</span></div><button class="checkout-button" data-action="checkout">تأكيد الطلب — ${egp(subtotal + shipping)}</button>`;
  localize($("#cart-drawer"));
  $$("[data-cart-change]").forEach((button) => button.addEventListener("click", () => changeCart(button.dataset.cartChange, Number(button.dataset.change), button.dataset.variant, button.dataset.size)));
  $('[data-action="checkout"]')?.addEventListener("click", checkout);
}

function changeCart(id, amount, variantId, size) {
  const item = cart.find((entry) => entry.id === id && entry.variantId === variantId && entry.size === size);
  const product = products.find((entry) => entry.id === id);
  if (!item || !product) return;
  const variant = product.variants.find((entry) => entry.id === variantId);
  const available = variant?.stock ?? product.stock;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
  else if (item.quantity > available) {
    item.quantity = available;
    showToast("وصلت للكمية المتاحة من المنتج.");
  }
  save("cart", cart);
  updateCartBadge();
  renderCart();
}

function checkout() {
  if (!cart.length) return;
  if (cart.some((item) => !products.some((product) => product.id === item.id && product.stock >= item.quantity))) {
    return showToast("تغير المخزون. راجع الكميات في حقيبتك قبل إكمال الطلب.");
  }
  const subtotal = cart.reduce((sum, item) => sum + (products.find((entry) => entry.id === item.id)?.price || 0) * item.quantity, 0);
  const shipping = subtotal >= Number(settings.freeShipping) ? 0 : Number(settings.shipping);
  const modal = document.createElement("div");
  modal.className = "admin-modal checkout-modal";
  modal.innerHTML = `<form class="modal-card" id="checkout-form">
    <div class="modal-heading"><div><span class="eyebrow">خطوة أخيرة</span><h2>بيانات التوصيل</h2></div><button class="modal-close" type="button" aria-label="إغلاق">×</button></div>
    <p class="checkout-intro">اكتب بياناتك، وهنكلمك لتأكيد الطلب.</p>
    <label class="field">الاسم بالكامل<input name="customer" autocomplete="name" required maxlength="80" /></label>
    <div class="form-row"><label class="field">رقم الموبايل<input name="phone" type="tel" autocomplete="tel" required maxlength="25" /></label><label class="field">البريد الإلكتروني <span class="optional-field">(اختياري)</span><input name="email" type="email" autocomplete="email" /></label></div>
    <label class="field">عنوان التوصيل بالتفصيل<textarea name="address" autocomplete="street-address" required maxlength="240"></textarea></label>
    <div class="checkout-summary"><span>الإجمالي شامل الشحن</span><strong>${egp(subtotal + shipping)}</strong></div>
    <button class="checkout-button" type="submit">تأكيد الطلب</button>
    <p class="checkout-terms">الدفع عند الاستلام · التوصيل داخل مصر</p>
  </form>`;
  document.body.append(modal);
  const close = () => modal.remove();
  $(".modal-close", modal).addEventListener("click", close);
  modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
  $("#checkout-form", modal).addEventListener("submit", (event) => {
    event.preventDefault();
    if (cart.some((item) => !products.some((product) => product.id === item.id && product.stock >= item.quantity))) {
      close();
      return showToast("تغير المخزون. راجع الكميات في حقيبتك قبل إكمال الطلب.");
    }
    const form = new FormData(event.currentTarget);
    const orderItems = cart.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      product.stock -= item.quantity;
      return `${product.name} × ${item.quantity}`;
    });
    const lastNumber = Math.max(1048, ...orders.map((order) => Number(order.id.match(/\d+$/)?.[0] || 0)));
    orders.unshift({
      id: `OL-${lastNumber + 1}`,
      customer: form.get("customer").trim(), email: form.get("email").trim() || "—",
      phone: form.get("phone").trim(), address: form.get("address").trim(),
      product: orderItems.join("، "), qty: cart.reduce((sum, item) => sum + item.quantity, 0),
      total: subtotal + shipping, status: "pending",
      date: new Intl.DateTimeFormat("ar-EG", { dateStyle: "short", timeStyle: "short" }).format(new Date())
    });
    cart = [];
    save("orders", orders);
    save("products", products);
    save("cart", cart);
    close();
    updateCartBadge();
    renderCart();
    closeCart();
    renderProducts();
    showToast("تم تسجيل طلبك! هنتواصل معاك قريبًا.");
  });
}

function openCart() {
  renderCart();
  $("#overlay").classList.remove("hidden");
  $("#cart-drawer").classList.add("open");
}
function closeCart() {
  $("#overlay").classList.add("hidden");
  $("#cart-drawer").classList.remove("open");
}

function showAdmin() {
  $("#storefront").classList.add("hidden");
  $(".site-header").classList.add("hidden");
  $(".site-footer").classList.add("hidden");
  $(".announcement").classList.add("hidden");
  $("#admin-app").classList.remove("hidden");
  location.hash = "admin";
  renderAdmin("overview");
  window.scrollTo(0, 0);
}

function showStore() {
  $("#admin-app").classList.add("hidden");
  $("#storefront").classList.remove("hidden");
  $(".site-header").classList.remove("hidden");
  $(".site-footer").classList.remove("hidden");
  $(".announcement").classList.remove("hidden");
  if (location.hash === "#admin") history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
}

function renderAdmin(tab = "overview") {
  $$(".admin-nav-item").forEach((button) => button.classList.toggle("active", button.dataset.adminTab === tab));
  const titles = { overview: "نظرة عامة", orders: "الطلبات", products: "المنتجات", settings: "إعدادات المتجر" };
  $("#admin-page-title").textContent = titles[tab] || titles.overview;
  $("#admin-date").textContent = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  $("#sidebar-order-count").textContent = orders.filter((order) => order.status === "pending").length.toLocaleString("ar-EG");
  const content = $("#admin-content");
  if (tab === "overview") content.innerHTML = adminOverview();
  if (tab === "orders") content.innerHTML = adminOrders();
  if (tab === "products") content.innerHTML = adminProducts();
  if (tab === "settings") content.innerHTML = adminSettings();
  bindAdminActions(tab);
}

function adminOverview() {
  const revenue = orders.filter((order) => order.status !== "cancelled").reduce((sum, order) => sum + order.total, 0);
  const pending = orders.filter((order) => order.status === "pending").length;
  const lowStock = products.filter((product) => product.stock < 10).length;
  const bars = [26, 48, 34, 72, 53, 64, 42, 87, 60, 75, 51, 96].map((height, index) => `<div class="chart-bar-wrap"><div class="chart-bar ${index === 11 ? "current" : ""}" style="height:${height}%"></div><span>${["س", "ح", "ن", "ث", "ر", "خ"][index % 6]}</span></div>`).join("");
  return `<div class="admin-welcome"><div><h2>أهلاً بعودتك 👋</h2><p>إليك ملخص سريع لأداء متجرك.</p></div><button class="admin-button" data-add-product>＋ إضافة منتج</button></div>
    <div class="stats-grid">
      ${statCard("إجمالي المبيعات", egp(revenue), "↑ ١٢٪", "◒")}
      ${statCard("الطلبات", orders.length.toLocaleString("ar-EG"), `+ ${orders.filter((o) => o.date.includes("اليوم")).length.toLocaleString("ar-EG")} اليوم`, "▤")}
      ${statCard("منتجات المتجر", products.length.toLocaleString("ar-EG"), `${lowStock.toLocaleString("ar-EG")} مخزون منخفض`, "▧")}
      ${statCard("طلبات جديدة", pending.toLocaleString("ar-EG"), "تحتاج المتابعة", "◷")}
    </div>
    <div class="overview-grid">
      <section class="panel"><div class="panel-heading"><h3>نظرة على المبيعات</h3><button>آخر ١٢ أسبوعًا ⌄</button></div><div class="chart-area"><div class="chart-summary"><span>إجمالي الإيرادات<strong>${egp(revenue)}</strong></span><span>هذا الشهر <strong>+١٢٪</strong></span></div><div class="chart">${bars}</div></div></section>
      <section class="panel"><div class="panel-heading"><h3>أحدث الطلبات</h3><button data-admin-tab="orders">عرض الكل ←</button></div>${orders.length ? `<table class="orders-mini"><thead><tr><th>الطلب</th><th>العميل</th><th>الحالة</th><th>الإجمالي</th></tr></thead><tbody>${orders.slice(0, 4).map(miniOrderRow).join("")}</tbody></table>` : `<div class="empty-state">لا توجد طلبات حتى الآن.</div>`}</section>
    </div>`;
}
function statCard(label, value, foot, icon) {
  return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot"><strong>${foot}</strong></div></article>`;
}
function miniOrderRow(order) {
  return `<tr><td><span class="order-code">#${escapeHtml(order.id)}</span></td><td>${escapeHtml(order.customer)}</td><td><span class="badge ${order.status}">${statusNames[order.status] || "جديد"}</span></td><td>${egp(order.total)}</td></tr>`;
}
function adminOrders() {
  return `<div class="admin-welcome"><div><h2>كل الطلبات <span style="color:#999;font-size:10px">(${orders.length.toLocaleString("ar-EG")})</span></h2><p>تابع طلبات العملاء وحدّث حالتها.</p></div></div>
    <div class="table-controls"><input class="admin-search" id="order-search" placeholder="ابحث برقم الطلب أو اسم العميل..." /><select class="filter-select" id="order-status-filter"><option value="all">كل الحالات</option>${Object.entries(statusNames).map(([key, name]) => `<option value="${key}">${name}</option>`).join("")}</select></div>
    <div id="orders-table">${ordersTable(orders)}</div>`;
}
function ordersTable(items) {
  if (!items.length) return `<div class="empty-state">مفيش طلبات مطابقة.</div>`;
  return `<div class="table-wrap"><table class="data-table"><thead><tr><th>رقم الطلب</th><th>العميل</th><th>المنتجات</th><th>التاريخ</th><th>الإجمالي</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>${items.map((order) => `<tr><td><span class="order-code">#${escapeHtml(order.id)}</span></td><td><span class="order-customer">${escapeHtml(order.customer)}</span><span class="order-sub">${escapeHtml(order.phone)}</span></td><td>${escapeHtml(order.product)}</td><td>${escapeHtml(order.date)}</td><td>${egp(order.total)}</td><td><span class="badge ${order.status}">${statusNames[order.status] || "جديد"}</span></td><td><select class="filter-select order-status" data-order-id="${escapeHtml(order.id)}" aria-label="تحديث حالة ${escapeHtml(order.id)}">${Object.entries(statusNames).map(([key, name]) => `<option value="${key}" ${order.status === key ? "selected" : ""}>${name}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>`;
}
function adminProducts() {
  return `<div class="admin-welcome"><div><h2>منتجات متجرك <span style="color:#999;font-size:10px">(${products.length.toLocaleString("ar-EG")})</span></h2><p>أضف المنتجات وعدّل الأسعار والمخزون.</p></div><button class="admin-button" data-add-product>＋ إضافة منتج</button></div>
    <div class="table-controls"><input class="admin-search" id="product-search" placeholder="ابحث عن منتج..." /><span style="font-size:9px;color:#8e9296;align-self:center">${products.reduce((sum, item) => sum + Number(item.stock), 0).toLocaleString("ar-EG")} قطعة في المخزون</span></div>
    <div id="products-table">${productsTable(products)}</div>`;
}
function productsTable(items) {
  if (!items.length) return `<div class="empty-state">مفيش منتجات. أضف أول منتج للمتجر.</div>`;
  return `<div class="table-wrap"><table class="data-table"><thead><tr><th>المنتج</th><th>التصنيف</th><th>السعر</th><th>المخزون</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>${items.map((product) => `<tr><td><div class="table-product"><img src="${escapeHtml(product.image)}" alt="" /><span><b>${escapeHtml(product.name)}</b><small>${escapeHtml(product.description)}</small></span></div></td><td>${escapeHtml(product.categoryName)}</td><td>${egp(product.price)}</td><td>${Number(product.stock).toLocaleString("ar-EG")}</td><td><span class="badge ${product.stock ? "" : "cancelled"}">${product.stock ? "متوفر" : "نفد المخزون"}</span></td><td><div class="table-actions"><button data-edit-product="${escapeHtml(product.id)}">تعديل</button><button data-delete-product="${escapeHtml(product.id)}">حذف</button></div></td></tr>`).join("")}</tbody></table></div>`;
}
function adminSettings() {
  return `<div class="admin-welcome"><div><h2>إعدادات المتجر</h2><p>تحكم في معلومات متجرك وسياسات الشحن.</p></div></div>
    <form id="settings-form" class="settings-grid">
      <section class="settings-card"><h3>معلومات المتجر</h3><p>البيانات الأساسية التي تظهر لعملائك.</p><label class="field">اسم المتجر<input name="storeName" value="${escapeHtml(settings.storeName)}" required /></label><label class="field">البريد الإلكتروني<input type="email" name="email" value="${escapeHtml(settings.email)}" required /></label><label class="field">رسالة الشريط العلوي<input name="message" value="${escapeHtml(settings.message)}" required /></label></section>
      <section class="settings-card"><h3>الشحن والطلبات</h3><p>حدد رسوم التوصيل وحد الشحن المجاني.</p><div class="form-row"><label class="field">رسوم الشحن (ج.م)<input type="number" min="0" name="shipping" value="${Number(settings.shipping)}" required /></label><label class="field">الشحن المجاني من (ج.م)<input type="number" min="0" name="freeShipping" value="${Number(settings.freeShipping)}" required /></label></div><label class="setting-toggle"><span>إظهار المنتجات غير المتوفرة</span><input type="checkbox" name="showOutOfStock" ${settings.showOutOfStock ? "checked" : ""} /></label><label class="setting-toggle"><span>تفعيل إشعارات الطلبات</span><input type="checkbox" name="emailNotifications" ${settings.emailNotifications ? "checked" : ""} /></label></section>
      <div><button class="admin-button" type="submit">حفظ التغييرات</button></div>
    </form>`;
}

function bindAdminActions(tab) {
  $$(".admin-nav-item").forEach((button) => {
    button.onclick = () => renderAdmin(button.dataset.adminTab);
  });
  $$("[data-add-product]").forEach((button) => button.addEventListener("click", () => openProductModal()));
  $$("[data-edit-product]").forEach((button) => button.addEventListener("click", () => openProductModal(button.dataset.editProduct)));
  $$("[data-delete-product]").forEach((button) => button.addEventListener("click", () => deleteProduct(button.dataset.deleteProduct)));
  $$(".order-status").forEach((select) => select.addEventListener("change", () => {
    const order = orders.find((item) => item.id === select.dataset.orderId);
    if (order) {
      order.status = select.value;
      save("orders", orders);
      renderAdmin("orders");
      showToast("تم تحديث حالة الطلب.");
    }
  }));
  if (tab === "orders") {
    const search = $("#order-search");
    const filter = $("#order-status-filter");
    const update = () => {
      const query = search.value.toLowerCase();
      const status = filter.value;
      const filtered = orders.filter((order) => (status === "all" || order.status === status) && `${order.id} ${order.customer} ${order.phone}`.toLowerCase().includes(query));
      $("#orders-table").innerHTML = ordersTable(filtered);
      $$(".order-status").forEach((select) => select.addEventListener("change", () => {
        const order = orders.find((item) => item.id === select.dataset.orderId);
        if (order) { order.status = select.value; save("orders", orders); renderAdmin("orders"); showToast("تم تحديث حالة الطلب."); }
      }));
    };
    search.addEventListener("input", update);
    filter.addEventListener("change", update);
  }
  if (tab === "products") {
    $("#product-search").addEventListener("input", (event) => {
      const query = event.target.value.toLowerCase();
      $("#products-table").innerHTML = productsTable(products.filter((product) => `${product.name} ${product.categoryName}`.toLowerCase().includes(query)));
      bindAdminActions("productRows");
    });
  }
  if (tab === "settings") {
    $("#settings-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      settings = {
        ...settings, storeName: form.get("storeName").trim(), email: form.get("email").trim(),
        message: form.get("message").trim(), shipping: Number(form.get("shipping")),
        freeShipping: Number(form.get("freeShipping")), showOutOfStock: form.has("showOutOfStock"),
        emailNotifications: form.has("emailNotifications")
      };
      save("settings", settings);
      updateAnnouncement();
      renderProducts();
      showToast("تم حفظ إعدادات المتجر.");
    });
  }
}

function openProductModal(productId) {
  const product = products.find((item) => item.id === productId);
  const modal = document.createElement("div");
  modal.className = "admin-modal";
  modal.id = "product-modal";
  modal.innerHTML = `<form class="modal-card" id="product-form">
    <div class="modal-heading"><h2>${product ? "تعديل المنتج" : "إضافة منتج جديد"}</h2><button class="modal-close" type="button" aria-label="إغلاق">×</button></div>
    <label class="field">اسم المنتج<input name="name" value="${escapeHtml(product?.name || "")}" required maxlength="70" /></label>
    <div class="form-row"><label class="field">السعر (ج.م)<input type="number" name="price" min="1" value="${product?.price || ""}" required /></label><label class="field">الكمية المتاحة<input type="number" name="stock" min="0" value="${product?.stock ?? ""}" required /></label></div>
    <div class="form-row"><label class="field">التصنيف<select name="category"><option value="hoodie" ${product?.category === "hoodie" ? "selected" : ""}>هودي</option><option value="crewneck" ${product?.category === "crewneck" ? "selected" : ""}>سويتشيرت</option></select></label><label class="field">شارة المنتج<input name="badge" value="${escapeHtml(product?.badge || "")}" placeholder="جديد / الأكثر مبيعًا" /></label></div>
    <label class="field">رابط الصورة<input type="url" name="image" value="${escapeHtml(product?.image || "")}" placeholder="https://..." required /></label>
    <label class="field">وصف مختصر<input name="description" value="${escapeHtml(product?.description || "")}" maxlength="120" /></label>
    <div class="modal-actions"><button class="admin-button" type="submit">${product ? "حفظ المنتج" : "إضافة المنتج"}</button><button class="admin-button secondary modal-cancel" type="button">إلغاء</button></div>
  </form>`;
  document.body.append(modal);
  const close = () => modal.remove();
  $(".modal-close", modal).addEventListener("click", close);
  $(".modal-cancel", modal).addEventListener("click", close);
  modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
  $("#product-form", modal).addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const category = data.get("category");
    const updated = {
      ...(product || { id: `p${Date.now()}`, colors: ["#393b36", "#beb9ae"] }),
      name: data.get("name").trim(), price: Number(data.get("price")), stock: Number(data.get("stock")),
      category, categoryName: category === "hoodie" ? "هودي" : "سويتشيرت",
      badge: data.get("badge").trim(), image: data.get("image").trim(), description: data.get("description").trim()
    };
    if (product) products = products.map((entry) => entry.id === product.id ? updated : entry);
    else products.unshift(updated);
    save("products", products);
    renderProducts();
    close();
    renderAdmin(tabCurrent());
    showToast(product ? "تم تحديث بيانات المنتج." : "تمت إضافة المنتج بنجاح.");
  });
}
function tabCurrent() {
  return $(".admin-nav-item.active")?.dataset.adminTab || "products";
}
function deleteProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product || !confirm(`هل تريد حذف "${product.name}" من المنتجات؟`)) return;
  products = products.filter((item) => item.id !== productId);
  cart = cart.filter((item) => item.id !== productId);
  save("products", products);
  save("cart", cart);
  updateCartBadge();
  renderProducts();
  renderAdmin("products");
  showToast("تم حذف المنتج.");
}

document.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "admin") showAdmin();
  if (action === "store") showStore();
  if (action === "cart") openCart();
  if (action === "close-cart") closeCart();
  if (action === "mobile-menu") $(".main-nav").classList.toggle("open");
  if (action === "sort") {
    sortNewestFirst = !sortNewestFirst;
    $(".sort-button").innerHTML = `${sortNewestFirst ? "الأحدث أولًا" : "الأقدم أولًا"} <span>⌄</span>`;
    renderProducts();
  }
});
$("#overlay").addEventListener("click", closeCart);
$$(".filter-tab").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  $$(".filter-tab").forEach((tab) => tab.classList.toggle("active", tab === button));
  renderProducts();
}));
$("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("شكرًا! هنبعتلك كل جديد.");
  event.currentTarget.reset();
});
$$(".main-nav a").forEach((link) => link.addEventListener("click", () => $(".main-nav").classList.remove("open")));
window.addEventListener("hashchange", () => {
  if (location.hash === "#admin") showAdmin();
  else if ($("#admin-app").classList.contains("hidden") === false) showStore();
});

updateAnnouncement();
renderProducts();
updateCartBadge();
if (location.hash === "#admin") showAdmin();
