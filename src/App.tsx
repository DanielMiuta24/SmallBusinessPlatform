import { useMemo, useState } from 'react'

type Screen = 'dashboard' | 'sale' | 'payment' | 'confirmation' | 'products' | 'addProduct' | 'payments' | 'reports' | 'offlineDemo' | 'productSaved' | 'addBusiness' | 'suppliers' | 'supplierDetail' | 'addSupplier' | 'login' | 'register' | 'account' | 'expenses' | 'transactions'
type SyncState = 'offline' | 'waiting' | 'synced'
type PaymentMethod = 'M-PESA' | 'Cash'
type User = {
  id: number
  name: string
  role: string
  email: string
  initials: string
  color: string
}
type Business = {
  id: number
  name: string
  type: string
  initials: string
  color: string
}
type BusinessMetrics = {
  todaySales: number
  todayExpenses: number
  transactionCount: number
  mpesaTotal: number
  cashTotal: number
  weeklySales: number
  monthlySales: number
  grossProfit: number
  reportExpenses: number
  trend: number
  recent: { title: string; time: string; method: string; amount: number; expense?: boolean }[]
}

type Product = {
  id: number
  name: string
  category: string
  price: number
  stock: number
  color: string
  initials: string
}

type SuppliedItem = {
  name: string
  purchasePrice: number
}

type Supplier = {
  id: number
  name: string
  contact: string
  category: string
  color: string
  initials: string
  items: SuppliedItem[]
}

const initialProducts: Product[] = [
  { id: 1, name: 'Fresh milk 500ml', category: 'Dairy', price: 65, stock: 18, color: '#E8F2FF', initials: 'FM' },
  { id: 2, name: 'White bread 400g', category: 'Bakery', price: 70, stock: 12, color: '#FFF3DF', initials: 'WB' },
  { id: 3, name: 'Maize flour 2kg', category: 'Pantry', price: 180, stock: 8, color: '#F3EDFF', initials: 'MF' },
  { id: 4, name: 'Cooking oil 1L', category: 'Pantry', price: 310, stock: 6, color: '#FFF1E9', initials: 'CO' },
]

const initialProductsByBusiness: Record<number, Product[]> = {
  1: initialProducts,
  2: [
    { id: 1, name: 'Beef samosa', category: 'Snacks', price: 80, stock: 24, color: '#FFF0E4', initials: 'BS' },
    { id: 2, name: 'Fresh fruit cup', category: 'Fresh food', price: 150, stock: 10, color: '#E8F5E8', initials: 'FC' },
    { id: 3, name: 'Pilau plate', category: 'Meals', price: 280, stock: 16, color: '#FFF3DF', initials: 'PP' },
    { id: 4, name: 'Passion juice', category: 'Drinks', price: 100, stock: 8, color: '#FFF0D9', initials: 'PJ' },
  ],
  3: [
    { id: 1, name: 'Laundry soap bar', category: 'Household', price: 120, stock: 32, color: '#E8F2FF', initials: 'LS' },
    { id: 2, name: 'Plastic basin 20L', category: 'Household', price: 450, stock: 9, color: '#F3EDFF', initials: 'PB' },
    { id: 3, name: 'LED bulb 12W', category: 'Electrical', price: 250, stock: 14, color: '#FFF3DF', initials: 'LB' },
    { id: 4, name: 'Floor broom', category: 'Cleaning', price: 180, stock: 7, color: '#E7F5ED', initials: 'FB' },
  ],
  4: [
    { id: 1, name: 'Phone charger', category: 'Accessories', price: 450, stock: 22, color: '#DDE8F5', initials: 'PC' },
    { id: 2, name: 'Earphones', category: 'Accessories', price: 650, stock: 15, color: '#E8F2FF', initials: 'EP' },
    { id: 3, name: 'USB cable 1m', category: 'Accessories', price: 250, stock: 30, color: '#F3EDFF', initials: 'UC' },
    { id: 4, name: 'Power bank 10000mAh', category: 'Power', price: 2600, stock: 5, color: '#FFF3DF', initials: 'PB' },
  ],
  5: [
    { id: 1, name: 'Cement 50kg', category: 'Building', price: 780, stock: 40, color: '#E7F5ED', initials: 'CE' },
    { id: 2, name: 'Nails 1kg', category: 'Hardware', price: 180, stock: 25, color: '#FFF3DF', initials: 'NA' },
    { id: 3, name: 'Wall paint 4L', category: 'Paint', price: 1450, stock: 8, color: '#DDE8F5', initials: 'WP' },
    { id: 4, name: 'Padlock medium', category: 'Security', price: 320, stock: 18, color: '#F3EDFF', initials: 'PL' },
  ],
  6: [
    { id: 1, name: 'Shampoo 500ml', category: 'Hair care', price: 450, stock: 16, color: '#F5E0E8', initials: 'SH' },
    { id: 2, name: 'Hair braid pack', category: 'Hair care', price: 250, stock: 24, color: '#E8E7F8', initials: 'HB' },
    { id: 3, name: 'Nail polish', category: 'Beauty', price: 180, stock: 20, color: '#FFF0D9', initials: 'NP' },
    { id: 4, name: 'Body lotion 400ml', category: 'Skin care', price: 520, stock: 6, color: '#DDF0EE', initials: 'BL' },
  ],
}

const initialSuppliersByBusiness: Record<number, Supplier[]> = {
  1: [
    { id: 1, name: 'Brookside Dairy Depot', contact: '0712 345 678', category: 'Dairy', color: '#E8F2FF', initials: 'BD', items: [
      { name: 'Fresh milk 500ml', purchasePrice: 48 },
      { name: 'Yoghurt 250ml', purchasePrice: 55 },
    ] },
    { id: 2, name: 'Kenblest Bakers', contact: '0720 118 902', category: 'Bakery', color: '#FFF3DF', initials: 'KB', items: [
      { name: 'White bread 400g', purchasePrice: 52 },
      { name: 'Brown bread 400g', purchasePrice: 58 },
    ] },
    { id: 3, name: 'Pwani Oil Distributors', contact: '0733 652 410', category: 'Pantry', color: '#FFF1E9', initials: 'PO', items: [
      { name: 'Cooking oil 1L', purchasePrice: 268 },
      { name: 'Cooking fat 500g', purchasePrice: 140 },
    ] },
    { id: 4, name: 'Mwanzo Wholesalers', contact: '0701 884 237', category: 'Pantry', color: '#F3EDFF', initials: 'MW', items: [
      { name: 'Maize flour 2kg', purchasePrice: 155 },
      { name: 'Sugar 1kg', purchasePrice: 142 },
      { name: 'Rice 2kg', purchasePrice: 240 },
    ] },
  ],
  2: [
    { id: 1, name: 'Soko Fresh Produce', contact: '0715 203 998', category: 'Fresh food', color: '#E8F5E8', initials: 'SF', items: [
      { name: 'Fresh fruit (crate)', purchasePrice: 900 },
      { name: 'Vegetables (bundle)', purchasePrice: 350 },
    ] },
    { id: 2, name: 'Nyama Choma Butchery', contact: '0722 445 019', category: 'Meat', color: '#FFF0E4', initials: 'NC', items: [
      { name: 'Beef (kg)', purchasePrice: 620 },
      { name: 'Samosa filling (kg)', purchasePrice: 540 },
    ] },
    { id: 3, name: 'Highland Juice Co.', contact: '0738 907 221', category: 'Drinks', color: '#FFF0D9', initials: 'HJ', items: [
      { name: 'Passion juice (5L)', purchasePrice: 420 },
      { name: 'Mango pulp (5L)', purchasePrice: 480 },
    ] },
  ],
  3: [
    { id: 1, name: 'Bidco Household Supplies', contact: '0719 556 330', category: 'Household', color: '#E8F2FF', initials: 'BH', items: [
      { name: 'Laundry soap bar', purchasePrice: 92 },
      { name: 'Dishwashing liquid 1L', purchasePrice: 180 },
    ] },
    { id: 2, name: 'Nairobi Plastics Ltd', contact: '0726 710 845', category: 'Household', color: '#F3EDFF', initials: 'NP', items: [
      { name: 'Plastic basin 20L', purchasePrice: 360 },
      { name: 'Bucket 10L', purchasePrice: 210 },
    ] },
    { id: 3, name: 'Power Electricals', contact: '0745 332 118', category: 'Electrical', color: '#FFF3DF', initials: 'PE', items: [
      { name: 'LED bulb 12W', purchasePrice: 190 },
      { name: 'Extension cable 3m', purchasePrice: 430 },
    ] },
  ],
  4: [
    { id: 1, name: 'Nairobi Phone Hub', contact: '0711 240 889', category: 'Electrical', color: '#DDE8F5', initials: 'NP', items: [
      { name: 'Phone charger', purchasePrice: 310 },
      { name: 'USB cable 1m', purchasePrice: 160 },
    ] },
    { id: 2, name: 'EastAfrica Power Ltd', contact: '0722 905 143', category: 'Electrical', color: '#E8F2FF', initials: 'EP', items: [
      { name: 'Power bank 10000mAh', purchasePrice: 1950 },
      { name: 'Earphones', purchasePrice: 420 },
    ] },
  ],
  5: [
    { id: 1, name: 'Bamburi Cement Depot', contact: '0733 118 276', category: 'Household', color: '#E7F5ED', initials: 'BC', items: [
      { name: 'Cement 50kg', purchasePrice: 640 },
      { name: 'Nails 1kg', purchasePrice: 120 },
    ] },
    { id: 2, name: 'Crown Paints Dealer', contact: '0700 552 914', category: 'Household', color: '#DDE8F5', initials: 'CP', items: [
      { name: 'Wall paint 4L', purchasePrice: 1100 },
    ] },
  ],
  6: [
    { id: 1, name: 'Beauty Plus Distributors', contact: '0715 663 207', category: 'Household', color: '#F5E0E8', initials: 'BP', items: [
      { name: 'Shampoo 500ml', purchasePrice: 320 },
      { name: 'Body lotion 400ml', purchasePrice: 360 },
    ] },
    { id: 2, name: 'Glamour Hair Supplies', contact: '0726 884 510', category: 'Household', color: '#E8E7F8', initials: 'GH', items: [
      { name: 'Hair braid pack', purchasePrice: 160 },
      { name: 'Nail polish', purchasePrice: 110 },
    ] },
  ],
}

