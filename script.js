/* ==========================================================================
   Sanskriti Ghee — Main JavaScript
   Pure Vanilla JS | LocalStorage Cart | English & Hindi | WhatsApp Ordering
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. BUSINESS CONFIGURATION (Easy to update in one place)
   -------------------------------------------------------------------------- */
const SHOP_CONFIG = {
  brandName: 'Sanskriti Ghee',
  // Placeholder phone number (needs verification — currently 9 digits).
  // Replace with your verified 10-digit Indian mobile number, e.g. '9876543210'.
  phoneDisplay: '756591484',
  // WhatsApp international format without '+' or spaces (e.g. '919876543210').
  whatsappNumber: '91756591484',
  // Set to false once you update the phone number above with a verified number.
  isPhonePlaceholder: true,
  address: {
    en: 'Raniganj Bazar, Ballia, near Indian Bank',
    hi: 'रानीगंज बाजार, बलिया, इंडियन बैंक के पास',
  },
  freeDeliveryArea: {
    en: 'Arrah, Bihar',
    hi: 'आरा, बिहार',
  },
  heroImage: '/src/assets/images/hero_sanskriti_ghee_1798572601705.jpg',
};

const STORAGE_KEYS = {
  cart: 'sanskriti_ghee_cart_v1',
  lang: 'sanskriti_ghee_lang_v1',
};

/* --------------------------------------------------------------------------
   2. PRODUCT CATALOGUE
   Replace image paths below with your own photos inside /assets/ when ready.
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'edible-ghee',
    category: 'kitchen',
    price: 799,
    unitKey: 'per_kg',
    isEdible: true,
    isBestSeller: true,
    image: '/src/assets/images/product_edible_ghee_1798572600135.jpg',
    name: {
      en: 'Edible Ghee',
      hi: 'खाने योग्य घी',
    },
    categoryLabel: {
      en: 'Kitchen',
      hi: 'रसोई',
    },
    desc: {
      en: 'Cow ghee meant for everyday cooking, dal, roti, and traditional sweets.',
      hi: 'दैनिक भोजन, दाल, रोटी और पारंपरिक मिठाइयों के लिए गाय का घी।',
    },
    alt: {
      en: 'Golden granular edible cow ghee in a glass jar with a brass spoon',
      hi: 'कांच के जार में सुनहरा दानेदार खाने योग्य गाय का घी',
    },
  },
  {
    id: 'puja-ghee',
    category: 'puja',
    price: 249,
    unitKey: 'per_kg',
    isEdible: false,
    isBestSeller: false,
    image: '/src/assets/images/product_puja_ghee_1798572603422.jpg',
    name: {
      en: 'Puja Ghee',
      hi: 'पूजा घी',
    },
    categoryLabel: {
      en: 'Puja Essentials',
      hi: 'पूजा सामग्री',
    },
    desc: {
      en: 'Meant solely for lighting diyas, aarti, and religious rituals at home or temple.',
      hi: 'केवल दीया जलाने, आरती और धार्मिक अनुष्ठानों के उपयोग के लिए।',
    },
    warning: {
      en: 'For religious use only — not edible.',
      hi: 'केवल धार्मिक उपयोग हेतु — खाने योग्य नहीं।',
    },
    alt: {
      en: 'Puja ghee jar placed beside a lit brass diya and marigold flowers',
      hi: 'पीतल के दीये और गेंदे के फूलों के साथ पूजा घी का जार',
    },
  },
  {
    id: 'til-oil',
    category: 'kitchen',
    price: 199,
    unitKey: 'per_kg',
    isEdible: true,
    isBestSeller: false,
    image: '/src/assets/images/product_til_oil_1798572602574.jpg',
    name: {
      en: 'Til Oil',
      hi: 'तिल का तेल',
    },
    categoryLabel: {
      en: 'Kitchen & Rituals',
      hi: 'रसोई एवं पूजा',
    },
    desc: {
      en: 'Sesame (til) oil commonly used in Indian households for traditional cooking and lamps.',
      hi: 'पारंपरिक उपयोग और दीया जलाने के लिए घरेलू तिल का तेल।',
    },
    alt: {
      en: 'Clear glass bottle of golden sesame til oil beside a bowl of sesame seeds',
      hi: 'तिल के बीजों की कटोरी के पास सुनहरे तिल के तेल की बोतल',
    },
  },
  {
    id: 'puja-thali',
    category: 'puja',
    price: 399,
    unitKey: 'per_set',
    isEdible: true,
    isBestSeller: true,
    image: '/src/assets/images/product_puja_thali_1798572603149.jpg',
    name: {
      en: 'Puja Thali',
      hi: 'पूजा थाली',
    },
    categoryLabel: {
      en: 'Puja Essentials',
      hi: 'पूजा सामग्री',
    },
    desc: {
      en: 'Ready-to-use brass worship plate set for daily prayers, festivals, and gifting.',
      hi: 'दैनिक पूजा, त्योहारों और उपहार के लिए पीतल की पूजा थाली सेट।',
    },
    alt: {
      en: 'Traditional brass puja thali set with diya, incense holder, bell, and kumkum bowls',
      hi: 'दीया, धूपदानी, घंटी और कुमकुम कटोरी के साथ पीतल की पूजा थाली',
    },
  },
  {
    id: 'hawan-samagri',
    category: 'puja',
    price: 399,
    unitKey: 'per_pack',
    isEdible: true,
    isBestSeller: false,
    image: '/src/assets/images/product_hawan_samagri_1798572603477.jpg',
    name: {
      en: 'Hawan Samagri',
      hi: 'हवन सामग्री',
    },
    categoryLabel: {
      en: 'Puja Essentials',
      hi: 'पूजा सामग्री',
    },
    desc: {
      en: 'Traditional blend of dried herbs, wood chips, and botanicals for hawan and yagya.',
      hi: 'हवन और यज्ञ के लिए सूखी जड़ी-बूटियों और लकड़ी के टुकड़ों का पारंपरिक मिश्रण।',
    },
    alt: {
      en: 'Traditional hawan samagri herbal blend inside a brass bowl with a wooden scoop',
      hi: 'पीतल की कटोरी में हवन सामग्री का पारंपरिक मिश्रण',
    },
  },
];

/* --------------------------------------------------------------------------
   3. SAMPLE REVIEWS (Clearly labelled as placeholders)
   Replace these with genuine customer feedback when available.
   -------------------------------------------------------------------------- */
