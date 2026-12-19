export const LANGUAGES = ["en", "bn"] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_COOKIE = "kh-lang";

export function isLanguage(value: string | undefined): value is Language {
  return value === "en" || value === "bn";
}

const en = {
  "brand.name": "KrishiHaat",
  "brand.tagline": "Straight from the farm to your home",

  "nav.home": "Home",
  "nav.batches": "Harvest Batches",
  "nav.ai": "AI Assistant",
  "nav.about": "About",
  "nav.login": "Login",
  "nav.register": "Register",
  "nav.dashboard": "Dashboard",
  "nav.logout": "Logout",

  "common.loading": "Loading...",
  "common.save": "Save",
  "common.cancel": "Cancel",
  "common.delete": "Delete",
  "common.search": "Search",

  "theme.toggle": "Switch theme",
  "lang.toggle": "Switch language",

  "auth.login.title": "Welcome back",
  "auth.login.subtitle": "Log in to your KrishiHaat account",
  "auth.register.title": "Create your account",
  "auth.register.subtitle": "Join KrishiHaat as a buyer or a farmer group",
  "auth.name": "Full name",
  "auth.email": "Email",
  "auth.password": "Password",
  "auth.phone": "Phone",
  "auth.district": "District",
  "auth.district.placeholder": "Select your district",
  "auth.accountType": "Account type",
  "auth.type.user": "User (Buyer)",
  "auth.type.userHint": "Browse and pre-order harvests",
  "auth.type.operator": "Operator (Farmer group)",
  "auth.type.operatorHint": "Sell your upcoming harvest",
  "auth.farmName": "Farm / group name",
  "auth.login.submit": "Log in",
  "auth.register.submit": "Create account",
  "auth.google": "Continue with Google",
  "auth.or": "or",
  "auth.noAccount": "Don't have an account?",
  "auth.haveAccount": "Already have an account?",
  "auth.showPassword": "Show password",
  "auth.hidePassword": "Hide password",
  "auth.toast.registered": "Account created successfully",
  "auth.toast.loggedIn": "Logged in successfully",
  "auth.toast.loginFailed": "Invalid email or password",
  "auth.toast.registerFailed": "Could not create the account",
  "auth.toast.googleFailed": "Google login failed. Please try again.",
  "auth.err.name": "Please enter your full name",
  "auth.err.email": "Please enter a valid email address",
  "auth.err.passwordRequired": "Please enter your password",
  "auth.err.passwordMin": "Password must be at least 6 characters",
  "auth.err.passwordUpper": "Password must include an uppercase letter",
  "auth.err.passwordLower": "Password must include a lowercase letter",
  "auth.err.phone": "Enter a valid Bangladeshi phone number (e.g. 01712345678)",
  "auth.err.district": "Please select your district",
  "auth.err.farmName": "Farm / group name is required for operators",
  "auth.checking": "Checking your account...",
  "nav.menu": "Open menu",
  "nav.account": "Account menu",
  "nav.main": "Main navigation",
  "role.user": "User",
  "role.operator": "Operator",
  "role.admin": "Admin",
  "toast.loggedOut": "Logged out successfully",
  "category.fruit": "Fruit",
  "category.vegetable": "Vegetable",
  "category.rice": "Rice & Grain",
  "category.fish": "Fish",
  "category.honey": "Honey & Dairy",
  "category.spice": "Spice",
  "footer.about":
    "A farm-to-home platform where verified farmer groups sell their upcoming harvest straight to city buyers.",
  "footer.quickLinks": "Quick links",
  "footer.categories": "Crop categories",
  "footer.contact": "Contact us",
  "footer.followUs": "Follow us",
  "footer.sell": "Sell Your Harvest",
  "footer.address": "House 12, Road 5, Dhanmondi, Dhaka 1209, Bangladesh",
  "footer.rights": "All rights reserved.",
  "unit.kg": "kg",

  "hero.eyebrow": "Farm-to-home harvest pre-order",
  "hero.title": "Pre-order This Season's Harvest, Straight From the Farmer",
  "hero.subtitle":
    "Verified farmer groups sell their upcoming harvest directly to you. Pay before it is picked, skip the middlemen, and get fresh produce at a fair price.",
  "hero.browse": "Browse Harvests",
  "hero.sell": "Sell Your Harvest",
  "hero.chip1": "Verified farmer groups",
  "hero.chip2": "Secure online payment",
  "hero.chip3": "Delivered after harvest",
  "hero.sample.label": "Sample batch",
  "hero.sample.tag": "Open for pre-order",
  "hero.sample.title": "Rajshahi Himsagar Mango",
  "hero.sample.farm": "Barind Growers Cooperative",
  "hero.sample.left": "1,240 kg left of 2,000 kg",
  "hero.sample.harvest": "Harvest on 10 June",
  "hero.sample.price": "৳120 / kg",

  "home.batches.eyebrow": "Fresh on the platform",
  "home.batches.title": "Open Harvest Batches",
  "home.batches.subtitle":
    "Reserve your share of the upcoming harvest before it is picked.",
  "home.batches.viewAll": "View all batches",
  "home.batches.empty": "No open batches right now",
  "home.batches.emptyHint":
    "New harvests are posted regularly. Please check back soon.",
  "home.batches.error": "We could not load the batches",
  "home.batches.errorHint": "Please refresh the page in a moment.",

  "batch.viewDetails": "View Details",
  "batch.soldOut": "Sold Out",
  "batch.perKg": "per kg",
  "batch.harvest": "Harvest",
  "batch.available": "available",

  "how.eyebrow": "Simple process",
  "how.title": "How KrishiHaat Works",
  "how.subtitle":
    "Four easy steps from choosing a harvest to receiving it at your door.",
  "how.step1.title": "Choose a Harvest",
  "how.step1.text":
    "Browse open batches from verified farmer groups and pick the crop, district and harvest date you like.",
  "how.step2.title": "Pre-order in kg",
  "how.step2.text":
    "Enter how many kilograms you need. The total, including delivery, is shown before you pay.",
  "how.step3.title": "Pay Securely",
  "how.step3.text":
    "Pay online by card. Your order is confirmed only after the payment is verified.",
  "how.step4.title": "Get It Delivered After Harvest",
  "how.step4.text":
    "The farmer picks, packs and dispatches your order after the harvest, and you can follow every status.",

  "why.eyebrow": "Why KrishiHaat",
  "why.title": "Why Buy Directly From Farmers",
  "why.subtitle":
    "Fewer steps, fairer prices, and you know where your food comes from.",
  "why.p1.title": "Fair prices, no middlemen",
  "why.p1.text":
    "Produce usually passes through 3 to 4 middlemen. Here it goes straight from the farmer to you.",
  "why.p2.title": "A source you can trace",
  "why.p2.text":
    "Every batch shows the farm, the operator and the district it comes from.",
  "why.p3.title": "Verified farmer groups",
  "why.p3.text":
    "Only operators approved by our admin team can post a harvest batch.",
  "why.p4.title": "Farmers earn before harvest",
  "why.p4.text":
    "Pre-orders show real demand, so farmers can plan better and earn a fair income.",
  "cta.title": "Are you a farmer or an agro-entrepreneur?",
  "cta.text":
    "Register as an operator, get verified, and sell your upcoming harvest directly to city buyers.",
};