const metricsByBusiness: Record<number, BusinessMetrics> = {
  1: {
    todaySales: 8450, todayExpenses: 2180, transactionCount: 14, mpesaTotal: 5750, cashTotal: 2700,
    weeklySales: 48250, monthlySales: 186400, grossProfit: 19320, reportExpenses: 7680, trend: 12.4,
    recent: [
      { title: 'Sale · 3 items', time: '10:42 AM', method: 'M-PESA', amount: 740 },
      { title: 'Shop rent', time: '9:15 AM', method: 'Expense', amount: 1500, expense: true },
      { title: 'Sale · 1 item', time: '8:56 AM', method: 'Cash', amount: 310 },
    ],
  },
  2: {
    todaySales: 5920, todayExpenses: 1460, transactionCount: 11, mpesaTotal: 3910, cashTotal: 2010,
    weeklySales: 36280, monthlySales: 142300, grossProfit: 15240, reportExpenses: 5940, trend: 8.7,
    recent: [
      { title: 'Lunch order · 4 items', time: '1:18 PM', method: 'M-PESA', amount: 1120 },
      { title: 'Fresh produce', time: '11:30 AM', method: 'Expense', amount: 860, expense: true },
      { title: 'Juice & samosa', time: '10:05 AM', method: 'Cash', amount: 180 },
    ],
  },
  3: {
    todaySales: 12780, todayExpenses: 3250, transactionCount: 18, mpesaTotal: 8980, cashTotal: 3800,
    weeklySales: 71450, monthlySales: 268900, grossProfit: 28460, reportExpenses: 11240, trend: 16.2,
    recent: [
      { title: 'Sale · 5 items', time: '11:24 AM', method: 'M-PESA', amount: 1680 },
      { title: 'Supplier delivery', time: '10:10 AM', method: 'Expense', amount: 2400, expense: true },
      { title: 'Sale · 2 items', time: '9:46 AM', method: 'Cash', amount: 700 },
    ],
  },
  4: {
    todaySales: 14300, todayExpenses: 6140, transactionCount: 9, mpesaTotal: 10800, cashTotal: 3500,
    weeklySales: 82600, monthlySales: 312400, grossProfit: 24180, reportExpenses: 18420, trend: 10.1,
    recent: [
      { title: 'Sale · phone charger', time: '11:10 AM', method: 'M-PESA', amount: 850 },
      { title: 'Sale · earphones', time: '10:05 AM', method: 'M-PESA', amount: 1200 },
      { title: 'Electricity', time: 'Yesterday', method: 'Expense', amount: 540, expense: true },
    ],
  },
  5: {
    todaySales: 9850, todayExpenses: 2780, transactionCount: 7, mpesaTotal: 6200, cashTotal: 3650,
    weeklySales: 54300, monthlySales: 205600, grossProfit: 16740, reportExpenses: 9120, trend: 6.8,
    recent: [
      { title: 'Sale · cement x4', time: '10:30 AM', method: 'Cash', amount: 3120 },
      { title: 'Sale · wall paint', time: '9:20 AM', method: 'M-PESA', amount: 1450 },
      { title: 'Supplier delivery', time: '8:00 AM', method: 'Expense', amount: 2200, expense: true },
    ],
  },
  6: {
    todaySales: 6450, todayExpenses: 3270, transactionCount: 12, mpesaTotal: 4600, cashTotal: 1850,
    weeklySales: 38900, monthlySales: 151200, grossProfit: 14820, reportExpenses: 10480, trend: 9.4,
    recent: [
      { title: 'Service · braiding', time: '12:20 PM', method: 'M-PESA', amount: 1500 },
      { title: 'Sale · shampoo', time: '10:45 AM', method: 'Cash', amount: 450 },
      { title: 'Products restock', time: '8:30 AM', method: 'Expense', amount: 1250, expense: true },
    ],
  },
}

const initialBusinessesByUser: Record<number, Business[]> = {
  1: [
    { id: 1, name: "Amina's Corner Shop", type: "Retail shop · Nairobi", initials: "AK", color: "#DDEEE4" },
    { id: 2, name: 'Amina Fresh Foods', type: 'Food stall · Nairobi', initials: 'AF', color: '#FFF0D9' },
    { id: 3, name: 'Kibera Home Supplies', type: 'Household goods · Nairobi', initials: 'KH', color: '#E8E7F8' },
  ],
  2: [
    { id: 4, name: 'Otieno Electronics', type: 'Electronics · Kisumu', initials: 'OE', color: '#DDE8F5' },
    { id: 5, name: 'Lakeside Hardware', type: 'Hardware · Kisumu', initials: 'LH', color: '#DDF0EE' },
  ],
  3: [
    { id: 6, name: 'Grace Beauty Bar', type: 'Salon · Nakuru', initials: 'GB', color: '#F5E0E8' },
  ],
}

const sampleUsers: User[] = [
  { id: 1, name: 'Amina Kone', role: 'Owner · Nairobi', email: 'amina@bizcloud.co.ke', initials: 'AK', color: '#DDEEE4' },
  { id: 2, name: 'Joseph Otieno', role: 'Owner · Kisumu', email: 'joseph@bizcloud.co.ke', initials: 'JO', color: '#DDE8F5' },
  { id: 3, name: 'Grace Wanjiru', role: 'Owner · Nakuru', email: 'grace@bizcloud.co.ke', initials: 'GW', color: '#F5E0E8' },
]

const defaultExpenses = [
  { id: 1, title: 'Shop rent (daily share)', category: 'Rent', time: '9:15 AM', amount: 1500 },
  { id: 2, title: 'Stock from supplier', category: 'Stock purchase', time: '8:40 AM', amount: 480 },
  { id: 3, title: 'M-PESA transaction fee', category: 'Fees', time: '8:12 AM', amount: 35 },
  { id: 4, title: 'Transport / delivery', category: 'Transport', time: 'Yesterday, 5:20 PM', amount: 165 },
]

const expensesByBusiness: Record<number, typeof defaultExpenses> = {
  1: defaultExpenses,
  4: [
    { id: 1, title: 'Shop rent (daily share)', category: 'Rent', time: '8:50 AM', amount: 2200 },
    { id: 2, title: 'Phone accessories stock', category: 'Stock purchase', time: '8:20 AM', amount: 3400 },
    { id: 3, title: 'Electricity', category: 'Utilities', time: 'Yesterday, 6:00 PM', amount: 540 },
  ],
  6: [
    { id: 1, title: 'Salon rent (daily share)', category: 'Rent', time: '9:05 AM', amount: 1800 },
    { id: 2, title: 'Hair products restock', category: 'Stock purchase', time: '8:30 AM', amount: 1250 },
    { id: 3, title: 'Water & cleaning', category: 'Utilities', time: '8:00 AM', amount: 220 },
  ],
}

const defaultTransactions = [
  { id: 1, title: 'Sale · 3 items', time: 'Today, 10:42 AM', method: 'M-PESA', amount: 740, expense: false },
  { id: 2, title: 'Shop rent', time: 'Today, 9:15 AM', method: 'Expense', amount: 1500, expense: true },
  { id: 3, title: 'Sale · 1 item', time: 'Today, 8:56 AM', method: 'Cash', amount: 310, expense: false },
  { id: 4, title: 'Sale · 2 items', time: 'Today, 8:21 AM', method: 'M-PESA', amount: 430, expense: false },
  { id: 5, title: 'Stock purchase', time: 'Today, 8:05 AM', method: 'Expense', amount: 480, expense: true },
  { id: 6, title: 'Sale · 4 items', time: 'Yesterday, 6:12 PM', method: 'Cash', amount: 1120, expense: false },
  { id: 7, title: 'Sale · 2 items', time: 'Yesterday, 5:34 PM', method: 'M-PESA', amount: 560, expense: false },
  { id: 8, title: 'Transport', time: 'Yesterday, 5:20 PM', method: 'Expense', amount: 165, expense: true },
]

const transactionsByBusiness: Record<number, typeof defaultTransactions> = {
  1: defaultTransactions,
  4: [
    { id: 1, title: 'Sale · phone charger', time: 'Today, 11:10 AM', method: 'M-PESA', amount: 850, expense: false },
    { id: 2, title: 'Sale · earphones', time: 'Today, 10:05 AM', method: 'M-PESA', amount: 1200, expense: false },
    { id: 3, title: 'Electricity', time: 'Yesterday, 6:00 PM', method: 'Expense', amount: 540, expense: true },
    { id: 4, title: 'Sale · power bank', time: 'Yesterday, 4:40 PM', method: 'Cash', amount: 2600, expense: false },
  ],
  6: [
    { id: 1, title: 'Service · braiding', time: 'Today, 12:20 PM', method: 'M-PESA', amount: 1500, expense: false },
    { id: 2, title: 'Sale · shampoo', time: 'Today, 10:45 AM', method: 'Cash', amount: 450, expense: false },
    { id: 3, title: 'Hair products restock', time: 'Today, 8:30 AM', method: 'Expense', amount: 1250, expense: true },
    { id: 4, title: 'Service · manicure', time: 'Yesterday, 5:10 PM', method: 'M-PESA', amount: 800, expense: false },
  ],
}

const defaultMetrics: BusinessMetrics = {
  todaySales: 0, todayExpenses: 0, transactionCount: 0, mpesaTotal: 0, cashTotal: 0,
  weeklySales: 0, monthlySales: 0, grossProfit: 0, reportExpenses: 0, trend: 0,
  recent: [],
}

const money = (amount: number) => `KSh ${amount.toLocaleString('en-KE')}`