const SAMPLE_REVIEWS = [
  {
    quote: {
      en: 'Placeholder review: Easy to select quantities on the website and send the order straight to WhatsApp without creating an account.',
      hi: 'नमूना समीक्षा: बिना अकाउंट बनाए वेबसाइट पर मात्रा चुनना और सीधे व्हाट्सएप पर ऑर्डर भेजना बहुत आसान है।',
    },
    author: {
      en: 'Sample Customer 1',
      hi: 'नमूना ग्राहक 1',
    },
    location: {
      en: 'Arrah, Bihar (Placeholder)',
      hi: 'आरा, बिहार (प्लेसहोल्डर)',
    },
  },
  {
    quote: {
      en: 'Placeholder review: Appreciated the clear separation between Edible Ghee and Puja Ghee right on the product page.',
      hi: 'नमूना समीक्षा: उत्पाद पेज पर खाने योग्य घी और पूजा घी को अलग-अलग स्पष्ट रूप से लिखा गया है, यह अच्छी बात है।',
    },
    author: {
      en: 'Sample Customer 2',
      hi: 'नमूना ग्राहक 2',
    },
    location: {
      en: 'Ballia (Placeholder)',
      hi: 'बलिया (प्लेसहोल्डर)',
    },
  },
  {
    quote: {
      en: 'Placeholder review: Simple pricing and free delivery option for Arrah made placing a family festive order convenient.',
      hi: 'नमूना समीक्षा: स्पष्ट दाम और आरा के लिए मुफ्त डिलीवरी की सुविधा से त्योहार का ऑर्डर करना आसान रहा।',
    },
    author: {
      en: 'Sample Customer 3',
      hi: 'नमूना ग्राहक 3',
    },
    location: {
      en: 'Arrah, Bihar (Placeholder)',
      hi: 'आरा, बिहार (प्लेसहोल्डर)',
    },
  },
];

/* --------------------------------------------------------------------------
   4. FREQUENTLY ASKED QUESTIONS
   -------------------------------------------------------------------------- */
const FAQS = [
  {
    q: {
      en: 'Is Puja Ghee edible?',
      hi: 'क्या पूजा घी खाने योग्य है?',
    },
    a: {
      en: 'No. Puja Ghee (₹249/kg) is strictly for religious use such as lighting diyas and aarti. For cooking and consumption, please choose Edible Ghee (₹799/kg).',
      hi: 'नहीं। पूजा घी (₹249/किलो) केवल धार्मिक उपयोग जैसे दीया जलाने और आरती के लिए है। खाने और रसोई के उपयोग के लिए कृपया खाने योग्य घी (₹799/किलो) चुनें।',
    },
  },
  {
    q: {
      en: 'How do I place an order?',
      hi: 'मैं ऑर्डर कैसे करूं?',
    },
    a: {
      en: 'Choose your products and quantities, click Add to Cart, open your cart, fill in your delivery details, and tap "Place Order on WhatsApp". Your complete order message will be prepared automatically.',
      hi: 'अपने उत्पाद और मात्रा चुनें, "कार्ट में जोड़ें" पर क्लिक करें, कार्ट खोलें, अपना पता भरें और "व्हाट्सएप पर ऑर्डर भेजें" दबाएं। आपका पूरा ऑर्डर संदेश अपने-आप तैयार हो जाएगा।',
    },
  },
  {
    q: {
      en: 'Where is free delivery available?',
      hi: 'मुफ्त डिलीवरी कहाँ उपलब्ध है?',
    },
    a: {
      en: 'Free home delivery is available in Arrah, Bihar. For other nearby areas, please confirm availability and charges on WhatsApp.',
      hi: 'आरा, बिहार में मुफ्त होम डिलीवरी उपलब्ध है। अन्य आसपास के क्षेत्रों के लिए कृपया व्हाट्सएप पर पुष्टि करें।',
    },
  },
  {
    q: {
      en: 'Do I need to pay online or create an account?',
      hi: 'क्या मुझे ऑनलाइन भुगतान करना या अकाउंट बनाना होगा?',
    },
    a: {
      en: 'No login or online payment gateway is required on this website. All order confirmation and payment details are handled directly when you speak with the shop on WhatsApp or visit in person.',
      hi: 'इस वेबसाइट पर लॉगिन या ऑनलाइन पेमेंट की आवश्यकता नहीं है। ऑर्डर की पुष्टि और भुगतान की जानकारी सीधे व्हाट्सएप पर या दुकान पर की जाती है।',
    },
  },
  {
    q: {
      en: 'Where is the Sanskriti Ghee shop located?',
      hi: 'संस्कृति घी की दुकान कहाँ स्थित है?',
    },
    a: {
      en: 'Our shop is located at Raniganj Bazar, Ballia, near Indian Bank. You can visit us in person or message us beforehand on WhatsApp.',
      hi: 'हमारी दुकान रानीगंज बाजार, बलिया, इंडियन बैंक के पास स्थित है। आप सीधे दुकान पर आ सकते हैं या पहले व्हाट्सएप पर संदेश भेज सकते हैं।',
    },
  },
];

/* --------------------------------------------------------------------------
   5. UI TRANSLATIONS (English & Hindi)
   -------------------------------------------------------------------------- */
