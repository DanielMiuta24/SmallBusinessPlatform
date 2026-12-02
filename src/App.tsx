import { useMemo, useState } from 'react'

type Screen = 'dashboard' | 'sale' | 'payment' | 'confirmation' | 'products' | 'addProduct' | 'payments' | 'reports'
type PaymentMethod = 'M-PESA' | 'Cash'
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
}

const businesses: Business[] = [
  { id: 1, name: 'Amina’s Corner Shop', type: 'Retail shop · Nairobi', initials: 'AK', color: '#DDEEE4' },
  { id: 2, name: 'Amina Fresh Foods', type: 'Food stall · Nairobi', initials: 'AF', color: '#FFF0D9' },
  { id: 3, name: 'Kibera Home Supplies', type: 'Household goods · Nairobi', initials: 'KH', color: '#E8E7F8' },
]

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
    bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    cash: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M7 9H6v1M17 15h1v-1" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" /></>,
    chevronDown: <path d="m8 10 4 4 4-4" />,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function OfflineBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`offline-banner ${compact ? 'compact' : ''}`}>
      <span className="offline-icon"><Icon name="cloud" size={17} /></span>
      <div>
        <strong>You’re offline</strong>
        {!compact && <p>Changes are saved on this device and will sync when you’re back online.</p>}
      </div>
      {!compact && <span className="saved-pill">Saved locally</span>}
    </div>
  )
}