function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5M9 21v-7h6v7" /></>,
    box: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="M4 7v10l8 4 8-4V7M12 11v10" /></>,
    wallet: <><path d="M4 6h15a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13" /><path d="M16 12h5M16 12v4h5" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    arrow: <path d="m9 18 6-6-6-6" />,
    back: <path d="m15 18-6-6 6-6" />,
    cloud: <><path d="M7 18a5 5 0 1 1 1.6-9.7A6.5 6.5 0 0 1 21 11a4 4 0 0 1-1 7H7Z" /><path d="m9 13 6 6M15 13l-6 6" /></>,
    cloudUp: <><path d="M7 18a5 5 0 1 1 1.6-9.7A6.5 6.5 0 0 1 21 11a4 4 0 0 1-1 7H7Z" /><path d="M12 13v6M9 16l3-3 3 3" /></>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    cash: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M7 9H6v1M17 15h1v-1" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" /></>,
    chevronDown: <path d="m8 10 4 4 4-4" />,
    wifi: <><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" /></>,
    truck: <><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></>,
    call: <path d="M15.5 13.5c-1 1-1 1-2 .5a12 12 0 0 1-5.5-5.5c-.5-1-.5-1 .5-2 .8-.8.8-1.3.3-2.1L7.6 2.9c-.5-.8-1.2-.9-2-.4C4 3.6 3.3 5.2 4 7.3a17 17 0 0 0 9.7 9.7c2.1.7 3.7 0 4.8-1.6.5-.8.4-1.5-.4-2l-1.5-.9c-.8-.5-1.3-.5-2.1.3Z" />,
    tag: <><path d="M3 11V4a1 1 0 0 1 1-1h7l9 9-8 8-9-9Z" /><circle cx="7.5" cy="7.5" r="1.2" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    lock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
    logout: <><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" /><path d="M10 17l5-5-5-5M15 12H3" /></>,
    download: <><path d="M12 3v12M8 11l4 4 4-4" /><path d="M4 21h16" /></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function OfflineBanner({ compact = false, syncState = 'offline' as SyncState }: { compact?: boolean; syncState?: SyncState }) {
  if (syncState === 'synced') {
    return (
      <div className={`offline-banner synced ${compact ? 'compact' : ''}`}>
        <span className="offline-icon synced-icon"><Icon name="check" size={17} /></span>
        <div>
          <strong>Successfully synced</strong>
          {!compact && <p>All your data has been saved to the server. Everything is up to date.</p>}
        </div>
        {!compact && <span className="saved-pill synced-pill">Synced ✓</span>}
      </div>
    )
  }
  if (syncState === 'waiting') {
    return (
      <div className={`offline-banner waiting ${compact ? 'compact' : ''}`}>
        <span className="offline-icon waiting-icon"><Icon name="clock" size={17} /></span>
        <div>
          <strong>Waiting for internet connection</strong>
          {!compact && <p>Your data is saved on this device and will sync automatically when you're back online.</p>}
        </div>
        {!compact && <span className="saved-pill waiting-pill">Waiting to sync</span>}
      </div>
    )
  }
  return (
    <div className={`offline-banner ${compact ? 'compact' : ''}`}>
      <span className="offline-icon"><Icon name="cloud" size={17} /></span>
      <div>
        <strong>You're offline</strong>
        {!compact && <p>Changes are saved on this device and will sync when you're back online.</p>}
      </div>
      {!compact && <span className="saved-pill">Saved locally</span>}
    </div>
  )
}

function BusinessSwitcher({ business, allBusinesses, onSelect, onAdd, compact = false }: {
  business: Business
  allBusinesses: Business[]
  onSelect: (business: Business) => void
  onAdd: () => void
  compact?: boolean
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`business-switcher ${compact ? 'compact' : ''}`}>
      <button className="business-trigger" onClick={() => setOpen((current) => !current)} aria-expanded={open}>
        {!compact && <span className="business-mini-avatar" style={{ background: business.color }}>{business.initials}</span>}
        <span className="business-trigger-copy">
          <strong>{business.name}</strong>
          {!compact && <small>Switch business</small>}
        </span>
        <Icon name="chevronDown" size={15} />
      </button>
      {open && (
        <>
          <button className="switcher-backdrop" onClick={() => setOpen(false)} aria-label="Close business switcher" />
          <div className="business-menu">
            <div className="business-menu-heading"><strong>Your businesses</strong><span>{allBusinesses.length} businesses</span></div>
            {allBusinesses.map((item) => (
              <button className={item.id === business.id ? 'active' : ''} key={item.id} onClick={() => { onSelect(item); setOpen(false) }}>
                <span className="business-option-avatar" style={{ background: item.color }}>{item.initials}</span>
                <span><strong>{item.name}</strong><small>{item.type}</small></span>
                <span className="business-check">{item.id === business.id && <Icon name="check" size={15} />}</span>
              </button>
            ))}
            <button className="new-business-button" onClick={() => { setOpen(false); onAdd() }}><span><Icon name="plus" size={16} /></span> Add another business</button>
          </div>
        </>
      )}
    </div>
  )
}

function BottomNav({ active, onSelect }: { active: string; onSelect: (name: string) => void }) {
  const items = [
    { name: 'Dashboard', icon: 'home' },
    { name: 'Products', icon: 'box' },
    { name: 'Suppliers', icon: 'truck' },
    { name: 'Payments', icon: 'wallet' },
    { name: 'Reports', icon: 'chart' },
  ]
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map((item) => (
        <button className={active === item.name ? 'active' : ''} key={item.name} onClick={() => onSelect(item.name)}>
          <Icon name={item.icon} size={21} />
          <span>{item.name}</span>
        </button>
      ))}
    </nav>
  )
}

function Dashboard({ business, allBusinesses, user, metrics, products, onSelectBusiness, onAddBusiness, onRecordSale, onNavigate, onOpenAccount, onOpenExpenses, onOpenTransactions }: {
  business: Business
  allBusinesses: Business[]
  user: User
  metrics: BusinessMetrics
  products: Product[]
  onSelectBusiness: (business: Business) => void
  onAddBusiness: () => void
  onRecordSale: () => void
  onNavigate: (name: string) => void
  onOpenAccount: () => void
  onOpenExpenses: () => void
  onOpenTransactions: () => void
}) {
  return (
    <main className="screen dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">SATURDAY, 14 JUNE</p>
          <h1>Good morning!</h1>
          <div className="dashboard-business-row">
            <BusinessSwitcher business={business} allBusinesses={allBusinesses} onSelect={onSelectBusiness} onAdd={onAddBusiness} compact />
            <span className="sample-badge">Sample data</span>
          </div>
        </div>
        <button className="avatar" aria-label="Open your account" onClick={onOpenAccount} style={{ background: user.color }}>{user.initials}</button>
      </header>

      <OfflineBanner />

      <section className="sales-card" aria-label="Today's sales">
        <div className="sales-card-top">
          <div>
            <p>Today's sales</p>
            <h2>{money(metrics.todaySales)}</h2>
          </div>
          <span className="trend">↗ {metrics.trend}%</span>
        </div>
        <div className="sales-card-bottom">
          <span>{metrics.transactionCount} transactions</span>
          <span className="dot">•</span>
          <span>Last sale 10:42 AM</span>
        </div>
      </section>

      <section className="quick-stats" aria-label="Business summary">
        <button type="button" onClick={onOpenExpenses}>
          <div className="stat-icon expense"><Icon name="wallet" size={20} /></div>
          <div><p>Today's expenses</p><strong>{money(metrics.todayExpenses)}</strong></div>
          <Icon name="arrow" size={18} />
        </button>
        <button type="button" onClick={() => onNavigate('Products')}>
          <div className="stat-icon stock"><Icon name="box" size={20} /></div>
          <div><p>Current stock</p><strong>{products.reduce((sum, product) => sum + product.stock, 0)} items</strong><span>{products.filter((product) => product.stock <= 8).length} products are low</span></div>
          <Icon name="arrow" size={18} />
        </button>
      </section>

      <button className="primary record-sale" onClick={onRecordSale}>
        <span className="button-icon"><Icon name="plus" size={22} /></span>
        Record a sale
      </button>

      <section className="transactions">
        <div className="section-heading">
          <div>
            <h3>Recent transactions</h3>
            <p>Today</p>
          </div>
          <button onClick={onOpenTransactions}>View all</button>
        </div>
        <div className="transaction-list">
          {metrics.recent.map((transaction, index) => (
            <article key={`${transaction.title}-${index}`}>
              <span className={`transaction-icon ${transaction.expense ? 'expense-bg' : ''}`}><Icon name={transaction.expense ? 'receipt' : 'bag'} size={20} /></span>
              <div><strong>{transaction.title}</strong><p>{transaction.time} · {transaction.method}</p></div>
              <span className={`amount ${transaction.expense ? 'negative' : ''}`}>{transaction.expense ? '−' : '+'} {money(transaction.amount)}</span>
            </article>
          ))}
        </div>
      </section>
      <BottomNav active="Dashboard" onSelect={onNavigate} />
    </main>
  )
}

function PageHeader({ title, step, onBack }: { title: string; step?: string; onBack: () => void }) {
  return (
    <header className="page-header">
      <button className="back-button" onClick={onBack} aria-label="Go back"><Icon name="back" /></button>
      <div><h1>{title}</h1>{step && <p>{step}</p>}</div>
      <span className="header-spacer" />
    </header>
  )
}

function SaleScreen({ products, quantities, setQuantity, onBack, onContinue }: {
  products: Product[]
  quantities: Record<number, number>
  setQuantity: (id: number, value: number) => void
  onBack: () => void
  onContinue: () => void
}) {
  const total = products.reduce((sum, product) => sum + product.price * (quantities[product.id] || 0), 0)
  const itemCount = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0)

  return (
    <main className="screen flow-screen">
      <PageHeader title="Record a sale" step="Step 1 of 2 · Select products" onBack={onBack} />
      <div className="flow-content">
        <OfflineBanner compact />
        <div className="sample-row"><span>AVAILABLE PRODUCTS</span><span>Sample inventory</span></div>
        <div className="product-list">
          {products.map((product) => {
            const quantity = quantities[product.id] || 0
            return (
              <article className={quantity > 0 ? 'product selected' : 'product'} key={product.id}>
                <span className="product-image" style={{ background: product.color }}>{product.initials}</span>
                <div className="product-info">
                  <strong>{product.name}</strong>
                  <p>{money(product.price)} <span>· {product.stock} in stock</span></p>
                </div>
                <div className="quantity" aria-label={`Quantity of ${product.name}`}>
                  <button onClick={() => setQuantity(product.id, Math.max(0, quantity - 1))} disabled={quantity === 0} aria-label="Remove one">−</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(product.id, Math.min(product.stock, quantity + 1))} aria-label="Add one">+</button>
                </div>
              </article>
            )
          })}
        </div>
        {itemCount === 0 && (
          <p className="sale-hint">Tap <strong>+</strong> next to a product to add it to this sale.</p>
        )}
      </div>
      <footer className="checkout-footer">
        <div>
          <p>Total · {itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          <strong className={total > 0 ? 'total-active' : ''}>{money(total)}</strong>
        </div>
        <button className="primary" disabled={total === 0} onClick={onContinue}>
          Continue to payment <Icon name="arrow" size={19} />
        </button>
      </footer>
    </main>
  )
}