const TRANSLATIONS = {
  en: {
    skip_link: 'Skip to main content',
    banner_text: 'Free delivery available in Arrah, Bihar',
    banner_sub: 'Order easily on WhatsApp',
    nav_home: 'Home',
    nav_products: 'Products',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_why: 'Why Choose Us',
    nav_delivery: 'Delivery',
    nav_faq: 'FAQ',
    nav_cart: 'Cart',
    lang_btn: 'हिंदी',

    hero_tagline: 'Direct From Cows | Tradition You Can Trust',
    hero_title: 'Traditional ghee and daily puja essentials for every home',
    hero_desc:
      'Visit Sanskriti Ghee in Raniganj Bazar, Ballia, near Indian Bank, or order your everyday kitchen ghee, til oil, and worship supplies directly on WhatsApp.',
    hero_cta_shop: 'Shop Now',
    hero_cta_contact: 'Order on WhatsApp',
    hero_meta_location: 'Raniganj Bazar, Ballia',
    hero_meta_delivery: 'Free delivery in Arrah, Bihar',
    hero_img_note: 'Illustrative product photo (replaceable placeholder)',

    hl_1_title: 'Direct Ordering',
    hl_1_desc: 'Simple WhatsApp checkout without logins or online payment forms.',
    hl_2_title: 'Free Delivery in Arrah',
    hl_2_desc: 'No delivery charge for orders across Arrah, Bihar.',
    hl_3_title: 'Clear Labeling',
    hl_3_desc: 'Edible ghee and religious-use puja ghee are kept strictly separate.',

    products_kicker: 'Our Catalogue',
    products_title: 'Shop Ghee, Oil & Puja Items',
    products_placeholder_note: 'Product photographs shown are replaceable placeholder images.',
    search_placeholder: 'Search products (e.g., Ghee, Til Oil, Thali)...',
    filter_all: 'All Products',
    filter_kitchen: 'Kitchen',
    filter_puja: 'Puja Essentials',
    puja_notice:
      'Please note: Puja Ghee (₹249/kg) is strictly for religious rituals and lighting diyas. It is not edible.',
    best_seller_label: 'Popular Choice (Sample)',
    per_kg: '/kg',
    per_set: '/set',
    per_pack: '/pack',
    add_to_cart: 'Add to Cart',
    added_to_cart: 'Added',
    empty_search_title: 'No matching products found',
    empty_search_desc: 'Try a different search word or view all available items.',
    empty_search_btn: 'Show All Products',

    why_kicker: 'Why Choose Us',
    why_title: 'Simple, Honest Local Service',
    why_1_title: 'Known Local Shop',
    why_1_desc:
      'Located in Raniganj Bazar, Ballia, near Indian Bank. You can always reach us directly or visit the shop in person.',
    why_2_title: 'Transparent Pricing',
    why_2_desc:
      'Clear per-kilogram and per-item rates listed upfront so you know your exact bill before sending your order.',
    why_3_title: 'Clear Product Separation',
    why_3_desc:
      'We clearly separate Edible Ghee meant for cooking from Puja Ghee meant strictly for worship and rituals.',
    why_4_title: 'Convenient WhatsApp Orders',
    why_4_desc:
      'Add items to your cart, confirm quantities, and send your complete order directly to our WhatsApp in one tap.',

    about_kicker: 'About Sanskriti Ghee',
    about_title: 'Rooted in Everyday Tradition',
    about_p1:
      'Sanskriti Ghee is a local neighborhood shop in Raniganj Bazar, Ballia, built around straightforward service and everyday household essentials. We focus on offering ghee for your kitchen along with dedicated items for daily worship and festivals.',
    about_p2:
      'Our goal is simple: keep ordering effortless, label every product honestly—especially distinguishing edible ghee from non-edible puja ghee—and make doorstep delivery free for families across Arrah, Bihar.',
    about_card_title: 'Shop Details at a Glance',
    label_brand: 'Brand',
    label_address: 'Shop Address',
    label_free_delivery: 'Free Delivery',
    label_ordering: 'Ordering',
    value_address: 'Raniganj Bazar, Ballia, near Indian Bank',
    value_delivery: 'Arrah, Bihar',
    value_ordering: 'WhatsApp & In-Shop Visit',

    delivery_kicker: 'Delivery Information',
    delivery_title: 'How Your Order Reaches You',
    del_1_tag: 'Free Home Delivery',
    del_1_title: 'Arrah, Bihar',
    del_1_desc:
      'Orders placed for delivery within Arrah, Bihar qualify for free delivery. Confirm your preferred delivery timing on WhatsApp after placing your order.',
    del_2_tag: 'Local Shop Pickup',
    del_2_title: 'Raniganj Bazar, Ballia',
    del_2_desc:
      'Pick up directly from our shop near Indian Bank in Raniganj Bazar. Send your cart on WhatsApp beforehand so we can keep items ready.',
    del_3_tag: 'Other Nearby Locations',
    del_3_title: 'Confirm on WhatsApp',
    del_3_desc:
      'Ordering from outside Arrah or Ballia? Share your full address and PIN code on WhatsApp and we will confirm availability and any applicable shipping details.',

    reviews_kicker: 'Sample Customer Feedback',
    reviews_title: 'Customer Reviews',
    reviews_disclaimer:
      'Sample reviews shown below are placeholders for layout preview. Replace with real customer feedback.',
    review_badge_text: 'Sample Review (Placeholder)',

    faq_kicker: 'Help & Answers',
    faq_title: 'Frequently Asked Questions',
    faq_desc: 'Quick answers about our products, ordering process, and delivery in Arrah, Bihar.',

    contact_kicker: 'Contact Us',
    contact_title: 'Visit or Message Sanskriti Ghee',
    contact_lead:
      'Have a question about quantities, festive orders, or delivery timing? Send us a message on WhatsApp or visit the shop in Raniganj Bazar.',
    contact_phone_label: 'Phone / WhatsApp',
    phone_verify_note: 'Placeholder number — please verify & update in script.js',
    contact_address_label: 'Shop Address',
    contact_delivery_label: 'Free Delivery Area',
    contact_order_label: 'Primary Ordering Method',
    contact_card_title: 'Quick WhatsApp Enquiry',
    contact_card_desc:
      'Use this quick message button to check current stock, ask about bulk festive orders, or confirm delivery time for Arrah.',
    contact_wa_btn: 'Message on WhatsApp',
    contact_cart_btn: 'View Cart & Order Summary',
    contact_no_payment_note:
      'No online payment required on this website. Confirm final order details directly with the shop on WhatsApp.',

    footer_links_title: 'Quick Links',
    footer_products_title: 'Products',
    footer_social_title: 'Social Links (Placeholders)',
    footer_copyright: '© 2026 Sanskriti Ghee. All rights reserved.',
    footer_free_del: 'Free Delivery: Arrah, Bihar',

    cart_title: 'Your Cart',
    cart_empty_title: 'Your cart is empty',
    cart_empty_desc: 'Add ghee, til oil, or puja items to build your WhatsApp order.',
    cart_browse_btn: 'Browse Products',
    cart_remove: 'Remove',
    cart_non_edible_short: 'Not edible — religious use only',
    form_title: 'Delivery Details',
    form_name: 'Full Name *',
    form_name_ph: 'Enter your name',
    form_phone: 'Phone Number *',
    form_phone_ph: '10-digit mobile number',
    form_city: 'Delivery Area *',
    opt_arrah: 'Arrah, Bihar (Free Delivery)',
    opt_pickup: 'Raniganj Bazar, Ballia (Shop Pickup)',
    opt_other: 'Other Nearby Area (Confirm on WhatsApp)',
    form_address: 'Full Address / Landmark *',
    form_address_ph: 'House no., street, ward or landmark',
    form_note: 'Order Note (Optional)',
    form_note_ph: 'Preferred delivery time or message',
    cart_subtotal: 'Subtotal',
    cart_delivery: 'Delivery',
    cart_delivery_free: 'Free (Arrah, Bihar)',
    cart_delivery_pickup: 'Shop Pickup (Free)',
    cart_delivery_confirm: 'Confirm on WhatsApp',
    cart_total: 'Total Amount',
    btn_place_wa: 'Place Order on WhatsApp',
    btn_copy_order: 'Copy order text',
    btn_clear_cart: 'Clear cart',
    cart_verify_note:
      'Note: Store WhatsApp number (756591484) is a placeholder awaiting verification.',

    err_required: 'Please fill in your name, phone number, and full delivery address.',
    err_phone: 'Please enter a valid 10-digit phone number.',
    toast_added: 'added to cart',
    toast_removed: 'Item removed from cart',
    toast_cleared: 'Cart cleared',
    toast_copied: 'Order message copied! Paste it in WhatsApp.',
    toast_copy_fail: 'Could not copy automatically. Please try again.',
    toast_social: 'Social profile link is a placeholder. Add your shop URL in script.js.',
    toast_lang: 'Language switched to English',
  },
  hi: {
    skip_link: 'मुख्य सामग्री पर जाएं',
    banner_text: 'आरा, बिहार में मुफ्त डिलीवरी उपलब्ध',
    banner_sub: 'व्हाट्सएप पर आसानी से ऑर्डर करें',
    nav_home: 'होम',
    nav_products: 'उत्पाद',
    nav_about: 'हमारे बारे में',
    nav_contact: 'संपर्क',
    nav_why: 'हमें क्यों चुनें',
    nav_delivery: 'डिलीवरी',
    nav_faq: 'प्रश्नोत्तर',
    nav_cart: 'कार्ट',
    lang_btn: 'EN',

    hero_tagline: 'सीधे गाय से | परंपरा जिस पर भरोसा हो',
    hero_title: 'हर घर के लिए पारंपरिक घी और दैनिक पूजा सामग्री',
    hero_desc:
      'रानीगंज बाजार, बलिया (इंडियन बैंक के पास) स्थित संस्कृति घी की दुकान पर पधारें या व्हाट्सएप पर खाने का घी, तिल का तेल और पूजा सामग्री मंगवाएं।',
    hero_cta_shop: 'उत्पाद देखें',
    hero_cta_contact: 'व्हाट्सएप पर ऑर्डर करें',
    hero_meta_location: 'रानीगंज बाजार, बलिया',
    hero_meta_delivery: 'आरा, बिहार में मुफ्त डिलीवरी',
    hero_img_note: 'प्रतीकात्मक उत्पाद फोटो (बदलने योग्य प्लेसहोल्डर)',

    hl_1_title: 'सीधा ऑर्डर',
    hl_1_desc: 'बिना लॉगिन या ऑनलाइन भुगतान के आसान व्हाट्सएप ऑर्डर।',
    hl_2_title: 'आरा में मुफ्त डिलीवरी',
    hl_2_desc: 'आरा, बिहार के लिए कोई अतिरिक्त डिलीवरी शुल्क नहीं।',
    hl_3_title: 'स्पष्ट पहचान',
    hl_3_desc: 'खाने योग्य घी और पूजा घी को अलग-अलग स्पष्ट रखा गया है।',

    products_kicker: 'हमारा कैटलॉग',
    products_title: 'घी, तेल और पूजा सामग्री खरीदें',
    products_placeholder_note: 'दिखाई गई उत्पाद तस्वीरें बदलने योग्य प्लेसहोल्डर हैं।',
    search_placeholder: 'उत्पाद खोजें (जैसे घी, तिल तेल, थाली)...',
    filter_all: 'सभी उत्पाद',
    filter_kitchen: 'रसोई',
    filter_puja: 'पूजा सामग्री',
    puja_notice:
      'कृपया ध्यान दें: पूजा घी (₹249/किलो) केवल धार्मिक उपयोग और दीया जलाने के लिए है। यह खाने योग्य नहीं है।',
    best_seller_label: 'लोकप्रिय पसंद (नमूना)',
    per_kg: '/किलो',
    per_set: '/सेट',
    per_pack: '/पैक',
    add_to_cart: 'कार्ट में जोड़ें',
    added_to_cart: 'जुड़ गया',
    empty_search_title: 'कोई उत्पाद नहीं मिला',
    empty_search_desc: 'कृपया दूसरा शब्द खोजें या सभी उपलब्ध उत्पाद देखें।',
    empty_search_btn: 'सभी उत्पाद दिखाएं',

    why_kicker: 'हमें क्यों चुनें',
    why_title: 'सरल और ईमानदार स्थानीय सेवा',
    why_1_title: 'जानी-पहचानी स्थानीय दुकान',
    why_1_desc:
      'रानीगंज बाजार, बलिया, इंडियन बैंक के पास स्थित। आप कभी भी सीधे संपर्क कर सकते हैं या दुकान पर आ सकते हैं।',
    why_2_title: 'स्पष्ट कीमतें',
    why_2_desc:
      'हर उत्पाद की प्रति किलो या प्रति सेट कीमत पहले से लिखी है ताकि ऑर्डर से पहले पूरा बिल पता हो।',
    why_3_title: 'खाने और पूजा घी में स्पष्ट अंतर',
    why_3_desc:
      'हम खाने योग्य घी और केवल पूजा के लिए उपयोग होने वाले घी को स्पष्ट रूप से अलग रखते हैं।',
    why_4_title: 'सुविधाजनक व्हाट्सएप ऑर्डर',
    why_4_desc:
      'उत्पाद कार्ट में जोड़ें, मात्रा चुनें और एक क्लिक में पूरा ऑर्डर हमारे व्हाट्सएप पर भेजें।',

    about_kicker: 'संस्कृति घी के बारे में',
    about_title: 'दैनिक परंपरा से जुड़ी स्थानीय दुकान',
    about_p1:
      'संस्कृति घी रानीगंज बाजार, बलिया में एक स्थानीय दुकान है, जो सरल सेवा और रोजमर्रा के जरूरी सामान उपलब्ध कराती है। हम रसोई के लिए घी तथा दैनिक पूजा और त्योहारों के लिए आवश्यक सामग्री प्रदान करते हैं।',
    about_p2:
      'हमारा उद्देश्य सीधा है: ऑर्डर करना आसान बनाना, हर उत्पाद पर स्पष्ट जानकारी देना—खासकर खाने के घी और पूजा घी को अलग बताना—और आरा, बिहार में मुफ्त डिलीवरी की सुविधा देना।',
    about_card_title: 'दुकान का विवरण',
    label_brand: 'ब्रांड',
    label_address: 'दुकान का पता',
    label_free_delivery: 'मुफ्त डिलीवरी',
    label_ordering: 'ऑर्डर माध्यम',
    value_address: 'रानीगंज बाजार, बलिया, इंडियन बैंक के पास',
    value_delivery: 'आरा, बिहार',
    value_ordering: 'व्हाट्सएप एवं दुकान पर विजिट',

    delivery_kicker: 'डिलीवरी जानकारी',
    delivery_title: 'आपका ऑर्डर कैसे पहुंचेगा',
    del_1_tag: 'मुफ्त होम डिलीवरी',
    del_1_title: 'आरा, बिहार',
    del_1_desc:
      'आरा, बिहार के पते पर दिए गए ऑर्डर पर मुफ्त डिलीवरी मिलती है। ऑर्डर भेजने के बाद व्हाट्सएप पर समय की पुष्टि कर लें।',
    del_2_tag: 'दुकान से पिकअप',
    del_2_title: 'रानीगंज बाजार, बलिया',
    del_2_desc:
      'इंडियन बैंक के पास हमारी दुकान से सीधे सामान प्राप्त करें। पहले व्हाट्सएप पर कार्ट भेज देंगे तो हम सामान तैयार रखेंगे।',
    del_3_tag: 'अन्य नजदीकी स्थान',
    del_3_title: 'व्हाट्सएप पर पुष्टि करें',
    del_3_desc:
      'आरा या बलिया के बाहर से ऑर्डर करना हो तो अपना पूरा पता और पिन कोड व्हाट्सएप पर भेजें।',

    reviews_kicker: 'नमूना ग्राहक प्रतिक्रिया',
    reviews_title: 'ग्राहक समीक्षाएं',
    reviews_disclaimer:
      'नीचे दिखाई गई समीक्षाएं केवल डिजाइन के लिए प्लेसहोल्डर हैं। इन्हें वास्तविक ग्राहक अनुभव से बदलें।',
    review_badge_text: 'नमूना समीक्षा (प्लेसहोल्डर)',

    faq_kicker: 'सहायता और उत्तर',
    faq_title: 'अक्सर पूछे जाने वाले प्रश्न',
    faq_desc: 'हमारे उत्पादों, ऑर्डर प्रक्रिया और आरा में डिलीवरी से जुड़े सामान्य उत्तर।',

    contact_kicker: 'संपर्क करें',
    contact_title: 'संस्कृति घी से संपर्क करें',
    contact_lead:
      'मात्रा, त्योहार के ऑर्डर या डिलीवरी समय के बारे में पूछना हो तो व्हाट्सएप पर संदेश भेजें या रानीगंज बाजार की दुकान पर आएं।',
    contact_phone_label: 'फोन / व्हाट्सएप',
    phone_verify_note: 'प्लेसहोल्डर नंबर — कृपया सत्यापित कर script.js में अपडेट करें',
    contact_address_label: 'दुकान का पता',
    contact_delivery_label: 'मुफ्त डिलीवरी क्षेत्र',
    contact_order_label: 'मुख्य ऑर्डर माध्यम',
    contact_card_title: 'त्वरित व्हाट्सएप पूछताछ',
    contact_card_desc:
      'स्टॉक की जानकारी, थोक ऑर्डर या आरा में डिलीवरी समय जानने के लिए यहां से सीधे संदेश भेजें।',
    contact_wa_btn: 'व्हाट्सएप पर संदेश भेजें',
    contact_cart_btn: 'कार्ट और ऑर्डर सारांश देखें',
    contact_no_payment_note:
      'इस वेबसाइट पर ऑनलाइन भुगतान आवश्यक नहीं है। अंतिम विवरण की पुष्टि सीधे व्हाट्सएप पर करें।',

    footer_links_title: 'त्वरित लिंक',
    footer_products_title: 'उत्पाद',
    footer_social_title: 'सोशल लिंक (प्लेसहोल्डर)',
    footer_copyright: '© 2026 संस्कृति घी। सर्वाधिकार सुरक्षित।',
    footer_free_del: 'मुफ्त डिलीवरी: आरा, बिहार',

    cart_title: 'आपका कार्ट',
    cart_empty_title: 'आपका कार्ट खाली है',
    cart_empty_desc: 'व्हाट्सएप ऑर्डर तैयार करने के लिए घी, तेल या पूजा सामग्री जोड़ें।',
    cart_browse_btn: 'उत्पाद देखें',
    cart_remove: 'हटाएं',
    cart_non_edible_short: 'खाने योग्य नहीं — केवल पूजा उपयोग हेतु',
    form_title: 'डिलीवरी विवरण',
    form_name: 'पूरा नाम *',
    form_name_ph: 'अपना नाम लिखें',
    form_phone: 'मोबाइल नंबर *',
    form_phone_ph: '10 अंकों का मोबाइल नंबर',
    form_city: 'डिलीवरी क्षेत्र *',
    opt_arrah: 'आरा, बिहार (मुफ्त डिलीवरी)',
    opt_pickup: 'रानीगंज बाजार, बलिया (दुकान से पिकअप)',
    opt_other: 'अन्य नजदीकी क्षेत्र (व्हाट्सएप पर पुष्टि)',
    form_address: 'पूरा पता / लैंडमार्क *',
    form_address_ph: 'मकान नंबर, गली, वार्ड या पहचान चिन्ह',
    form_note: 'ऑर्डर नोट (वैकल्पिक)',
    form_note_ph: 'पसंदीदा समय या संदेश',
    cart_subtotal: 'उप-योग',
    cart_delivery: 'डिलीवरी',
    cart_delivery_free: 'मुफ्त (आरा, बिहार)',
    cart_delivery_pickup: 'दुकान से पिकअप (मुफ्त)',
    cart_delivery_confirm: 'व्हाट्सएप पर पुष्टि करें',
    cart_total: 'कुल राशि',
    btn_place_wa: 'व्हाट्सएप पर ऑर्डर भेजें',
    btn_copy_order: 'ऑर्डर संदेश कॉपी करें',
    btn_clear_cart: 'कार्ट खाली करें',
    cart_verify_note:
      'नोट: दुकान का व्हाट्सएप नंबर (756591484) अभी प्लेसहोल्डर है और सत्यापन बाकी है।',

    err_required: 'कृपया अपना नाम, फोन नंबर और पूरा पता भरें।',
    err_phone: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
    toast_added: 'कार्ट में जोड़ा गया',
    toast_removed: 'उत्पाद कार्ट से हटाया गया',
    toast_cleared: 'कार्ट खाली कर दिया गया',
    toast_copied: 'ऑर्डर संदेश कॉपी हो गया! इसे व्हाट्सएप में पेस्ट करें।',
    toast_copy_fail: 'कॉपी नहीं हो सका। कृपया पुनः प्रयास करें।',
    toast_social: 'यह सोशल लिंक प्लेसहोल्डर है। script.js में अपना लिंक जोड़ें।',
    toast_lang: 'भाषा हिंदी में बदल गई है',
  },
};