function BusinessSwitcher({ business, onSelect, compact = false }: {
  business: Business
  onSelect: (business: Business) => void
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
            <div className="business-menu-heading"><strong>Your businesses</strong><span>{businesses.length} businesses</span></div>
            {businesses.map((item) => (
              <button className={item.id === business.id ? 'active' : ''} key={item.id} onClick={() => { onSelect(item); setOpen(false) }}>
                <span className="business-option-avatar" style={{ background: item.color }}>{item.initials}</span>
                <span><strong>{item.name}</strong><small>{item.type}</small></span>
                <span className="business-check">{item.id === business.id && <Icon name="check" size={15} />}</span>
              </button>
            ))}
            <button className="new-business-button"><span><Icon name="plus" size={16} /></span> Add another business</button>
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

function Dashboard({ business, metrics, products, onSelectBusiness, onRecordSale, onNavigate }: {
  business: Business
  metrics: BusinessMetrics
  products: Product[]
  onSelectBusiness: (business: Business) => void
  onRecordSale: () => void
  onNavigate: (name: string) => void
}) {
  return (
    <main className="screen dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">SATURDAY, 14 JUNE</p>
          <h1>Good morning!</h1>
          <div className="dashboard-business-row">
            <BusinessSwitcher business={business} onSelect={onSelectBusiness} compact />
            <span className="sample-badge">Sample data</span>
          </div>
        </div>
        <button className="avatar" aria-label="Open profile">{business.initials}</button>
      </header>

      <OfflineBanner />

      <section className="sales-card" aria-label="Today's sales">
        <div className="sales-card-top">
          <div>
            <p>Today’s sales</p>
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
        <article>
          <div className="stat-icon expense"><Icon name="wallet" size={20} /></div>
          <div><p>Today’s expenses</p><strong>{money(metrics.todayExpenses)}</strong></div>
          <Icon name="arrow" size={18} />
        </article>
        <article>
          <div className="stat-icon stock"><Icon name="box" size={20} /></div>
          <div><p>Current stock</p><strong>{products.reduce((sum, product) => sum + product.stock, 0)} items</strong><span>{products.filter((product) => product.stock <= 8).length} products are low</span></div>
          <Icon name="arrow" size={18} />
        </article>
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
          <button>View all</button>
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
      <PageHeader title="Record a sale" step="Step 1 of 2" onBack={onBack} />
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
                  <button onClick={() => setQuantity(product.id, Math.max(0, quantity - 1))} disabled={quantity === 0}>−</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(product.id, Math.min(product.stock, quantity + 1))}>+</button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <footer className="checkout-footer">
        <div><p>Total · {itemCount} {itemCount === 1 ? 'item' : 'items'}</p><strong>{money(total)}</strong></div>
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
      <PageHeader title="Payment method" step="Step 2 of 2" onBack={onBack} />
      <div className="flow-content">
        <OfflineBanner compact />
        <section className="amount-due">
          <p>AMOUNT TO PAY</p>
          <h2>{money(total)}</h2>
          <span>Sale total</span>
        </section>
        <section className="method-section">
          <h3>How is the customer paying?</h3>
          <p>Select one payment method</p>
          <button className={method === 'M-PESA' ? 'method selected' : 'method'} onClick={() => setMethod('M-PESA')}>
            <span className="method-icon mpesa"><Icon name="phone" size={25} /></span>
            <span><strong>M-PESA</strong><small>Mobile money payment</small></span>
            <span className="radio">{method === 'M-PESA' && <i />}</span>
          </button>
          <button className={method === 'Cash' ? 'method selected' : 'method'} onClick={() => setMethod('Cash')}>
            <span className="method-icon cash"><Icon name="cash" size={25} /></span>
            <span><strong>Cash</strong><small>Customer pays with cash</small></span>
            <span className="radio">{method === 'Cash' && <i />}</span>
          </button>
        </section>
        <div className="prototype-note">
          <Icon name="cloud" size={19} />
          <p><strong>Visual prototype only</strong><br />No real payment will be processed. This sale will be saved locally.</p>
        </div>
      </div>
      <footer className="confirm-footer">
        <button className="primary" onClick={onConfirm}>
          Confirm payment <Icon name="check" size={19} />
        </button>
        <p>Tap once to record this sale</p>
      </footer>
    </main>
  )
}

function ConfirmationScreen({ products, total, method, quantities, onDone }: {
  products: Product[]
  total: number
  method: PaymentMethod
  quantities: Record<number, number>
  onDone: () => void
}) {
  const sold = products.filter((product) => (quantities[product.id] || 0) > 0)
  return (
    <main className="screen confirmation-screen">
      <div className="confirmation-content">
        <div className="success-mark"><Icon name="check" size={38} /></div>
        <p className="success-label">PAYMENT CONFIRMED</p>
        <h1>Sale recorded<br />successfully</h1>
        <p className="success-copy">The sale is safely saved on this device.</p>

        <section className="receipt-card">
          <div className="paid-total"><p>Total amount paid</p><h2>{money(total)}</h2></div>
          <div className="receipt-details">
            <div><span>Payment method</span><strong>{method}</strong></div>
            <div><span>Date & time</span><strong>14 Jun, 10:48 AM</strong></div>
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
          <span><Icon name="cloud" size={20} /></span>
          <div><strong>Saved locally</strong><p>We’ll synchronise this sale automatically when your internet connection returns.</p></div>
        </div>
      </div>
      <footer className="confirmation-footer">
        <button className="primary" onClick={onDone}>Back to dashboard</button>
        <button className="text-button"><Icon name="receipt" size={18} /> View receipt</button>
      </footer>
    </main>
  )
}

function ProductsScreen({ business, onSelectBusiness, products, onAdd, onNavigate }: {
  business: Business
  onSelectBusiness: (business: Business) => void
  products: Product[]
  onAdd: () => void
  onNavigate: (name: string) => void
}) {
  const lowStock = products.filter((product) => product.stock <= 8).length
  const stockValue = products.reduce((sum, product) => sum + product.price * product.stock, 0)

  return (
    <main className="screen catalogue-screen">
      <header className="catalogue-header">
        <div>
          <p className="eyebrow">INVENTORY</p>
          <h1>Products</h1>
          <BusinessSwitcher business={business} onSelect={onSelectBusiness} />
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
            <article key={product.id}>
              <span className="product-image" style={{ background: product.color }}>{product.initials}</span>
              <div>
                <strong>{product.name}</strong>
                <p>{product.category}</p>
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
            <span>Selling price</span>
            <div className="prefix-input"><b>KSh</b><input inputMode="numeric" type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0" /></div>
          </label>
          <label className="form-field">
            <span>Opening stock</span>
            <input inputMode="numeric" type="number" min="0" value={stock} onChange={(event) => setStock(event.target.value)} placeholder="0" />
          </label>
        </div>
        <div className="local-save-note"><Icon name="cloud" size={19} /><p><strong>Works while offline</strong><br />This product will be saved on this device and synchronised later.</p></div>
        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onBack}>Cancel</button>
          <button className="primary" type="submit" disabled={!valid}>Save product</button>
        </div>
      </form>
    </main>
  )
}