function PaymentScreen({ total, method, setMethod, onBack, onConfirm }: {
  total: number
  method: PaymentMethod
  setMethod: (method: PaymentMethod) => void
  onBack: () => void
  onConfirm: () => void
}) {
  return (
    <main className="screen flow-screen payment-screen">
      <PageHeader title="Payment method" step="Step 2 of 2 · Choose how customer pays" onBack={onBack} />
      <div className="flow-content">
        <OfflineBanner compact />
        <section className="amount-due">
          <p>AMOUNT TO PAY</p>
          <h2>{money(total)}</h2>
          <span>Sale total</span>
        </section>
        <section className="method-section">
          <h3>How is the customer paying?</h3>
          <p>Select one payment method below</p>
          <button className={method === 'M-PESA' ? 'method selected' : 'method'} onClick={() => setMethod('M-PESA')}>
            <span className="method-icon mpesa"><Icon name="phone" size={25} /></span>
            <span>
              <strong>M-PESA</strong>
              <small>Mobile money payment</small>
            </span>
            <span className="radio">{method === 'M-PESA' && <i />}</span>
          </button>
          <button className={method === 'Cash' ? 'method selected' : 'method'} onClick={() => setMethod('Cash')}>
            <span className="method-icon cash"><Icon name="cash" size={25} /></span>
            <span>
              <strong>Cash</strong>
              <small>Customer pays with cash</small>
            </span>
            <span className="radio">{method === 'Cash' && <i />}</span>
          </button>
        </section>
        <div className="prototype-note">
          <Icon name="cloud" size={19} />
          <p><strong>Visual prototype only</strong><br />No real payment will be processed. This sale will be saved locally on this device.</p>
        </div>
      </div>
      <footer className="confirm-footer">
        <button className="primary" onClick={onConfirm}>
          Confirm sale <Icon name="check" size={19} />
        </button>
        <p>Tap once to record this sale</p>
      </footer>
    </main>
  )
}

function ConfirmationScreen({ products, total, method, quantities, onDone, onShowSyncDemo }: {
  products: Product[]
  total: number
  method: PaymentMethod
  quantities: Record<number, number>
  onDone: () => void
  onShowSyncDemo: () => void
}) {
  const sold = products.filter((product) => (quantities[product.id] || 0) > 0)
  return (
    <main className="screen confirmation-screen">
      <div className="confirmation-content">
        <div className="success-mark"><Icon name="check" size={38} /></div>
        <p className="success-label">SALE RECORDED</p>
        <h1>Sale saved<br />successfully</h1>

        <div className="offline-save-highlight">
          <span className="offline-save-icon"><Icon name="cloud" size={18} /></span>
          <div>
            <strong>Saved on this device</strong>
            <p>Sale saved successfully on this device. It will synchronise when your internet connection returns.</p>
          </div>
        </div>

        <section className="receipt-card">
          <div className="paid-total"><p>Total amount paid</p><h2>{money(total)}</h2></div>
          <div className="receipt-details">
            <div><span>Payment method</span><strong>{method}</strong></div>
            <div><span>Date &amp; time</span><strong>14 Jun, 10:48 AM</strong></div>
          </div>
          <div className="stock-update">
            <div className="stock-title"><span><Icon name="box" size={18} /></span><div><strong>Stock updated</strong><p>New quantities after this sale</p></div></div>
            {sold.map((product) => (
              <div className="stock-line" key={product.id}>
                <span>{product.name}</span>
                <strong>{product.stock - quantities[product.id]} remaining</strong>
              </div>
            ))}
          </div>
        </section>

        <div className="sync-card">
          <span><Icon name="clock" size={20} /></span>
          <div>
            <strong>Waiting for internet connection</strong>
            <p>This sale will synchronise automatically when you go back online. No action needed.</p>
          </div>
        </div>

        <button className="text-button sync-demo-link" onClick={onShowSyncDemo}>
          <Icon name="wifi" size={16} /> See how sync works
        </button>
      </div>
      <footer className="confirmation-footer">
        <button className="primary" onClick={onDone}>Back to dashboard</button>
        <button className="text-button"><Icon name="receipt" size={18} /> View receipt</button>
      </footer>
    </main>
  )
}

function ProductsScreen({ business, allBusinesses, onSelectBusiness, onAddBusiness, products, onAdd, onNavigate, justAddedProductId }: {
  business: Business
  allBusinesses: Business[]
  onSelectBusiness: (business: Business) => void
  onAddBusiness: () => void
  products: Product[]
  onAdd: () => void
  onNavigate: (name: string) => void
  justAddedProductId: number | null
}) {
  const lowStock = products.filter((product) => product.stock <= 8).length
  const stockValue = products.reduce((sum, product) => sum + product.price * product.stock, 0)

  return (
    <main className="screen catalogue-screen">
      <header className="catalogue-header">
        <div>
          <p className="eyebrow">INVENTORY</p>
          <h1>Products</h1>
          <BusinessSwitcher business={business} allBusinesses={allBusinesses} onSelect={onSelectBusiness} onAdd={onAddBusiness} />
        </div>
        <button className="add-product-button" onClick={onAdd}><Icon name="plus" size={19} /> Add product</button>
      </header>
      <div className="catalogue-content">
        <OfflineBanner compact />
        <section className="inventory-summary">
          <div><span>Items in stock</span><strong>{products.reduce((sum, product) => sum + product.stock, 0)}</strong></div>
          <div><span>Stock value</span><strong>{money(stockValue)}</strong></div>
          <div className={lowStock ? 'warning' : ''}><span>Low stock</span><strong>{lowStock}</strong></div>
        </section>
        <div className="catalogue-tools">
          <label className="search-field">
            <span className="search-symbol">⌕</span>
            <input aria-label="Search products" placeholder="Search products" />
          </label>
          <button className="filter-button">All <Icon name="chevronDown" size={16} /></button>
        </div>
        <div className="catalogue-label"><span>ALL PRODUCTS</span><span>Price / Stock</span></div>
        <section className="catalogue-list">
          {products.map((product) => (
            <article key={product.id} className={product.id === justAddedProductId ? 'just-added' : ''}>
              <span className="product-image" style={{ background: product.color }}>{product.initials}</span>
              <div>
                <strong>{product.name}</strong>
                <p>{product.category}{product.id === justAddedProductId ? <span className="new-local-badge"> · Saved locally</span> : null}</p>
              </div>
              <div className="product-metrics">
                <strong>{money(product.price)}</strong>
                <span className={product.stock <= 8 ? 'low' : ''}>{product.stock} in stock</span>
              </div>
            </article>
          ))}
        </section>
        <button className="primary catalogue-add" onClick={onAdd}><Icon name="plus" size={20} /> Add a new product</button>
      </div>
      <BottomNav active="Products" onSelect={onNavigate} />
    </main>
  )
}

function AddProductScreen({ onBack, onSave }: {
  onBack: () => void
  onSave: (product: Omit<Product, 'id' | 'color' | 'initials'>) => void
}) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Pantry')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const valid = name.trim().length > 1 && Number(price) > 0 && Number(stock) >= 0 && stock !== ''

  return (
    <main className="screen flow-screen">
      <PageHeader title="Add product" step="New inventory item" onBack={onBack} />
      <form className="add-product-form" onSubmit={(event) => {
        event.preventDefault()
        if (valid) onSave({ name: name.trim(), category, price: Number(price), stock: Number(stock) })
      }}>
        <OfflineBanner compact />
        <div className="form-intro">
          <span><Icon name="box" size={23} /></span>
          <div><h2>Product details</h2><p>Add the information you use to identify and sell this item.</p></div>
        </div>
        <label className="form-field">
          <span>Product name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Sugar 1kg" autoFocus />
        </label>
        <label className="form-field">
          <span>Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>Pantry</option>
            <option>Dairy</option>
            <option>Bakery</option>
            <option>Drinks</option>
            <option>Household</option>
            <option>Other</option>
          </select>
        </label>
        <div className="form-row">
          <label className="form-field">
            <span>Selling price (KSh)</span>
            <div className="prefix-input"><b>KSh</b><input inputMode="numeric" type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0" /></div>
          </label>
          <label className="form-field">
            <span>Opening stock</span>
            <input inputMode="numeric" type="number" min="0" value={stock} onChange={(event) => setStock(event.target.value)} placeholder="0" />
          </label>
        </div>
        <div className="local-save-note">
          <Icon name="cloud" size={19} />
          <p><strong>Works while offline</strong><br />This product will be saved on this device and synchronised when your internet connection returns.</p>
        </div>
        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onBack}>Cancel</button>
          <button className="primary" type="submit" disabled={!valid}>Save product</button>
        </div>
      </form>
    </main>
  )
}

function ProductSavedScreen({ product, onDone, onShowSyncDemo }: {
  product: Product
  onDone: () => void
  onShowSyncDemo: () => void
}) {
  return (
    <main className="screen confirmation-screen">
      <div className="confirmation-content">
        <div className="success-mark product-saved-mark"><Icon name="box" size={36} /></div>
        <p className="success-label">PRODUCT SAVED</p>
        <h1>Product added<br />successfully</h1>

        <div className="offline-save-highlight">
          <span className="offline-save-icon"><Icon name="cloud" size={18} /></span>
          <div>
            <strong>Saved on this device</strong>
            <p>This product is saved on your phone. It will synchronise when your internet connection returns.</p>
          </div>
        </div>

        <section className="receipt-card">
          <div className="product-saved-row">
            <span className="product-image product-saved-image" style={{ background: product.color }}>{product.initials}</span>
            <div className="product-saved-info">
              <strong>{product.name}</strong>
              <p>{product.category}</p>
            </div>
            <div className="product-saved-price">
              <strong>{money(product.price)}</strong>
              <span>per item</span>
            </div>
          </div>
          <div className="product-saved-stock-row">
            <span><Icon name="box" size={15} /></span>
            <span>Opening stock</span>
            <strong>{product.stock} items</strong>
          </div>
        </section>

        <div className="sync-card">
          <span><Icon name="clock" size={20} /></span>
          <div>
            <strong>Waiting for internet connection</strong>
            <p>This product will synchronise automatically when you go back online. No action needed.</p>
          </div>
        </div>

        <button className="text-button sync-demo-link" onClick={onShowSyncDemo}>
          <Icon name="wifi" size={16} /> See how sync works
        </button>
      </div>
      <footer className="confirmation-footer">
        <button className="primary" onClick={onDone}>Back to products</button>
      </footer>
    </main>
  )
}