/* --------------------------------------------------------------------------
   6. APPLICATION STATE
   -------------------------------------------------------------------------- */
let currentLang = loadLanguage();
let activeFilter = 'all';
let searchQuery = '';
// Stores selected quantity per product card before adding to cart
const cardQuantities = {};
PRODUCTS.forEach((p) => {
  cardQuantities[p.id] = 1;
});
// Cart structure: [{ id: 'edible-ghee', qty: 2 }, ...]
let cart = loadCart();
let toastTimer = null;

/* --------------------------------------------------------------------------
   7. LOCAL STORAGE HELPERS
   -------------------------------------------------------------------------- */
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only valid product IDs with positive integer quantities
    return parsed
      .filter((item) => item && PRODUCTS.some((p) => p.id === item.id))
      .map((item) => ({
        id: item.id,
        qty: Math.max(1, Math.min(99, parseInt(item.qty, 10) || 1)),
      }));
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  } catch {
    // Ignore storage errors gracefully
  }
}

/* --------------------------------------------------------------------------
   8. UTILITY HELPERS
   -------------------------------------------------------------------------- */
function t(key) {
  return TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS.en[key] || key;
}

function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getTotalItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function buildWhatsAppLink(messageText) {
  const encoded = encodeURIComponent(messageText);
  return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encoded}`;
}

function getGeneralInquiryText() {
  if (currentLang === 'hi') {
    return `नमस्ते ${SHOP_CONFIG.brandName}, मुझे आपके उत्पादों (घी, तिल का तेल, पूजा सामग्री) और आरा में डिलीवरी के बारे में जानकारी चाहिए।`;
  }
  return `Hello ${SHOP_CONFIG.brandName}, I would like to enquire about your products and delivery availability in Arrah, Bihar.`;
}

function formatOrderMessage(customer) {
  const subtotal = getCartSubtotal();
  const isHindi = currentLang === 'hi';

  const header = isHindi
    ? `नमस्ते *${SHOP_CONFIG.brandName}*,\nमैं निम्न उत्पादों का ऑर्डर देना चाहता/चाहती हूँ:`
    : `Hello *${SHOP_CONFIG.brandName}*,\nI would like to place the following order:`;

  const lines = cart.map((item, idx) => {
    const p = getProduct(item.id);
    const name = p.name[currentLang];
    const unit = t(p.unitKey);
    const lineTotal = formatINR(p.price * item.qty);
    const nonEdibleTag = p.isEdible
      ? ''
      : isHindi
        ? ' [केवल पूजा हेतु — खाने योग्य नहीं]'
        : ' [Religious use only — NOT edible]';
    return `${idx + 1}. ${name}${nonEdibleTag} — ${item.qty} x ${formatINR(p.price)}${unit} = ${lineTotal}`;
  });

  const deliveryText =
    customer.city === 'Arrah, Bihar'
      ? isHindi
        ? 'मुफ्त (आरा, बिहार)'
        : 'Free (Arrah, Bihar)'
      : customer.city.includes('Pickup')
        ? isHindi
          ? 'दुकान से पिकअप (मुफ्त)'
          : 'Shop Pickup (Free)'
        : isHindi
          ? 'व्हाट्सएप पर पुष्टि करें'
          : 'Confirm on WhatsApp';

  const totalsBlock = isHindi
    ? `\n*कुल राशि:* ${formatINR(subtotal)}\n*डिलीवरी:* ${deliveryText}`
    : `\n*Total Amount:* ${formatINR(subtotal)}\n*Delivery:* ${deliveryText}`;

  const detailsHeader = isHindi ? '\n\n*ग्राहक का विवरण:*' : '\n\n*Customer Delivery Details:*';
  const nameLine = isHindi ? `नाम: ${customer.name}` : `Name: ${customer.name}`;
  const phoneLine = isHindi ? `फोन: ${customer.phone}` : `Phone: ${customer.phone}`;
  const cityLine = isHindi ? `क्षेत्र: ${customer.city}` : `Area: ${customer.city}`;
  const addressLine = isHindi ? `पता: ${customer.address}` : `Address: ${customer.address}`;
  const noteLine = customer.note
    ? isHindi
      ? `\nनोट: ${customer.note}`
      : `\nNote: ${customer.note}`
    : '';

  return `${header}\n\n${lines.join('\n')}${totalsBlock}${detailsHeader}\n${nameLine}\n${phoneLine}\n${cityLine}\n${addressLine}${noteLine}`;
}

/* --------------------------------------------------------------------------
   9. IMAGE ERROR RESILIENCE (Hide broken img so CSS fallback shows cleanly)
   -------------------------------------------------------------------------- */
function attachImageFallback(imgEl) {
  imgEl.addEventListener('error', () => {
    imgEl.style.opacity = '0';
  });
}

/* --------------------------------------------------------------------------
   10. RENDERING FUNCTIONS
   -------------------------------------------------------------------------- */
function applyTranslations() {
  document.documentElement.lang = currentLang;

  // Update all text elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  // Update placeholders
  const searchInput = document.getElementById('product-search');
  if (searchInput) searchInput.placeholder = t('search_placeholder');

  const fieldMap = [
    ['customer-name', 'form_name_ph'],
    ['customer-phone', 'form_phone_ph'],
    ['customer-address', 'form_address_ph'],
    ['customer-note', 'form_note_ph'],
  ];
  fieldMap.forEach(([id, key]) => {
    const input = document.getElementById(id);
    if (input) input.placeholder = t(key);
  });

  // Update language button label
  const langLabel = document.getElementById('lang-toggle-label');
  if (langLabel) langLabel.textContent = t('lang_btn');

  // Update dynamic contact phone / WhatsApp links from SHOP_CONFIG
  const phoneLink = document.getElementById('contact-phone-link');
  if (phoneLink) {
    phoneLink.textContent = SHOP_CONFIG.phoneDisplay;
    phoneLink.href = `tel:${SHOP_CONFIG.phoneDisplay}`;
  }
  const phoneNote = document.getElementById('phone-placeholder-note');
  if (phoneNote) phoneNote.hidden = !SHOP_CONFIG.isPhonePlaceholder;

  const cartVerifyNote = document.getElementById('cart-verify-note');
  if (cartVerifyNote) cartVerifyNote.hidden = !SHOP_CONFIG.isPhonePlaceholder;

  const waUrl = buildWhatsAppLink(getGeneralInquiryText());
  const contactWaBtn = document.getElementById('contact-whatsapp-btn');
  const floatingWaBtn = document.getElementById('floating-wa');
  if (contactWaBtn) contactWaBtn.href = waUrl;
  if (floatingWaBtn) floatingWaBtn.href = waUrl;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const emptyState = document.getElementById('products-empty');
  if (!grid || !emptyState) return;

  const query = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory = activeFilter === 'all' || product.category === activeFilter;
    if (!matchesCategory) return false;
    if (!query) return true;
    const searchable = [
      product.name.en,
      product.name.hi,
      product.desc.en,
      product.desc.hi,
      product.categoryLabel.en,
      product.categoryLabel.hi,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(query);
  });

  grid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  filtered.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    // Media wrapper with resilient fallback
    const media = document.createElement('div');
    media.className = 'product-media';

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.alt[currentLang];
    img.loading = 'lazy';
    img.decoding = 'async';
    img.setAttribute('referrerpolicy', 'no-referrer');
    attachImageFallback(img);

    const fallback = document.createElement('div');
    fallback.className = 'img-fallback';
    fallback.setAttribute('aria-hidden', 'true');
    fallback.textContent = product.name[currentLang];

    media.appendChild(img);
    media.appendChild(fallback);

    // Body content
    const body = document.createElement('div');
    body.className = 'product-body';

    const metaLine = document.createElement('div');
    metaLine.className = 'product-meta-line';

    const catSpan = document.createElement('span');
    catSpan.textContent = product.categoryLabel[currentLang];
    metaLine.appendChild(catSpan);

    if (product.isBestSeller) {
      const bestSpan = document.createElement('span');
      bestSpan.className = 'product-bestseller';
      bestSpan.textContent = t('best_seller_label');
      metaLine.appendChild(bestSpan);
    }

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = product.name[currentLang];

    const desc = document.createElement('p');
    desc.className = 'product-desc';
    desc.textContent = product.desc[currentLang];

    body.appendChild(metaLine);
    body.appendChild(title);
    body.appendChild(desc);

    // Explicit non-edible warning for Puja Ghee
    if (!product.isEdible && product.warning) {
      const warn = document.createElement('p');
      warn.className = 'product-non-edible';
      warn.textContent = product.warning[currentLang];
      body.appendChild(warn);
    }

    // Footer: Price + Quantity Selector + Add to Cart
    const footer = document.createElement('div');
    footer.className = 'product-footer';

    const priceRow = document.createElement('div');
    priceRow.className = 'product-price-row';

    const priceSpan = document.createElement('span');
    priceSpan.className = 'product-price';
    priceSpan.textContent = formatINR(product.price);

    const unitSpan = document.createElement('span');
    unitSpan.className = 'product-unit';
    unitSpan.textContent = t(product.unitKey);
    priceSpan.appendChild(document.createTextNode(' '));
    priceSpan.appendChild(unitSpan);
    priceRow.appendChild(priceSpan);

    const actions = document.createElement('div');
    actions.className = 'product-actions';

    // Quantity stepper
    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'qty-btn';
    decBtn.textContent = '−';
    decBtn.setAttribute('aria-label', `Decrease quantity of ${product.name[currentLang]}`);

    const qtyValue = document.createElement('span');
    qtyValue.className = 'qty-value';
    qtyValue.textContent = String(cardQuantities[product.id] || 1);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'qty-btn';
    incBtn.textContent = '+';
    incBtn.setAttribute('aria-label', `Increase quantity of ${product.name[currentLang]}`);

    decBtn.addEventListener('click', () => {
      const next = Math.max(1, (cardQuantities[product.id] || 1) - 1);
      cardQuantities[product.id] = next;
      qtyValue.textContent = String(next);
    });

    incBtn.addEventListener('click', () => {
      const next = Math.min(20, (cardQuantities[product.id] || 1) + 1);
      cardQuantities[product.id] = next;
      qtyValue.textContent = String(next);
    });

    stepper.appendChild(decBtn);
    stepper.appendChild(qtyValue);
    stepper.appendChild(incBtn);

    // Add to Cart button
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'add-to-cart-btn';
    addBtn.textContent = t('add_to_cart');
    addBtn.addEventListener('click', () => {
      const qtyToAdd = cardQuantities[product.id] || 1;
      addToCart(product.id, qtyToAdd);
      addBtn.classList.add('is-added');
      addBtn.textContent = t('added_to_cart');
      setTimeout(() => {
        addBtn.classList.remove('is-added');
        addBtn.textContent = t('add_to_cart');
      }, 1100);
    });

    actions.appendChild(stepper);
    actions.appendChild(addBtn);

    footer.appendChild(priceRow);
    footer.appendChild(actions);
    body.appendChild(footer);

    card.appendChild(media);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;
  grid.innerHTML = '';

  SAMPLE_REVIEWS.forEach((rev) => {
    const card = document.createElement('article');
    card.className = 'review-card';

    const label = document.createElement('p');
    label.className = 'review-label';
    label.textContent = t('review_badge_text');

    const quote = document.createElement('p');
    quote.className = 'review-quote';
    quote.textContent = `"${rev.quote[currentLang]}"`;

    const author = document.createElement('div');
    author.className = 'review-author';

    const name = document.createElement('strong');
    name.textContent = rev.author[currentLang];

    const loc = document.createElement('span');
    loc.textContent = rev.location[currentLang];

    author.appendChild(name);
    author.appendChild(loc);

    card.appendChild(label);
    card.appendChild(quote);
    card.appendChild(author);
    grid.appendChild(card);
  });
}

function renderFaqs() {
  const list = document.getElementById('faq-list');
  if (!list) return;
  list.innerHTML = '';

  FAQS.forEach((faq, idx) => {
    const item = document.createElement('div');
    item.className = 'faq-item';

    const answerId = `faq-answer-${idx}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq-question';
    btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
    btn.setAttribute('aria-controls', answerId);

    const qText = document.createElement('span');
    qText.textContent = faq.q[currentLang];

    const icon = document.createElement('span');
    icon.className = 'faq-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '+';

    btn.appendChild(qText);
    btn.appendChild(icon);

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    answer.id = answerId;
    answer.hidden = idx !== 0;
    answer.textContent = faq.a[currentLang];

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      answer.hidden = expanded;
    });

    item.appendChild(btn);
    item.appendChild(answer);
    list.appendChild(item);
  });
}