function PaymentsScreen({ business, metrics, onSelectBusiness, onNavigate }: {
  business: Business
  metrics: BusinessMetrics
  onSelectBusiness: (business: Business) => void
  onNavigate: (name: string) => void
}) {
  const [filter, setFilter] = useState('All')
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
        <div><p className="eyebrow">MONEY RECEIVED</p><h1>Payments</h1><BusinessSwitcher business={business} onSelect={onSelectBusiness} /></div>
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
          <button><Icon name="receipt" size={16} /> Export</button>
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
      <BottomNav active="Payments" onSelect={onNavigate} />
    </main>
  )
}

function ReportsScreen({ business, metrics, products, onSelectBusiness, onNavigate }: {
  business: Business
  metrics: BusinessMetrics
  products: Product[]
  onSelectBusiness: (business: Business) => void
  onNavigate: (name: string) => void
}) {
  const [period, setPeriod] = useState('This week')
  const chart = [38, 57, 44, 76, 64, 92, 70]
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <main className="screen reports-screen">
      <header className="reports-header">
        <div><p className="eyebrow">BUSINESS PERFORMANCE</p><h1>Reports</h1><BusinessSwitcher business={business} onSelect={onSelectBusiness} /></div>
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

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [business, setBusiness] = useState<Business>(businesses[0])
  const [productsByBusiness, setProductsByBusiness] = useState<Record<number, Product[]>>(initialProductsByBusiness)
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [method, setMethod] = useState<PaymentMethod>('M-PESA')
  const products = productsByBusiness[business.id]
  const metrics = metricsByBusiness[business.id]

  const total = useMemo(
    () => products.reduce((sum, product) => sum + product.price * (quantities[product.id] || 0), 0),
    [products, quantities],
  )

  const setQuantity = (id: number, value: number) => setQuantities((current) => ({ ...current, [id]: value }))
  const navigate = (name: string) => {
    if (name === 'Dashboard') setScreen('dashboard')
    else if (name === 'Products') setScreen('products')
    else if (name === 'Payments') setScreen('payments')
    else if (name === 'Reports') setScreen('reports')
  }
  const addProduct = (details: Omit<Product, 'id' | 'color' | 'initials'>) => {
    const initials = details.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase()
    setProductsByBusiness((current) => {
      const businessProducts = current[business.id]
      return {
        ...current,
        [business.id]: [...businessProducts, {
          ...details,
          id: Math.max(...businessProducts.map((product) => product.id), 0) + 1,
          initials,
          color: ['#E8F2FF', '#FFF3DF', '#F3EDFF', '#E7F5ED'][businessProducts.length % 4],
        }],
      }
    })
    setScreen('products')
  }
  const selectBusiness = (selectedBusiness: Business) => {
    setBusiness(selectedBusiness)
    setQuantities({})
    setMethod('M-PESA')
  }
  const reset = () => {
    setQuantities({})
    setMethod('M-PESA')
    setScreen('dashboard')
  }

  return (
    <div className="app-shell">
      {screen === 'dashboard' && <Dashboard business={business} metrics={metrics} products={products} onSelectBusiness={selectBusiness} onRecordSale={() => setScreen('sale')} onNavigate={navigate} />}
      {screen === 'sale' && <SaleScreen products={products} quantities={quantities} setQuantity={setQuantity} onBack={() => setScreen('dashboard')} onContinue={() => setScreen('payment')} />}
      {screen === 'payment' && <PaymentScreen total={total} method={method} setMethod={setMethod} onBack={() => setScreen('sale')} onConfirm={() => setScreen('confirmation')} />}
      {screen === 'confirmation' && <ConfirmationScreen products={products} total={total} method={method} quantities={quantities} onDone={reset} />}
      {screen === 'products' && <ProductsScreen business={business} onSelectBusiness={selectBusiness} products={products} onAdd={() => setScreen('addProduct')} onNavigate={navigate} />}
      {screen === 'addProduct' && <AddProductScreen onBack={() => setScreen('products')} onSave={addProduct} />}
      {screen === 'payments' && <PaymentsScreen business={business} metrics={metrics} onSelectBusiness={selectBusiness} onNavigate={navigate} />}
      {screen === 'reports' && <ReportsScreen business={business} metrics={metrics} products={products} onSelectBusiness={selectBusiness} onNavigate={navigate} />}
    </div>
  )
}