const DEMO_STEPS = [
  {
    key: 'offline',
    stepLabel: 'Step 1 of 4',
    title: "You're offline",
    subtitle: 'No internet? No problem.',
    description: "When your internet connection drops, the app keeps working. You can still record sales and add products — everything continues as normal.",
  },
  {
    key: 'saved',
    stepLabel: 'Step 2 of 4',
    title: 'Saved on this device',
    subtitle: 'Your data is safe.',
    description: 'Every sale and product you record is saved immediately on your phone. Nothing is lost. You can see your data in the app even without internet.',
  },
  {
    key: 'waiting',
    stepLabel: 'Step 3 of 4',
    title: 'Waiting for internet connection',
    subtitle: 'The app is ready to sync.',
    description: 'Your data is queued and waiting. The moment your internet connection returns, it will sync automatically. You do not need to do anything.',
  },
  {
    key: 'synced',
    stepLabel: 'Step 4 of 4',
    title: 'Successfully synced',
    subtitle: 'Everything is up to date.',
    description: 'All your sales and products are now saved on the server. Your data is backed up and secure. This happens automatically in the background.',
  },
]

function OfflineDemoScreen({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [step, setStep] = useState(0)
  const current = DEMO_STEPS[step]
  const isLast = step === DEMO_STEPS.length - 1

  return (
    <main className="screen flow-screen offline-demo-screen">
      <PageHeader title="How sync works" onBack={onBack} />
      <div className="flow-content demo-flow-content">

        <div className="demo-dots" role="tablist" aria-label="Demo progress">
          {DEMO_STEPS.map((s, i) => (
            <span key={s.key} className={i <= step ? 'demo-dot active' : 'demo-dot'} />
          ))}
        </div>

        <div className="demo-visual-card">
          {current.key === 'offline' && (
            <div className="demo-status-preview offline-preview">
              <div className="demo-preview-banner offline-preview-banner">
                <span className="demo-preview-icon"><Icon name="cloud" size={19} /></span>
                <div>
                  <strong>You're offline</strong>
                  <p>Changes are saved on this device</p>
                </div>
                <span className="demo-preview-pill">Saved locally</span>
              </div>
              <div className="demo-preview-action">
                <span><Icon name="bag" size={16} /></span>
                <span>Recording sales offline…</span>
              </div>
            </div>
          )}
          {current.key === 'saved' && (
            <div className="demo-status-preview saved-preview">
              <div className="demo-preview-check"><Icon name="check" size={28} /></div>
              <strong>Saved on this device</strong>
              <p>Sale · KSh 135 · M-PESA</p>
              <div className="demo-preview-banner saved-preview-banner">
                <span className="demo-preview-icon"><Icon name="cloud" size={19} /></span>
                <div>
                  <strong>Saved locally</strong>
                  <p>Will sync when back online</p>
                </div>
              </div>
            </div>
          )}
          {current.key === 'waiting' && (
            <div className="demo-status-preview waiting-preview">
              <div className="demo-preview-banner waiting-preview-banner">
                <span className="demo-preview-icon pulse-icon"><Icon name="clock" size={19} /></span>
                <div>
                  <strong>Waiting for internet connection</strong>
                  <p>Your data will sync automatically</p>
                </div>
                <span className="demo-preview-pill waiting-pill-sm">Waiting to sync</span>
              </div>
              <div className="demo-preview-action waiting-action">
                <span className="pulse-dot" /><span className="pulse-dot" /><span className="pulse-dot" />
                <span>Watching for connection…</span>
              </div>
            </div>
          )}
          {current.key === 'synced' && (
            <div className="demo-status-preview synced-preview">
              <div className="demo-preview-banner synced-preview-banner">
                <span className="demo-preview-icon synced-icon-sm"><Icon name="check" size={19} /></span>
                <div>
                  <strong>Successfully synced</strong>
                  <p>All data saved to server</p>
                </div>
                <span className="demo-preview-pill synced-pill-sm">Synced ✓</span>
              </div>
              <div className="demo-preview-action synced-action">
                <span><Icon name="wifi" size={16} /></span>
                <span>Back online · Everything up to date</span>
              </div>
            </div>
          )}
        </div>

        <div className="demo-step-info">
          <span className="demo-step-label">{current.stepLabel}</span>
          <h2>{current.title}</h2>
          <p className="demo-subtitle">{current.subtitle}</p>
          <p className="demo-description">{current.description}</p>
        </div>

        <div className="demo-nav-row">
          {step > 0 && (
            <button className="demo-prev-button" onClick={() => setStep(step - 1)}>
              <Icon name="back" size={16} /> Previous
            </button>
          )}
        </div>
      </div>

      <footer className="confirmation-footer">
        <button className="primary" onClick={isLast ? onDone : () => setStep(step + 1)}>
          {isLast ? 'Back to dashboard' : `Next: ${DEMO_STEPS[step + 1].title.split(' ').slice(0, 3).join(' ')} →`}
        </button>
        {!isLast && (
          <button className="text-button" onClick={onDone}>Skip to dashboard</button>
        )}
      </footer>
    </main>
  )
}

function PaymentsScreen({ business, allBusinesses, metrics, onSelectBusiness, onAddBusiness, onNavigate }: {
  business: Business
  allBusinesses: Business[]
  metrics: BusinessMetrics
  onSelectBusiness: (business: Business) => void
  onAddBusiness: () => void
  onNavigate: (name: string) => void
}) {
  const [filter, setFilter] = useState('All')
  const [exported, setExported] = useState(false)
  const paymentRows = [
    { id: `B${business.id}-1048`, time: '10:42 AM', method: 'M-PESA', detail: '3 items', amount: Math.round(metrics.mpesaTotal * .27), status: 'Saved locally' },
    { id: `B${business.id}-1047`, time: '9:58 AM', method: 'M-PESA', detail: '2 items', amount: Math.round(metrics.mpesaTotal * .18), status: 'Synced' },
    { id: `B${business.id}-1046`, time: '8:56 AM', method: 'Cash', detail: '1 item', amount: Math.round(metrics.cashTotal * .22), status: 'Synced' },
    { id: `B${business.id}-1045`, time: '8:21 AM', method: 'Cash', detail: '4 items', amount: Math.round(metrics.cashTotal * .36), status: 'Synced' },
    { id: `B${business.id}-1044`, time: 'Yesterday, 5:34 PM', method: 'M-PESA', detail: '2 items', amount: Math.round(metrics.mpesaTotal * .14), status: 'Synced' },
  ]
  const visiblePayments = filter === 'All' ? paymentRows : paymentRows.filter((payment) => payment.method === filter)

  return (
    <main className="screen payments-list-screen">
      <header className="reports-header">
        <div><p className="eyebrow">MONEY RECEIVED</p><h1>Payments</h1><BusinessSwitcher business={business} allBusinesses={allBusinesses} onSelect={onSelectBusiness} onAdd={onAddBusiness} /></div>
        <span>Sample data</span>
      </header>
      <div className="payments-content">
        <OfflineBanner compact />
        <section className="payments-total">
          <div><p>Received today</p><h2>{money(metrics.todaySales)}</h2><span>From {metrics.transactionCount} completed sales</span></div>
          <span className="payments-total-icon"><Icon name="wallet" size={25} /></span>
        </section>
        <section className="payment-method-totals">
          <article>
            <span className="method-icon mpesa"><Icon name="phone" size={20} /></span>
            <div><p>M-PESA</p><strong>{money(metrics.mpesaTotal)}</strong><small>{Math.round(metrics.transactionCount * .65)} payments</small></div>
          </article>
          <article>
            <span className="method-icon cash"><Icon name="cash" size={20} /></span>
            <div><p>Cash</p><strong>{money(metrics.cashTotal)}</strong><small>{metrics.transactionCount - Math.round(metrics.transactionCount * .65)} payments</small></div>
          </article>
        </section>
        <div className="payment-list-heading">
          <div><h3>Payment history</h3><p>Most recent first</p></div>
          <button onClick={() => setExported(true)}><Icon name="receipt" size={16} /> Export</button>
        </div>
        <div className="payment-filters" role="group" aria-label="Filter payments">
          {['All', 'M-PESA', 'Cash'].map((item) => (
            <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <section className="payments-list">
          {visiblePayments.map((payment) => (
            <button className="payment-row" key={payment.id}>
              <span className={`payment-row-icon ${payment.method === 'M-PESA' ? 'mpesa' : 'cash'}`}>
                <Icon name={payment.method === 'M-PESA' ? 'phone' : 'cash'} size={19} />
              </span>
              <span className="payment-row-info">
                <strong>{payment.method} payment</strong>
                <small>{payment.time} · {payment.detail}</small>
                <i>{payment.id}</i>
              </span>
              <span className="payment-row-value">
                <strong>+ {money(payment.amount)}</strong>
                <small className={payment.status === 'Saved locally' ? 'local' : ''}>
                  {payment.status === 'Synced' && <Icon name="check" size={11} />}{payment.status}
                </small>
              </span>
              <Icon name="arrow" size={15} />
            </button>
          ))}
        </section>
        <p className="payment-footnote"><Icon name="cloud" size={15} /> Offline payments remain visible here and will sync automatically later.</p>
      </div>
      {exported && (
        <div className="export-overlay" role="dialog" aria-modal="true" aria-label="Export complete">
          <button className="export-backdrop" onClick={() => setExported(false)} aria-label="Close" />
          <div className="export-sheet">
            <span className="export-sheet-icon"><Icon name="download" size={30} /></span>
            <h3>Report saved to this device</h3>
            <p>Your payment history has been saved as a report on this phone. It will be ready to share or send when your internet connection returns.</p>
            <div className="export-sheet-note"><Icon name="cloud" size={15} /> Visual prototype — no real file is created yet.</div>
            <button className="primary" onClick={() => setExported(false)}>Done</button>
          </div>
        </div>
      )}
      <BottomNav active="Payments" onSelect={onNavigate} />
    </main>
  )
}

function ReportsScreen({ business, allBusinesses, metrics, products, onSelectBusiness, onAddBusiness, onNavigate }: {
  business: Business
  allBusinesses: Business[]
  metrics: BusinessMetrics
  products: Product[]
  onSelectBusiness: (business: Business) => void
  onAddBusiness: () => void
  onNavigate: (name: string) => void
}) {
  const [period, setPeriod] = useState('This week')
  const chart = [38, 57, 44, 76, 64, 92, 70]
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <main className="screen reports-screen">
      <header className="reports-header">
        <div><p className="eyebrow">BUSINESS PERFORMANCE</p><h1>Reports</h1><BusinessSwitcher business={business} allBusinesses={allBusinesses} onSelect={onSelectBusiness} onAdd={onAddBusiness} /></div>
        <span>Sample data</span>
      </header>
      <div className="reports-content">
        <OfflineBanner compact />
        <div className="period-tabs">
          {['Today', 'This week', 'This month'].map((item) => (
            <button className={period === item ? 'active' : ''} key={item} onClick={() => setPeriod(item)}>{item}</button>
          ))}
        </div>
        <section className="report-hero">
          <div className="report-heading"><div><p>Total sales</p><h2>{money(period === 'Today' ? metrics.todaySales : period === 'This month' ? metrics.monthlySales : metrics.weeklySales)}</h2></div><span>↗ {metrics.trend}%</span></div>
          <div className="bar-chart" aria-label="Sales chart for selected period">
            {chart.map((height, index) => <div className="bar-column" key={days[index]}><i style={{ height: `${height}%` }} /><span>{days[index]}</span></div>)}
          </div>
        </section>
        <section className="report-metrics">
          <article><span className="metric-icon sales"><Icon name="wallet" size={20} /></span><p>Gross profit</p><strong>{money(metrics.grossProfit)}</strong><small>After cost of stock</small></article>
          <article><span className="metric-icon costs"><Icon name="receipt" size={20} /></span><p>Expenses</p><strong>{money(metrics.reportExpenses)}</strong><small>8 recorded expenses</small></article>
        </section>
        <section className="payment-breakdown">
          <div className="report-section-title"><div><h3>Payments received</h3><p>By payment method</p></div><strong>{money(metrics.weeklySales)}</strong></div>
          <div className="payment-bar"><i /><b /></div>
          <div className="payment-legend">
            <div><span className="legend-dot mpesa-dot" /><p>M-PESA<small>68% of sales</small></p><strong>{money(Math.round(metrics.weeklySales * .68))}</strong></div>
            <div><span className="legend-dot cash-dot" /><p>Cash<small>32% of sales</small></p><strong>{money(Math.round(metrics.weeklySales * .32))}</strong></div>
          </div>
        </section>
        <section className="top-products">
          <div className="report-section-title"><div><h3>Top-selling products</h3><p>By revenue this week</p></div><button>View all</button></div>
          {products.slice(0, 3).map((product, index) => (
            <div className="ranked-product" key={product.id}><span>{index + 1}</span><div><strong>{product.name}</strong><p>{[18, 14, 9][index]} units sold</p></div><strong>{money(product.price * [18, 14, 9][index])}</strong></div>
          ))}
        </section>
      </div>
      <BottomNav active="Reports" onSelect={onNavigate} />
    </main>
  )
}

const COLOR_OPTIONS = [
  { value: '#DDEEE4', label: 'Green' },
  { value: '#FFF0D9', label: 'Amber' },
  { value: '#E8E7F8', label: 'Purple' },
  { value: '#DDE8F5', label: 'Blue' },
  { value: '#F5E0E8', label: 'Pink' },
  { value: '#DDF0EE', label: 'Teal' },
]

const BUSINESS_TYPES = ['Retail shop', 'Food stall', 'Salon', 'Hardware', 'Pharmacy', 'Restaurant', 'Wholesale', 'Other']

function AddBusinessScreen({ onBack, onSave }: {
  onBack: () => void
  onSave: (business: Omit<Business, 'id'>) => void
}) {
  const [name, setName] = useState('')
  const [businessType, setBusinessType] = useState('Retail shop')
  const [city, setCity] = useState('')
  const [color, setColor] = useState('#DDEEE4')

  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? '').join('').toUpperCase()
  const valid = name.trim().length > 1

  return (
    <main className="screen flow-screen">
      <PageHeader title="Add business" step="New business profile" onBack={onBack} />
      <form className="add-product-form" onSubmit={(event) => {
        event.preventDefault()
        if (valid) onSave({
          name: name.trim(),
          type: `${businessType} · ${city.trim() || 'Kenya'}`,
          initials: initials || name.trim()[0].toUpperCase(),
          color,
        })
      }}>
        <OfflineBanner compact />

        <div className="business-preview-card">
          <span className="business-preview-avatar" style={{ background: color }}>
            {initials || '?'}
          </span>
          <div>
            <strong>{name.trim() || 'Your business name'}</strong>
            <small>{businessType}{city.trim() ? ` · ${city.trim()}` : ''}</small>
          </div>
        </div>

        <label className="form-field">
          <span>Business name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Mama Fatuma's Shop" autoFocus />
        </label>

        <label className="form-field">
          <span>Business type</span>
          <select value={businessType} onChange={(event) => setBusinessType(event.target.value)}>
            {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>

        <label className="form-field">
          <span>City or town</span>
          <input value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g. Nairobi" />
        </label>

        <div className="color-picker-field">
          <span>Profile colour</span>
          <div className="color-swatches">
            {COLOR_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`color-swatch ${color === option.value ? 'selected' : ''}`}
                style={{ background: option.value }}
                onClick={() => setColor(option.value)}
                aria-label={option.label}
              >
                {color === option.value && <Icon name="check" size={14} />}
              </button>
            ))}
          </div>
        </div>

        <div className="local-save-note">
          <Icon name="cloud" size={19} />
          <p><strong>Works while offline</strong><br />This business will be saved on this device and synchronised when your internet connection returns.</p>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onBack}>Cancel</button>
          <button className="primary" type="submit" disabled={!valid}>Add business</button>
        </div>
      </form>
    </main>
  )
}