/* --------------------------------------------------------------------------
   11. SHOPPING CART LOGIC
   -------------------------------------------------------------------------- */
function addToCart(productId, qty) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty = Math.min(99, existing.qty + qty);
  } else {
    cart.push({ id: productId, qty: Math.max(1, qty) });
  }
  saveCart();
  updateCartUI();
  const product = getProduct(productId);
  if (product) {
    showToast(`${product.name[currentLang]} ${t('toast_added')}`);
  }
}

function updateCartItemQty(productId, delta) {
  const idx = cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  const nextQty = cart[idx].qty + delta;
  if (nextQty <= 0) {
    cart.splice(idx, 1);
    showToast(t('toast_removed'));
  } else {
    cart[idx].qty = Math.min(99, nextQty);
  }
  saveCart();
  updateCartUI();
}

function removeCartItem(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
  showToast(t('toast_removed'));
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast(t('toast_cleared'));
}

function updateDeliveryLabel() {
  const citySelect = document.getElementById('customer-city');
  const deliveryLabel = document.getElementById('cart-delivery-label');
  if (!citySelect || !deliveryLabel) return;

  if (citySelect.value === 'Arrah, Bihar') {
    deliveryLabel.textContent = t('cart_delivery_free');
  } else if (citySelect.value.includes('Pickup')) {
    deliveryLabel.textContent = t('cart_delivery_pickup');
  } else {
    deliveryLabel.textContent = t('cart_delivery_confirm');
  }
}

