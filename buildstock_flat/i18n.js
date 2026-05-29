// ===== i18n — English & Amharic =====

window.TRANSLATIONS = {
  en: {
    // App
    appName: 'BuildStock',
    appTagline: 'Construction Equipment Inventory',

    // Auth
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signOut: 'Sign Out',
    email: 'Email',
    password: 'Password',
    fullName: 'Full Name',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    signingIn: 'Signing in…',
    signingUp: 'Creating account…',
    authError: 'Authentication failed. Check your credentials.',
    welcomeBack: 'Welcome back',
    createAccount: 'Create your account',

    // Nav
    dashboard: 'Dashboard',
    products: 'Products',
    recordSale: 'Record Sale',
    salesHistory: 'Sales History',
    employees: 'Employees',
    settings: 'Settings',

    // Dashboard
    totalRevenue: 'Total Revenue',
    totalProfit: 'Total Profit',
    inventoryValue: 'Inventory Value',
    lowStock: 'Low Stock',
    itemsNeedReorder: 'items need reorder',
    salesTotal: 'sales total',
    margin: 'margin',
    topProducts: 'Top Products by Revenue',
    recentSales: 'Recent Sales',
    viewAll: 'View all',
    noSalesYet: 'No sales recorded yet.',
    lowStockAlert: 'items low on stock',

    // Products
    productsTitle: 'Products',
    itemsInInventory: 'items in inventory',
    addProduct: 'Add Product',
    productName: 'Product Name',
    category: 'Category',
    costPrice: 'Cost Price ($)',
    sellingPrice: 'Selling Price ($)',
    quantity: 'Quantity in Stock',
    margin2: 'Margin',
    stock: 'Stock',
    actions: 'Actions',
    edit: 'Edit',
    remove: 'Remove',
    editProduct: 'Edit Product',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    removeProduct: 'Remove Product',
    removeProductConfirm: 'Remove this product from inventory? This cannot be undone.',
    productAdded: 'Product added',
    productUpdated: 'Product updated',
    productRemoved: 'Product removed',
    fillAllFields: 'Please fill in all fields',
    priceError: 'Selling price should be ≥ cost',
    units: 'units',

    // Record Sale
    recordSaleTitle: 'Record Sale',
    logNewSale: 'Log a new equipment sale',
    product: 'Product',
    selectProduct: '— Select product —',
    qty: 'Quantity',
    employee: 'Employee (Sales Rep)',
    selectEmployee: '— Select employee —',
    notes: 'Notes (optional)',
    notesPlaceholder: 'e.g. Customer: ABC Construction',
    confirmSale: 'Confirm Sale',
    unitPrice: 'Unit Price',
    revenue: 'Revenue',
    cost: 'Cost',
    profit: 'Profit',
    selectProductError: 'Select a product',
    selectEmployeeError: 'Select an employee',
    qtyError: 'Quantity must be at least 1',
    stockError: 'Not enough stock',
    saleRecorded: 'Sale recorded',
    inStock: 'in stock',

    // Sales History
    salesHistoryTitle: 'Sales History',
    transactions: 'transactions',
    avgSaleValue: 'Avg Sale Value',
    avgMargin: 'Avg Margin',
    date: 'Date',
    byEmployee: 'Employee',
    noSalesHistory: 'No sales recorded yet.',
    recordFirstSale: 'Record your first sale →',

    // Employees
    employeesTitle: 'Employees',
    teamMembers: 'team members',
    addEmployee: 'Add Employee',
    role: 'Role / Title',
    phone: 'Phone (optional)',
    sales: 'Sales',
    editEmployee: 'Edit Employee',
    removeEmployee: 'Remove Employee',
    removeEmployeeConfirm: "Remove this employee? Their sales history will be kept.",
    employeeAdded: 'Employee added',
    employeeUpdated: 'Employee updated',
    employeeRemoved: 'Employee removed',
    nameRoleRequired: 'Name and role are required',

    // Settings
    settingsTitle: 'Settings',
    language: 'Language',
    english: 'English',
    amharic: 'አማርኛ (Amharic)',
    account: 'Account',
    loggedInAs: 'Logged in as',
    supabaseConfig: 'Supabase Configuration',
    supabaseUrl: 'Supabase Project URL',
    supabaseKey: 'Supabase Anon Key',
    saveConfig: 'Save & Reconnect',
    configSaved: 'Configuration saved',
    configInstructions: 'Get these values from your Supabase project → Settings → API.',

    // General
    loading: 'Loading…',
    syncing: 'Syncing…',
    syncError: 'Sync error',
    online: 'Live',
    offline: 'Offline',
    noData: 'No data yet',
  },

  am: {
    // App
    appName: 'BuildStock',
    appTagline: 'የግንባታ መሳሪያ ክምችት',

    // Auth
    signIn: 'ግባ',
    signUp: 'ምዝገባ',
    signOut: 'ውጣ',
    email: 'ኢሜይል',
    password: 'የሚስጥር ቁልፍ',
    fullName: 'ሙሉ ስም',
    noAccount: 'መለያ የለህም?',
    haveAccount: 'መለያ አለህ?',
    signingIn: 'እየገባ ነው…',
    signingUp: 'መለያ እየፈጠረ ነው…',
    authError: 'ማረጋገጫ አልተሳካም። ምስክርነቶቹን ያረጋግጡ።',
    welcomeBack: 'እንኳን ተመለሱ',
    createAccount: 'መለያ ይፍጠሩ',

    // Nav
    dashboard: 'ዳሽቦርድ',
    products: 'ምርቶች',
    recordSale: 'ሽያጭ መዝግብ',
    salesHistory: 'የሽያጭ ታሪክ',
    employees: 'ሠራተኞች',
    settings: 'ቅንብሮች',

    // Dashboard
    totalRevenue: 'ጠቅላላ ገቢ',
    totalProfit: 'ጠቅላላ ትርፍ',
    inventoryValue: 'የክምችት ዋጋ',
    lowStock: 'አነስተኛ ክምችት',
    itemsNeedReorder: 'ዕቃዎች ዳግም ማዘዝ ያስፈልጋቸዋል',
    salesTotal: 'ጠቅላላ ሽያጭ',
    margin: 'ትርፍ መጠን',
    topProducts: 'ምርጥ ምርቶች በገቢ',
    recentSales: 'የቅርብ ሽያጮች',
    viewAll: 'ሁሉንም ይመልከቱ',
    noSalesYet: 'እስካሁን ሽያጭ አልተመዘገበም።',
    lowStockAlert: 'ዕቃዎች አነስተኛ ክምችት አላቸው',

    // Products
    productsTitle: 'ምርቶች',
    itemsInInventory: 'ዕቃዎች በክምችት ውስጥ',
    addProduct: 'ምርት ጨምር',
    productName: 'የምርት ስም',
    category: 'ምድብ',
    costPrice: 'ዋጋ (ብር)',
    sellingPrice: 'የሽያጭ ዋጋ (ብር)',
    quantity: 'የክምችት መጠን',
    margin2: 'ትርፍ',
    stock: 'ክምችት',
    actions: 'ድርጊቶች',
    edit: 'አርትዕ',
    remove: 'አስወግድ',
    editProduct: 'ምርት አርትዕ',
    saveChanges: 'ለውጦችን ያስቀምጡ',
    cancel: 'ሰርዝ',
    removeProduct: 'ምርት አስወግድ',
    removeProductConfirm: 'ይህን ምርት ከክምችት ውስጥ ያስወግዱ? ይህ ሊቀለበስ አይችልም።',
    productAdded: 'ምርት ተጨምሯል',
    productUpdated: 'ምርት ተዘምኗል',
    productRemoved: 'ምርት ተወግዷል',
    fillAllFields: 'እባክዎ ሁሉንም መስኮች ይሙሉ',
    priceError: 'የሽያጭ ዋጋ ከዋጋ ≥ መሆን አለበት',
    units: 'ክፍሎች',

    // Record Sale
    recordSaleTitle: 'ሽያጭ መዝግብ',
    logNewSale: 'አዲስ የመሳሪያ ሽያጭ ይዝግቡ',
    product: 'ምርት',
    selectProduct: '— ምርት ይምረጡ —',
    qty: 'ብዛት',
    employee: 'ሠራተኛ (የሽያጭ ተወካይ)',
    selectEmployee: '— ሠራተኛ ይምረጡ —',
    notes: 'ማስታወሻ (አማራጭ)',
    notesPlaceholder: 'ለምሳሌ ደንበኛ: ABC ግንባታ',
    confirmSale: 'ሽያጩን አረጋግጥ',
    unitPrice: 'የአሀድ ዋጋ',
    revenue: 'ገቢ',
    cost: 'ዋጋ',
    profit: 'ትርፍ',
    selectProductError: 'ምርት ይምረጡ',
    selectEmployeeError: 'ሠራተኛ ይምረጡ',
    qtyError: 'ብዛት ቢያንስ 1 መሆን አለበት',
    stockError: 'በቂ ክምችት የለም',
    saleRecorded: 'ሽያጭ ተመዝግቧል',
    inStock: 'በክምችት',

    // Sales History
    salesHistoryTitle: 'የሽያጭ ታሪክ',
    transactions: 'ግብይቶች',
    avgSaleValue: 'አማካይ የሽያጭ ዋጋ',
    avgMargin: 'አማካይ ትርፍ',
    date: 'ቀን',
    byEmployee: 'ሠራተኛ',
    noSalesHistory: 'እስካሁን ሽያጭ አልተመዘገበም።',
    recordFirstSale: 'የመጀመሪያ ሽያጭ ይዝግቡ →',

    // Employees
    employeesTitle: 'ሠራተኞች',
    teamMembers: 'የቡድን አባላት',
    addEmployee: 'ሠራተኛ ጨምር',
    role: 'ሚና / ማዕረግ',
    phone: 'ስልክ (አማራጭ)',
    sales: 'ሽያጮች',
    editEmployee: 'ሠራተኛ አርትዕ',
    removeEmployee: 'ሠራተኛ አስወግድ',
    removeEmployeeConfirm: 'ይህን ሠራተኛ ያስወግዱ? የሽያጭ ታሪካቸው ይቀጥላል።',
    employeeAdded: 'ሠራተኛ ተጨምሯል',
    employeeUpdated: 'ሠራተኛ ተዘምኗል',
    employeeRemoved: 'ሠራተኛ ተወግዷል',
    nameRoleRequired: 'ስም እና ሚና ያስፈልጋሉ',

    // Settings
    settingsTitle: 'ቅንብሮች',
    language: 'ቋንቋ',
    english: 'English',
    amharic: 'አማርኛ',
    account: 'መለያ',
    loggedInAs: 'የገቡት እንደ',
    supabaseConfig: 'Supabase ውቅር',
    supabaseUrl: 'Supabase የፕሮጀክት URL',
    supabaseKey: 'Supabase Anon Key',
    saveConfig: 'ያስቀምጡ እና እንደገና ያገናኙ',
    configSaved: 'ውቅር ተቀምጧል',
    configInstructions: 'እነዚህን እሴቶች ከ Supabase ፕሮጀክት → ቅንብሮች → API ያግኙ።',

    // General
    loading: 'እየጫነ ነው…',
    syncing: 'እያመሳሰለ ነው…',
    syncError: 'የማመሳሰል ስህተት',
    online: 'ቀጥታ',
    offline: 'ከመስመር ውጭ',
    noData: 'ምንም ውሂብ የለም',
  }
};

window.currentLang = localStorage.getItem('bs_lang') || 'en';

window.t = function(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['en'][key] || key;
};

window.setLang = function(lang) {
  currentLang = lang;
  localStorage.setItem('bs_lang', lang);
  document.documentElement.setAttribute('data-lang', lang);
  // Trigger re-render
  if (window.APP && window.APP.rerender) window.APP.rerender();
};

// Apply Ethiopic font when Amharic
document.documentElement.setAttribute('data-lang', window.currentLang);