function SuppliersScreen({ business, allBusinesses, suppliers, onSelectBusiness, onAddBusiness, onOpenSupplier, onAdd, onNavigate }: {
  business: Business
  allBusinesses: Business[]
  suppliers: Supplier[]
  onSelectBusiness: (business: Business) => void
  onAddBusiness: () => void
  onOpenSupplier: (supplier: Supplier) => void
  onAdd: () => void
  onNavigate: (name: string) => void
}) {
  const itemCount = suppliers.reduce((sum, supplier) => sum + supplier.items.length, 0)

  return (
    <main className="screen catalogue-screen">
      <header className="catalogue-header">
        <div>
          <p className="eyebrow">WHO YOU BUY FROM</p>
          <h1>Suppliers</h1>
          <BusinessSwitcher business={business} allBusinesses={allBusinesses} onSelect={onSelectBusiness} onAdd={onAddBusiness} />
        </div>
        <button className="add-product-button" onClick={onAdd}><Icon name="plus" size={19} /> Add supplier</button>
      </header>
      <div className="catalogue-content">
        <OfflineBanner compact />
        <section className="inventory-summary">
          <div><span>Suppliers</span><strong>{suppliers.length}</strong></div>
          <div><span>Products supplied</span><strong>{itemCount}</strong></div>
        </section>
        <div className="catalogue-label"><span>ALL SUPPLIERS</span><span>Tap to view</span></div>
        <section className="catalogue-list supplier-list">
          {suppliers.length === 0 && (
            <p className="sale-hint">No suppliers yet. Tap <strong>Add supplier</strong> to record who you buy stock from.</p>
          )}
          {suppliers.map((supplier) => (
            <button className="supplier-row" key={supplier.id} onClick={() => onOpenSupplier(supplier)}>
              <span className="product-image" style={{ background: supplier.color }}>{supplier.initials}</span>
              <div className="supplier-row-info">
                <strong>{supplier.name}</strong>
                <p><Icon name="call" size={13} /> {supplier.contact}</p>
                <span className="supplier-item-count">{supplier.items.length} {supplier.items.length === 1 ? 'product' : 'products'} supplied</span>
              </div>
              <Icon name="arrow" size={16} />
            </button>
          ))}
        </section>
        <button className="primary catalogue-add" onClick={onAdd}><Icon name="plus" size={20} /> Add a new supplier</button>
      </div>
      <BottomNav active="Suppliers" onSelect={onNavigate} />
    </main>
  )
}

function SupplierDetailScreen({ supplier, onBack, onNavigate }: {
  supplier: Supplier
  onBack: () => void
  onNavigate: (name: string) => void
}) {
  const total = supplier.items.reduce((sum, item) => sum + item.purchasePrice, 0)

  return (
    <main className="screen catalogue-screen supplier-detail-screen">
      <PageHeader title="Supplier" step="Supplier details" onBack={onBack} />
      <div className="catalogue-content">
        <OfflineBanner compact />
        <section className="supplier-profile-card">
          <span className="supplier-profile-avatar" style={{ background: supplier.color }}>{supplier.initials}</span>
          <div>
            <strong>{supplier.name}</strong>
            <p>{supplier.category} supplier</p>
          </div>
        </section>
        <a className="supplier-contact-row" href={`tel:${supplier.contact.replace(/\s/g, '')}`}>
          <span className="supplier-contact-icon"><Icon name="call" size={20} /></span>
          <div>
            <small>Contact number</small>
            <strong>{supplier.contact}</strong>
          </div>
          <span className="supplier-call-pill">Call</span>
        </a>
        <div className="catalogue-label"><span>PRODUCTS SUPPLIED</span><span>Purchase price</span></div>
        <section className="catalogue-list supplier-items-list">
          {supplier.items.map((item) => (
            <article key={item.name}>
              <span className="supplier-item-icon"><Icon name="tag" size={18} /></span>
              <div>
                <strong>{item.name}</strong>
                <p>Buying price from this supplier</p>
              </div>
              <div className="product-metrics">
                <strong>{money(item.purchasePrice)}</strong>
                <span>per item</span>
              </div>
            </article>
          ))}
        </section>
        <section className="supplier-total-card">
          <div><p>Total if you buy one of each</p><strong>{money(total)}</strong></div>
          <span className="supplier-total-icon"><Icon name="truck" size={24} /></span>
        </section>
        <p className="payment-footnote"><Icon name="cloud" size={15} /> Supplier details are saved on this device and will sync when your internet connection returns.</p>
      </div>
      <BottomNav active="Suppliers" onSelect={onNavigate} />
    </main>
  )
}

const SUPPLIER_CATEGORIES = ['Dairy', 'Bakery', 'Pantry', 'Fresh food', 'Meat', 'Drinks', 'Household', 'Electrical', 'Other']