function updateCartUI() {
  const countBadge = document.getElementById('cart-count');
  const drawerSub = document.getElementById('cart-drawer-sub');
  const emptyBlock = document.getElementById('cart-empty');
  const filledBlock = document.getElementById('cart-filled');
  const footerBlock = document.getElementById('cart-footer');
  const listEl = document.getElementById('cart-items-list');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');

  const totalItems = getTotalItems();
  if (countBadge) countBadge.textContent = String(totalItems);

  if (drawerSub) {
    drawerSub.textContent =
      currentLang === 'hi'
        ? `${totalItems} उत्पाद`
        : `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
  }

  if (cart.length === 0) {
    if (emptyBlock) emptyBlock.hidden = false;
    if (filledBlock) filledBlock.hidden = true;
    if (footerBlock) footerBlock.hidden = true;
    return;
  }

  if (emptyBlock) emptyBlock.hidden = true;
  if (filledBlock) filledBlock.hidden = false;
  if (footerBlock) footerBlock.hidden = false;

  if (listEl) {
    listEl.innerHTML = '';
    cart.forEach((item) => {
      const p = getProduct(item.id);
      if (!p) return;

      const li = document.createElement('li');
      li.className = 'cart-item';

      const img = document.createElement('img');
      img.className = 'cart-item-img';
      img.src = p.image;
      img.alt = p.alt[currentLang];
      img.setAttribute('referrerpolicy', 'no-referrer');
      attachImageFallback(img);

      const content = document.createElement('div');

      const top = document.createElement('div');
      top.className = 'cart-item-top';

      const name = document.createElement('p');
      name.className = 'cart-item-name';
      name.textContent = p.name[currentLang];

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cart-item-remove';
      removeBtn.textContent = t('cart_remove');
      removeBtn.addEventListener('click', () => removeCartItem(p.id));

      top.appendChild(name);
      top.appendChild(removeBtn);

      const unit = document.createElement('p');
      unit.className = 'cart-item-unit';
      unit.textContent = `${formatINR(p.price)}${t(p.unitKey)}`;

      content.appendChild(top);
      content.appendChild(unit);

      if (!p.isEdible) {
        const warn = document.createElement('p');
        warn.className = 'cart-item-warning';
        warn.textContent = t('cart_non_edible_short');
        content.appendChild(warn);
      }

      const bottom = document.createElement('div');
      bottom.className = 'cart-item-bottom';

      const stepper = document.createElement('div');
      stepper.className = 'cart-qty-stepper';

      const dec = document.createElement('button');
      dec.type = 'button';
      dec.className = 'cart-qty-btn';
      dec.textContent = '−';
      dec.setAttribute('aria-label', `Decrease quantity of ${p.name[currentLang]}`);
      dec.addEventListener('click', () => updateCartItemQty(p.id, -1));

      const qty = document.createElement('span');
      qty.className = 'cart-qty-num';
      qty.textContent = String(item.qty);

      const inc = document.createElement('button');
      inc.type = 'button';
      inc.className = 'cart-qty-btn';
      inc.textContent = '+';
      inc.setAttribute('aria-label', `Increase quantity of ${p.name[currentLang]}`);
      inc.addEventListener('click', () => updateCartItemQty(p.id, 1));

      stepper.appendChild(dec);
      stepper.appendChild(qty);
      stepper.appendChild(inc);

      const lineTotal = document.createElement('span');
      lineTotal.className = 'cart-item-subtotal';
      lineTotal.textContent = formatINR(p.price * item.qty);

      bottom.appendChild(stepper);
      bottom.appendChild(lineTotal);
      content.appendChild(bottom);

      li.appendChild(img);
      li.appendChild(content);
      listEl.appendChild(li);
    });
  }

  const subtotal = getCartSubtotal();
  if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
  if (totalEl) totalEl.textContent = formatINR(subtotal);
  updateDeliveryLabel();
}

/* --------------------------------------------------------------------------
   12. DRAWER OPEN / CLOSE
   -------------------------------------------------------------------------- */
function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const openBtn = document.getElementById('cart-open-btn');
  if (!drawer || !backdrop) return;

  drawer.hidden = false;
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
  });
  if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('cart-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const openBtn = document.getElementById('cart-open-btn');
  if (!drawer || !backdrop) return;

  drawer.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';

  setTimeout(() => {
    drawer.hidden = true;
    backdrop.hidden = true;
  }, 260);
}

/* --------------------------------------------------------------------------
   13. ORDER VALIDATION & WHATSAPP SUBMISSION
   -------------------------------------------------------------------------- */
function getCustomerDetails() {
  const name = (document.getElementById('customer-name')?.value || '').trim();
  const phone = (document.getElementById('customer-phone')?.value || '').trim();
  const city = document.getElementById('customer-city')?.value || 'Arrah, Bihar';
  const address = (document.getElementById('customer-address')?.value || '').trim();
  const note = (document.getElementById('customer-note')?.value || '').trim();
  return { name, phone, city, address, note };
}

function validateCustomerDetails(customer) {
  const errorEl = document.getElementById('form-error');
  if (!errorEl) return true;

  if (!customer.name || !customer.phone || !customer.address) {
    errorEl.textContent = t('err_required');
    errorEl.hidden = false;
    return false;
  }

  const digitsOnly = customer.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    errorEl.textContent = t('err_phone');
    errorEl.hidden = false;
    return false;
  }

  errorEl.hidden = true;
  errorEl.textContent = '';
  return true;
}

function triggerExternalLink(url) {
  // Uses a temporary anchor click so iframes handle external navigation cleanly
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

function handlePlaceOrder() {
  if (cart.length === 0) return;
  const customer = getCustomerDetails();
  if (!validateCustomerDetails(customer)) return;

  const message = formatOrderMessage(customer);
  const url = buildWhatsAppLink(message);
  triggerExternalLink(url);
}

async function handleCopyOrder() {
  if (cart.length === 0) return;
  const customer = getCustomerDetails();
  const fallbackCustomer = {
    name: customer.name || '(Add your name)',
    phone: customer.phone || '(Add your phone)',
    city: customer.city,
    address: customer.address || '(Add your address)',
    note: customer.note,
  };
  const message = formatOrderMessage(fallbackCustomer);

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(message);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast(t('toast_copied'));
  } catch {
    showToast(t('toast_copy_fail'));
  }
}

/* --------------------------------------------------------------------------
   14. INITIALIZATION & EVENT LISTENERS
   -------------------------------------------------------------------------- */
function init() {
  // Set hero image fallback handler
  const heroImg = document.getElementById('hero-img');
  if (heroImg) {
    heroImg.src = SHOP_CONFIG.heroImage;
    attachImageFallback(heroImg);
  }

  // Initial render
  applyTranslations();
  renderProducts();
  renderReviews();
  renderFaqs();
  updateCartUI();

  // Dismissible announcement banner
  const closeAnnouncementBtn = document.getElementById('close-announcement');
  const announcementBar = document.getElementById('announcement-bar');
  if (closeAnnouncementBtn && announcementBar) {
    closeAnnouncementBtn.addEventListener('click', () => {
      announcementBar.hidden = true;
    });
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Language toggle (English / Hindi)
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      saveLanguage(currentLang);
      applyTranslations();
      renderProducts();
      renderReviews();
      renderFaqs();
      updateCartUI();
      showToast(t('toast_lang'));
    });
  }

  // Search input
  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Category filter tabs
  const filterButtons = document.querySelectorAll('.filter-tab');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProducts();
    });
  });

  // Footer quick filter links
  document.querySelectorAll('[data-quick-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const filter = link.getAttribute('data-quick-filter') || 'all';
      activeFilter = filter;
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((b) => {
        const active = b.getAttribute('data-filter') === filter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProducts();
    });
  });

  // Reset filters from empty state
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      activeFilter = 'all';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((b) => {
        const active = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProducts();
    });
  }

  // Cart drawer buttons
  document.getElementById('cart-open-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('open-cart-from-contact')?.addEventListener('click', openCartDrawer);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cart-backdrop')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cart-browse-btn')?.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Keyboard Escape closes cart drawer or mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const drawer = document.getElementById('cart-drawer');
      if (drawer && !drawer.hidden) closeCartDrawer();
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileMenuBtn?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Delivery area select updates delivery fee label
  document.getElementById('customer-city')?.addEventListener('change', updateDeliveryLabel);

  // Cart actions
  document.getElementById('place-order-btn')?.addEventListener('click', handlePlaceOrder);
  document.getElementById('copy-order-btn')?.addEventListener('click', handleCopyOrder);
  document.getElementById('clear-cart-btn')?.addEventListener('click', clearCart);

  // Placeholder social buttons
  document.querySelectorAll('.footer-social-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(t('toast_social'));
    });
  });
}

document.addEventListener('DOMContentLoaded', init);