export type TranslationKey = keyof typeof en;

const bn: Record<TranslationKey, string> = {
  "brand.name": "কৃষিহাট",
  "brand.tagline": "খামার থেকে সরাসরি আপনার ঘরে",

  "nav.home": "হোম",
  "nav.batches": "হার্ভেস্ট ব্যাচ",
  "nav.ai": "এআই সহকারী",
  "nav.about": "আমাদের সম্পর্কে",
  "nav.login": "লগইন",
  "nav.register": "রেজিস্টার",
  "nav.dashboard": "ড্যাশবোর্ড",
  "nav.logout": "লগআউট",

  "common.loading": "লোড হচ্ছে...",
  "common.save": "সংরক্ষণ করুন",
  "common.cancel": "বাতিল",
  "common.delete": "মুছে ফেলুন",
  "common.search": "খুঁজুন",

  "theme.toggle": "থিম পরিবর্তন করুন",
  "lang.toggle": "ভাষা পরিবর্তন করুন",

  "auth.login.title": "আবার স্বাগতম",
  "auth.login.subtitle": "আপনার কৃষিহাট অ্যাকাউন্টে লগইন করুন",
  "auth.register.title": "অ্যাকাউন্ট তৈরি করুন",
  "auth.register.subtitle": "ক্রেতা বা কৃষক গ্রুপ হিসেবে কৃষিহাটে যোগ দিন",
  "auth.name": "পূর্ণ নাম",
  "auth.email": "ইমেইল",
  "auth.password": "পাসওয়ার্ড",
  "auth.phone": "ফোন",
  "auth.district": "জেলা",
  "auth.district.placeholder": "আপনার জেলা নির্বাচন করুন",
  "auth.accountType": "অ্যাকাউন্টের ধরন",
  "auth.type.user": "ইউজার (ক্রেতা)",
  "auth.type.userHint": "ফসল দেখুন ও প্রি-অর্ডার করুন",
  "auth.type.operator": "অপারেটর (কৃষক গ্রুপ)",
  "auth.type.operatorHint": "আপনার আসন্ন ফসল বিক্রি করুন",
  "auth.farmName": "খামার / গ্রুপের নাম",
  "auth.login.submit": "লগইন করুন",
  "auth.register.submit": "অ্যাকাউন্ট তৈরি করুন",
  "auth.google": "গুগল দিয়ে চালিয়ে যান",
  "auth.or": "অথবা",
  "auth.noAccount": "অ্যাকাউন্ট নেই?",
  "auth.haveAccount": "ইতিমধ্যে অ্যাকাউন্ট আছে?",
  "auth.showPassword": "পাসওয়ার্ড দেখান",
  "auth.hidePassword": "পাসওয়ার্ড লুকান",
  "auth.toast.registered": "অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে",
  "auth.toast.loggedIn": "সফলভাবে লগইন হয়েছে",
  "auth.toast.loginFailed": "ইমেইল বা পাসওয়ার্ড ভুল",
  "auth.toast.registerFailed": "অ্যাকাউন্ট তৈরি করা যায়নি",
  "auth.toast.googleFailed": "গুগল লগইন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।",
  "auth.err.name": "আপনার পূর্ণ নাম লিখুন",
  "auth.err.email": "সঠিক ইমেইল ঠিকানা লিখুন",
  "auth.err.passwordRequired": "আপনার পাসওয়ার্ড লিখুন",
  "auth.err.passwordMin": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে",
  "auth.err.passwordUpper": "পাসওয়ার্ডে একটি বড় হাতের অক্ষর থাকতে হবে",
  "auth.err.passwordLower": "পাসওয়ার্ডে একটি ছোট হাতের অক্ষর থাকতে হবে",
  "auth.err.phone": "সঠিক বাংলাদেশি ফোন নম্বর দিন (যেমন 01712345678)",
  "auth.err.district": "আপনার জেলা নির্বাচন করুন",
  "auth.err.farmName": "অপারেটরের জন্য খামার / গ্রুপের নাম আবশ্যক",
  "auth.checking": "আপনার অ্যাকাউন্ট যাচাই করা হচ্ছে...",
  "nav.menu": "মেনু খুলুন",
  "nav.account": "অ্যাকাউন্ট মেনু",
  "nav.main": "প্রধান নেভিগেশন",
  "role.user": "ইউজার",
  "role.operator": "অপারেটর",
  "role.admin": "অ্যাডমিন",
  "toast.loggedOut": "সফলভাবে লগআউট হয়েছে",
  "category.fruit": "ফল",
  "category.vegetable": "সবজি",
  "category.rice": "চাল ও শস্য",
  "category.fish": "মাছ",
  "category.honey": "মধু ও দুগ্ধজাত",
  "category.spice": "মসলা",
  "footer.about":
    "কৃষিহাট এমন একটি প্ল্যাটফর্ম, যেখানে যাচাইকৃত কৃষক গ্রুপ তাদের আসন্ন ফসল সরাসরি শহরের ক্রেতাদের কাছে বিক্রি করে।",
  "footer.quickLinks": "দ্রুত লিংক",
  "footer.categories": "ফসলের ধরন",
  "footer.contact": "যোগাযোগ",
  "footer.followUs": "আমাদের অনুসরণ করুন",
  "footer.sell": "আপনার ফসল বিক্রি করুন",
  "footer.address": "বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা ১২০৯, বাংলাদেশ",
  "footer.rights": "সর্বস্বত্ব সংরক্ষিত।",
  "unit.kg": "কেজি",

  "hero.eyebrow": "খামার থেকে ঘরে ফসল প্রি-অর্ডার",
  "hero.title": "এই মৌসুমের ফসল প্রি-অর্ডার করুন, সরাসরি কৃষকের কাছ থেকে",
  "hero.subtitle":
    "যাচাইকৃত কৃষক গ্রুপ তাদের আসন্ন ফসল সরাসরি আপনার কাছে বিক্রি করে। ফসল তোলার আগেই মূল্য পরিশোধ করুন, মধ্যস্বত্বভোগী এড়িয়ে চলুন এবং ন্যায্য দামে তাজা ফসল পান।",
  "hero.browse": "ফসল দেখুন",
  "hero.sell": "আপনার ফসল বিক্রি করুন",
  "hero.chip1": "যাচাইকৃত কৃষক গ্রুপ",
  "hero.chip2": "নিরাপদ অনলাইন পেমেন্ট",
  "hero.chip3": "ফসল তোলার পর ডেলিভারি",
  "hero.sample.label": "নমুনা ব্যাচ",
  "hero.sample.tag": "প্রি-অর্ডারের জন্য উন্মুক্ত",
  "hero.sample.title": "রাজশাহীর হিমসাগর আম",
  "hero.sample.farm": "বরেন্দ্র গ্রোয়ার্স কো-অপারেটিভ",
  "hero.sample.left": "২,০০০ কেজির মধ্যে ১,২৪০ কেজি বাকি",
  "hero.sample.harvest": "১০ জুন ফসল তোলা হবে",
  "hero.sample.price": "৳১২০ / কেজি",

  "home.batches.eyebrow": "প্ল্যাটফর্মে নতুন",
  "home.batches.title": "উন্মুক্ত হার্ভেস্ট ব্যাচ",
  "home.batches.subtitle": "ফসল তোলার আগেই আসন্ন ফসলে আপনার অংশ নিশ্চিত করুন।",
  "home.batches.viewAll": "সব ব্যাচ দেখুন",
  "home.batches.empty": "এই মুহূর্তে কোনো উন্মুক্ত ব্যাচ নেই",
  "home.batches.emptyHint": "নতুন ফসল নিয়মিত যোগ হয়। কিছুক্ষণ পর আবার দেখুন।",
  "home.batches.error": "ব্যাচগুলো লোড করা যায়নি",
  "home.batches.errorHint": "কিছুক্ষণ পর পেজটি রিফ্রেশ করুন।",

  "batch.viewDetails": "বিস্তারিত দেখুন",
  "batch.soldOut": "বিক্রি শেষ",
  "batch.perKg": "প্রতি কেজি",
  "batch.harvest": "ফসল তোলা",
  "batch.available": "উপলব্ধ",

  "how.eyebrow": "সহজ প্রক্রিয়া",
  "how.title": "কৃষিহাট যেভাবে কাজ করে",
  "how.subtitle":
    "ফসল বেছে নেওয়া থেকে দরজায় পৌঁছানো পর্যন্ত মাত্র চারটি ধাপ।",
  "how.step1.title": "ফসল বেছে নিন",
  "how.step1.text":
    "যাচাইকৃত কৃষক গ্রুপের উন্মুক্ত ব্যাচ দেখুন এবং পছন্দের ফসল, জেলা ও ফসল তোলার তারিখ বেছে নিন।",
  "how.step2.title": "কেজিতে প্রি-অর্ডার করুন",
  "how.step2.text":
    "কত কেজি লাগবে লিখুন। ডেলিভারি চার্জসহ মোট দাম পেমেন্টের আগেই দেখতে পাবেন।",
  "how.step3.title": "নিরাপদে পেমেন্ট করুন",
  "how.step3.text":
    "কার্ডের মাধ্যমে অনলাইনে পেমেন্ট করুন। পেমেন্ট যাচাই হওয়ার পরই আপনার অর্ডার নিশ্চিত হয়।",
  "how.step4.title": "ফসল তোলার পর ডেলিভারি পান",
  "how.step4.text":
    "ফসল তোলার পর কৃষক তা বাছাই, প্যাক ও পাঠিয়ে দেন, আর আপনি প্রতিটি ধাপ অনুসরণ করতে পারেন।",

  "why.eyebrow": "কেন কৃষিহাট",
  "why.title": "কেন সরাসরি কৃষকের কাছ থেকে কিনবেন",
  "why.subtitle":
    "কম ধাপ, ন্যায্য দাম, আর আপনি জানেন আপনার খাবার কোথা থেকে এসেছে।",
  "why.p1.title": "ন্যায্য দাম, মধ্যস্বত্বভোগী ছাড়া",
  "why.p1.text":
    "সাধারণত ফসল ৩ থেকে ৪ জন মধ্যস্বত্বভোগীর হাত ঘুরে আসে। এখানে তা সরাসরি কৃষকের কাছ থেকে আপনার কাছে আসে।",
  "why.p2.title": "উৎস জানা যায়",
  "why.p2.text":
    "প্রতিটি ব্যাচে খামারের নাম, অপারেটর এবং জেলা স্পষ্টভাবে দেখানো থাকে।",
  "why.p3.title": "যাচাইকৃত কৃষক গ্রুপ",
  "why.p3.text":
    "শুধু অ্যাডমিন দ্বারা অনুমোদিত অপারেটররাই হার্ভেস্ট ব্যাচ দিতে পারেন।",
  "why.p4.title": "ফসল তোলার আগেই কৃষকের আয়",
  "why.p4.text":
    "প্রি-অর্ডারে চাহিদা আগে থেকেই জানা যায়, তাই কৃষক ভালোভাবে পরিকল্পনা করতে পারেন এবং ন্যায্য আয় করেন।",
  "cta.title": "আপনি কি কৃষক বা কৃষি-উদ্যোক্তা?",
  "cta.text":
    "অপারেটর হিসেবে রেজিস্টার করুন, যাচাই হয়ে নিন এবং আপনার আসন্ন ফসল সরাসরি শহরের ক্রেতাদের কাছে বিক্রি করুন।",
};

export const dictionaries: Record<Language, Record<TranslationKey, string>> = {
  en,
  bn,
};