function AddSupplierScreen({ products, onBack, onSave }: {
  products: Product[]
  onBack: () => void
  onSave: (supplier: Omit<Supplier, 'id' | 'color' | 'initials'>) => void
}) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [category, setCategory] = useState('Pantry')
  const [rows, setRows] = useState<{ name: string; purchasePrice: string }[]>([{ name: '', purchasePrice: '' }])

  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? '').join('').toUpperCase()
  const validItems = rows.filter((row) => row.name.trim().length > 0 && Number(row.purchasePrice) > 0)
  const valid = name.trim().length > 1 && contact.trim().length > 3 && validItems.length > 0

  const updateRow = (index: number, field: 'name' | 'purchasePrice', value: string) => {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, [field]: value } : row)))
  }
  const addRow = () => setRows((current) => [...current, { name: '', purchasePrice: '' }])
  const removeRow = (index: number) => setRows((current) => current.filter((_, i) => i !== index))

  return (
    <main className="screen flow-screen">
      <PageHeader title="Add supplier" step="New supplier profile" onBack={onBack} />
      <form className="add-product-form" onSubmit={(event) => {
        event.preventDefault()
        if (valid) onSave({
          name: name.trim(),
          contact: contact.trim(),
          category,
          items: validItems.map((row) => ({ name: row.name.trim(), purchasePrice: Number(row.purchasePrice) })),
        })
      }}>
        <OfflineBanner compact />

        <div className="business-preview-card">
          <span className="business-preview-avatar" style={{ background: '#DDEEE4' }}>
            {initials || '?'}
          </span>
          <div>
            <strong>{name.trim() || 'Supplier name'}</strong>
            <small>{category}{contact.trim() ? ` · ${contact.trim()}` : ''}</small>
          </div>
        </div>

        <label className="form-field">
          <span>Supplier name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Brookside Dairy Depot" autoFocus />
        </label>

        <label className="form-field">
          <span>Contact number</span>
          <input inputMode="tel" value={contact} onChange={(event) => setContact(event.target.value)} placeholder="e.g. 0712 345 678" />
        </label>

        <label className="form-field">
          <span>What they supply</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {SUPPLIER_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>

        <div className="supplier-items-field">
          <div className="supplier-items-label"><span>Products &amp; purchase prices</span><small>What you pay this supplier</small></div>
          {products.length === 0 && (
            <p className="sale-hint">No products in your inventory yet. Add products first, then link them to this supplier.</p>
          )}
          {products.length > 0 && rows.map((row, index) => (
            <div className="supplier-item-row" key={index}>
              <select
                className="supplier-item-name"
                value={row.name}
                onChange={(event) => updateRow(index, 'name', event.target.value)}
                aria-label={`Product ${index + 1}`}
              >
                <option value="">Select a product</option>
                {products.map((product) => (
                  <option key={product.id} value={product.name}>{product.name}</option>
                ))}
              </select>
              <div className="prefix-input supplier-item-price">
                <b>KSh</b>
                <input
                  inputMode="numeric"
                  type="number"
                  min="1"
                  value={row.purchasePrice}
                  onChange={(event) => updateRow(index, 'purchasePrice', event.target.value)}
                  placeholder="0"
                  aria-label={`Product ${index + 1} purchase price`}
                />
              </div>
              {rows.length > 1 && (
                <button type="button" className="supplier-item-remove" onClick={() => removeRow(index)} aria-label={`Remove product ${index + 1}`}>−</button>
              )}
            </div>
          ))}
          {products.length > 0 && (
            <button type="button" className="supplier-add-item" onClick={addRow}><Icon name="plus" size={16} /> Add another product</button>
          )}
        </div>

        <div className="local-save-note">
          <Icon name="cloud" size={19} />
          <p><strong>Works while offline</strong><br />This supplier will be saved on this device and synchronised when your internet connection returns.</p>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onBack}>Cancel</button>
          <button className="primary" type="submit" disabled={!valid}>Save supplier</button>
        </div>
      </form>
    </main>
  )
}

function ExpensesScreen({ metrics, expenses, onBack }: { metrics: BusinessMetrics; expenses: typeof defaultExpenses; onBack: () => void }) {
  return (
    <main className="screen catalogue-screen">
      <PageHeader title="Today's expenses" step="Money going out" onBack={onBack} />
      <div className="catalogue-content">
        <OfflineBanner compact />
        <section className="supplier-total-card expenses-total-card">
          <div><p>Total spent today</p><strong>{money(metrics.todayExpenses)}</strong></div>
          <span className="supplier-total-icon"><Icon name="wallet" size={24} /></span>
        </section>
        <div className="catalogue-label"><span>EXPENSE ITEMS</span><span>Sample data</span></div>
        <section className="catalogue-list">
          {expenses.map((expense) => (
            <article key={expense.id}>
              <span className="supplier-item-icon expense-item-icon"><Icon name="receipt" size={18} /></span>
              <div>
                <strong>{expense.title}</strong>
                <p>{expense.category} · {expense.time}</p>
              </div>
              <div className="product-metrics">
                <strong className="expense-amount">− {money(expense.amount)}</strong>
              </div>
            </article>
          ))}
        </section>
        <p className="payment-footnote"><Icon name="cloud" size={15} /> Expenses are saved on this device and will sync when your internet connection returns.</p>
      </div>
    </main>
  )
}

function TransactionsScreen({ transactions, onBack }: { transactions: typeof defaultTransactions; onBack: () => void }) {
  const salesCount = transactions.filter((t) => !t.expense).length
  const expenseCount = transactions.filter((t) => t.expense).length

  return (
    <main className="screen catalogue-screen">
      <PageHeader title="All transactions" step="Sales and expenses" onBack={onBack} />
      <div className="catalogue-content">
        <OfflineBanner compact />
        <section className="inventory-summary">
          <div><span>Transactions</span><strong>{transactions.length}</strong></div>
          <div><span>Sales</span><strong>{salesCount}</strong></div>
          <div><span>Expenses</span><strong>{expenseCount}</strong></div>
        </section>
        <div className="catalogue-label"><span>HISTORY</span><span>Most recent first</span></div>
        <section className="catalogue-list">
          {transactions.map((transaction) => (
            <article key={transaction.id}>
              <span className={`transaction-icon ${transaction.expense ? 'expense-bg' : ''}`}><Icon name={transaction.expense ? 'receipt' : 'bag'} size={19} /></span>
              <div>
                <strong>{transaction.title}</strong>
                <p>{transaction.time} · {transaction.method}</p>
              </div>
              <div className="product-metrics">
                <strong className={transaction.expense ? 'expense-amount' : 'sale-amount'}>{transaction.expense ? '−' : '+'} {money(transaction.amount)}</strong>
              </div>
            </article>
          ))}
        </section>
        <p className="payment-footnote"><Icon name="cloud" size={15} /> All transactions are saved on this device and sync automatically when back online.</p>
      </div>
    </main>
  )
}

function AccountScreen({ user, users, onSwitch, onLogin, onLogout, onBack }: {
  user: User
  users: User[]
  onSwitch: (user: User) => void
  onLogin: () => void
  onLogout: () => void
  onBack: () => void
}) {
  return (
    <main className="screen catalogue-screen">
      <PageHeader title="Your account" step="Profile & sign in" onBack={onBack} />
      <div className="catalogue-content">
        <OfflineBanner compact />
        <section className="account-current-card">
          <span className="account-avatar" style={{ background: user.color }}>{user.initials}</span>
          <div>
            <strong>{user.name}</strong>
            <p>{user.role}</p>
            <small>{user.email}</small>
          </div>
        </section>

        <div className="catalogue-label"><span>SWITCH ACCOUNT</span><span>Signed in on this device</span></div>
        <section className="catalogue-list">
          {users.map((item) => (
            <button className="supplier-row" key={item.id} onClick={() => onSwitch(item)}>
              <span className="product-image" style={{ background: item.color }}>{item.initials}</span>
              <div className="supplier-row-info">
                <strong>{item.name}</strong>
                <p>{item.role}</p>
              </div>
              {item.id === user.id ? <span className="account-active-check"><Icon name="check" size={16} /></span> : <Icon name="arrow" size={16} />}
            </button>
          ))}
        </section>

        <div className="account-actions">
          <button className="account-action" onClick={onLogin}>
            <span className="account-action-icon"><Icon name="user" size={19} /></span>
            <div><strong>Log in to another account</strong><p>Use an existing email or phone number</p></div>
            <Icon name="arrow" size={16} />
          </button>
        </div>

        <button className="account-logout" onClick={onLogout}><Icon name="logout" size={18} /> Log out</button>
      </div>
    </main>
  )
}

function LoginScreen({ onLogin, onGoRegister, onBack }: {
  onLogin: () => void
  onGoRegister: () => void
  onBack: () => void
}) {
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [password, setPassword] = useState('')
  const valid = emailOrPhone.trim().length > 3 && password.length >= 4

  return (
    <main className="screen flow-screen auth-screen">
      <PageHeader title="Log in" step="Welcome back" onBack={onBack} />
      <form className="add-product-form" onSubmit={(event) => { event.preventDefault(); if (valid) onLogin() }}>
        <div className="auth-intro">
          <span className="auth-logo"><Icon name="wallet" size={26} /></span>
          <div><h2>Sign in to your business</h2><p>Enter your details to continue. This is a visual prototype — no real account is checked.</p></div>
        </div>
        <label className="form-field">
          <span>Email or phone number</span>
          <div className="prefix-input"><Icon name="mail" size={16} /><input value={emailOrPhone} onChange={(event) => setEmailOrPhone(event.target.value)} placeholder="amina@bizcloud.co.ke" autoFocus /></div>
        </label>
        <label className="form-field">
          <span>Password</span>
          <div className="prefix-input"><Icon name="lock" size={16} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" /></div>
        </label>
        <button className="primary auth-submit" type="submit" disabled={!valid}>Log in</button>
        <p className="auth-switch">New here? <button type="button" onClick={onGoRegister}>Create an account</button></p>
      </form>
    </main>
  )
}

function RegisterScreen({ onRegister, onGoLogin, onBack }: {
  onRegister: (details: { name: string; email: string }) => void
  onGoLogin: () => void
  onBack: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const valid = name.trim().length > 1 && email.trim().length > 3 && password.length >= 4 && password === confirm

  return (
    <main className="screen flow-screen auth-screen">
      <PageHeader title="Create account" step="Join in a minute" onBack={onBack} />
      <form className="add-product-form" onSubmit={(event) => { event.preventDefault(); if (valid) onRegister({ name: name.trim(), email: email.trim() }) }}>
        <div className="auth-intro">
          <span className="auth-logo"><Icon name="user" size={26} /></span>
          <div><h2>Create your account</h2><p>Set up a new profile. This is a visual prototype — nothing is sent to a server.</p></div>
        </div>
        <label className="form-field">
          <span>Full name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Amina Kone" autoFocus />
        </label>
        <label className="form-field">
          <span>Email or phone number</span>
          <div className="prefix-input"><Icon name="mail" size={16} /><input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="amina@bizcloud.co.ke" /></div>
        </label>
        <label className="form-field">
          <span>Password</span>
          <div className="prefix-input"><Icon name="lock" size={16} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 4 characters" /></div>
        </label>
        <label className="form-field">
          <span>Confirm password</span>
          <div className="prefix-input"><Icon name="lock" size={16} /><input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} placeholder="Repeat your password" /></div>
        </label>
        {confirm.length > 0 && password !== confirm && <p className="auth-error">Passwords do not match.</p>}
        <button className="primary auth-submit" type="submit" disabled={!valid}>Create account</button>
        <p className="auth-switch">Already have an account? <button type="button" onClick={onGoLogin}>Log in</button></p>
      </form>
    </main>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [users, setUsers] = useState<User[]>(sampleUsers)
  const [currentUser, setCurrentUser] = useState<User>(sampleUsers[0])
  const [businessesByUser, setBusinessesByUser] = useState<Record<number, Business[]>>(initialBusinessesByUser)
  const [business, setBusiness] = useState<Business>(initialBusinessesByUser[1][0])
  const [productsByBusiness, setProductsByBusiness] = useState<Record<number, Product[]>>(initialProductsByBusiness)
  const [suppliersByBusiness, setSuppliersByBusiness] = useState<Record<number, Supplier[]>>(initialSuppliersByBusiness)
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null)
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [method, setMethod] = useState<PaymentMethod>('M-PESA')
  const [savedProduct, setSavedProduct] = useState<Product | null>(null)
  const [justAddedProductId, setJustAddedProductId] = useState<number | null>(null)
  const [prevScreen, setPrevScreen] = useState<Screen>('dashboard')

  const allBusinesses = businessesByUser[currentUser.id] ?? []
  const products = productsByBusiness[business.id] ?? []
  const suppliers = suppliersByBusiness[business.id] ?? []
  const metrics = metricsByBusiness[business.id] ?? defaultMetrics
  const expenses = expensesByBusiness[business.id] ?? defaultExpenses
  const transactions = transactionsByBusiness[business.id] ?? defaultTransactions

  const total = useMemo(
    () => products.reduce((sum, product) => sum + product.price * (quantities[product.id] || 0), 0),
    [products, quantities],
  )

  const setQuantity = (id: number, value: number) => setQuantities((current) => ({ ...current, [id]: value }))
  const navigate = (name: string) => {
    if (name === 'Dashboard') setScreen('dashboard')
    else if (name === 'Products') setScreen('products')
    else if (name === 'Suppliers') setScreen('suppliers')
    else if (name === 'Payments') setScreen('payments')
    else if (name === 'Reports') setScreen('reports')
  }
  const addProduct = (details: Omit<Product, 'id' | 'color' | 'initials'>) => {
    const initials = details.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase()
    const businessProducts = productsByBusiness[business.id]
    const newProduct: Product = {
      ...details,
      id: Math.max(...businessProducts.map((p) => p.id), 0) + 1,
      initials,
      color: ['#E8F2FF', '#FFF3DF', '#F3EDFF', '#E7F5ED'][businessProducts.length % 4],
    }
    setProductsByBusiness((current) => ({
      ...current,
      [business.id]: [...current[business.id], newProduct],
    }))
    setSavedProduct(newProduct)
    setJustAddedProductId(newProduct.id)
    setScreen('productSaved')
  }
  const openSupplier = (supplier: Supplier) => {
    setSelectedSupplier(supplier)
    setScreen('supplierDetail')
  }
  const addSupplier = (details: Omit<Supplier, 'id' | 'color' | 'initials'>) => {
    const initials = details.name.split(/\s+/).slice(0, 2).map((word) => word[0] ?? '').join('').toUpperCase()
    const businessSuppliers = suppliersByBusiness[business.id] ?? []
    const newSupplier: Supplier = {
      ...details,
      id: Math.max(...businessSuppliers.map((s) => s.id), 0) + 1,
      initials: initials || details.name[0].toUpperCase(),
      color: ['#E8F2FF', '#FFF3DF', '#F3EDFF', '#E7F5ED'][businessSuppliers.length % 4],
    }
    setSuppliersByBusiness((current) => ({
      ...current,
      [business.id]: [...(current[business.id] ?? []), newSupplier],
    }))
    setSelectedSupplier(newSupplier)
    setScreen('supplierDetail')
  }
  const selectBusiness = (selectedBusiness: Business) => {
    setBusiness(selectedBusiness)
    setQuantities({})
    setMethod('M-PESA')
    setJustAddedProductId(null)
  }
  const addBusiness = (details: Omit<Business, 'id'>) => {
    const allIds = Object.values(businessesByUser).flat().map((b) => b.id)
    const newBusiness: Business = {
      ...details,
      id: Math.max(...allIds, 0) + 1,
    }
    setBusinessesByUser((current) => ({ ...current, [currentUser.id]: [...(current[currentUser.id] ?? []), newBusiness] }))
    setProductsByBusiness((current) => ({ ...current, [newBusiness.id]: [] }))
    setSuppliersByBusiness((current) => ({ ...current, [newBusiness.id]: [] }))
    selectBusiness(newBusiness)
    setScreen('dashboard')
  }
  const reset = () => {
    setQuantities({})
    setMethod('M-PESA')
    setScreen('dashboard')
  }
  const switchUser = (user: User) => {
    setCurrentUser(user)
    const first = (businessesByUser[user.id] ?? [])[0]
    if (first) selectBusiness(first)
    setScreen('dashboard')
  }
  const registerUser = (details: { name: string; email: string }) => {
    const initials = details.name.split(/\s+/).slice(0, 2).map((word) => word[0] ?? '').join('').toUpperCase()
    const newUser: User = {
      id: Math.max(...users.map((u) => u.id), 0) + 1,
      name: details.name,
      role: 'Owner',
      email: details.email,
      initials: initials || details.name[0].toUpperCase(),
      color: ['#DDEEE4', '#DDE8F5', '#FFF0D9', '#E8E7F8'][users.length % 4],
    }
    const allIds = Object.values(businessesByUser).flat().map((b) => b.id)
    const starterId = Math.max(...allIds, 0) + 1
    const starterBusiness: Business = {
      id: starterId,
      name: `${details.name.split(/\s+/)[0]}'s Business`,
      type: 'New business · Kenya',
      initials: newUser.initials,
      color: newUser.color,
    }
    setBusinessesByUser((current) => ({ ...current, [newUser.id]: [starterBusiness] }))
    setProductsByBusiness((current) => ({ ...current, [starterId]: [] }))
    setSuppliersByBusiness((current) => ({ ...current, [starterId]: [] }))
    setUsers((current) => [...current, newUser])
    setCurrentUser(newUser)
    setBusiness(starterBusiness)
    setQuantities({})
    setMethod('M-PESA')
    setJustAddedProductId(null)
    setScreen('dashboard')
  }
  const showSyncDemo = (from: Screen) => {
    setPrevScreen(from)
    setScreen('offlineDemo')
  }

  return (
    <div className="app-shell">
      {screen === 'dashboard' && <Dashboard business={business} allBusinesses={allBusinesses} user={currentUser} metrics={metrics} products={products} onSelectBusiness={selectBusiness} onAddBusiness={() => setScreen('addBusiness')} onRecordSale={() => setScreen('sale')} onNavigate={navigate} onOpenAccount={() => setScreen('account')} onOpenExpenses={() => setScreen('expenses')} onOpenTransactions={() => setScreen('transactions')} />}
      {screen === 'sale' && <SaleScreen products={products} quantities={quantities} setQuantity={setQuantity} onBack={() => setScreen('dashboard')} onContinue={() => setScreen('payment')} />}
      {screen === 'payment' && <PaymentScreen total={total} method={method} setMethod={setMethod} onBack={() => setScreen('sale')} onConfirm={() => setScreen('confirmation')} />}
      {screen === 'confirmation' && <ConfirmationScreen products={products} total={total} method={method} quantities={quantities} onDone={reset} onShowSyncDemo={() => showSyncDemo('confirmation')} />}
      {screen === 'products' && <ProductsScreen business={business} allBusinesses={allBusinesses} onSelectBusiness={selectBusiness} onAddBusiness={() => setScreen('addBusiness')} products={products} onAdd={() => setScreen('addProduct')} onNavigate={navigate} justAddedProductId={justAddedProductId} />}
      {screen === 'addProduct' && <AddProductScreen onBack={() => setScreen('products')} onSave={addProduct} />}
      {screen === 'productSaved' && savedProduct && <ProductSavedScreen product={savedProduct} onDone={() => setScreen('products')} onShowSyncDemo={() => showSyncDemo('productSaved')} />}
      {screen === 'offlineDemo' && <OfflineDemoScreen onBack={() => setScreen(prevScreen)} onDone={() => setScreen('dashboard')} />}
      {screen === 'addBusiness' && <AddBusinessScreen onBack={() => setScreen('dashboard')} onSave={addBusiness} />}
      {screen === 'payments' && <PaymentsScreen business={business} allBusinesses={allBusinesses} metrics={metrics} onSelectBusiness={selectBusiness} onAddBusiness={() => setScreen('addBusiness')} onNavigate={navigate} />}
      {screen === 'reports' && <ReportsScreen business={business} allBusinesses={allBusinesses} metrics={metrics} products={products} onSelectBusiness={selectBusiness} onAddBusiness={() => setScreen('addBusiness')} onNavigate={navigate} />}
      {screen === 'suppliers' && <SuppliersScreen business={business} allBusinesses={allBusinesses} suppliers={suppliers} onSelectBusiness={selectBusiness} onAddBusiness={() => setScreen('addBusiness')} onOpenSupplier={openSupplier} onAdd={() => setScreen('addSupplier')} onNavigate={navigate} />}
      {screen === 'supplierDetail' && selectedSupplier && <SupplierDetailScreen supplier={selectedSupplier} onBack={() => setScreen('suppliers')} onNavigate={navigate} />}
      {screen === 'addSupplier' && <AddSupplierScreen products={products} onBack={() => setScreen('suppliers')} onSave={addSupplier} />}
      {screen === 'expenses' && <ExpensesScreen metrics={metrics} expenses={expenses} onBack={() => setScreen('dashboard')} />}
      {screen === 'transactions' && <TransactionsScreen transactions={transactions} onBack={() => setScreen('dashboard')} />}
      {screen === 'account' && <AccountScreen user={currentUser} users={users} onSwitch={switchUser} onLogin={() => setScreen('login')} onLogout={() => setScreen('login')} onBack={() => setScreen('dashboard')} />}
      {screen === 'login' && <LoginScreen onLogin={() => setScreen('dashboard')} onGoRegister={() => setScreen('register')} onBack={() => setScreen('account')} />}
      {screen === 'register' && <RegisterScreen onRegister={registerUser} onGoLogin={() => setScreen('login')} onBack={() => setScreen('account')} />}
    </div>
  )
}
