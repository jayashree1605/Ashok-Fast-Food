import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import {
  ArrowRight, Bell, ChevronRight, Clock3, HeartHandshake,
  LayoutDashboard, MapPin, Menu as MenuIcon, Minus, PackageCheck,
  Phone, Plus, Search, ShoppingBag, ShoppingCart, Store, Trash2, Truck,
  UtensilsCrossed, X
} from 'lucide-react'
import './App.css'

const IMG = {
  hero: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85',
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85',
  vegBurger: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=700&q=85',
  shawarma: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=85',
  rice: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85',
  noodles: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=85',
  parotta: 'https://images.unsplash.com/photo-1630409346696-3f45f94e9b6c?auto=format&fit=crop&w=700&q=85',
  dosa: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=85',
  chicken65: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=700&q=85',
  fries: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85',
  lime: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=700&q=85',
  coffee: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85',
  restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
}

const defaultItems = [
  { id: 1, name: 'Chicken Burger', category: 'Burgers & Sandwiches', price: 120, image: IMG.burger, description: 'Crispy chicken patty, fresh vegetables and house sauce.' },
  { id: 2, name: 'Veg Burger', category: 'Burgers & Sandwiches', price: 80, image: IMG.vegBurger, description: 'A crunchy vegetable patty with creamy burger dressing.' },
  { id: 3, name: 'Chicken Shawarma', category: 'Shawarma & Rolls', price: 120, image: IMG.shawarma, description: 'Spiced chicken roll packed with salad and garlic sauce.' },
  { id: 4, name: 'Egg Fried Rice', category: 'Fried Rice', price: 100, image: IMG.rice, description: 'Wok-tossed rice with eggs, vegetables and aromatic spices.' },
  { id: 5, name: 'Chicken Fried Rice', category: 'Fried Rice', price: 140, image: IMG.rice, description: 'Fluffy rice with tender chicken and fresh vegetables.' },
  { id: 6, name: 'Schezwan Fried Rice', category: 'Fried Rice', price: 130, image: IMG.rice, description: 'Fiery Schezwan sauce, vegetables and wok-fried rice.' },
  { id: 7, name: 'Chicken Noodles', category: 'Noodles', price: 130, image: IMG.noodles, description: 'Soft noodles tossed with chicken and crunchy vegetables.' },
  { id: 8, name: 'Egg Noodles', category: 'Noodles', price: 100, image: IMG.noodles, description: 'Classic noodles tossed with egg and savoury seasonings.' },
  { id: 9, name: 'Kothu Parotta', category: 'Parotta & Kothu Parotta', price: 100, image: IMG.parotta, description: 'Shredded parotta stir-fried with vegetables and masala.' },
  { id: 10, name: 'Chicken Kothu Parotta', category: 'Parotta & Kothu Parotta', price: 150, image: IMG.parotta, description: 'Chopped parotta tossed with chicken and signature spices.' },
  { id: 11, name: 'Masala Dosa', category: 'Dosa Varieties', price: 80, image: IMG.dosa, description: 'Golden dosa filled with spiced potato masala.' },
  { id: 12, name: 'Chicken 65', category: 'Chicken Starters', price: 150, image: IMG.chicken65, description: 'Crispy, spicy and intensely flavoured chicken bites.' },
  { id: 13, name: 'French Fries', category: 'French Fries & Snacks', price: 80, image: IMG.fries, description: 'Golden salted fries, crisp outside and fluffy inside.' },
  { id: 14, name: 'Fresh Lime Juice', category: 'Juices & Beverages', price: 50, image: IMG.lime, description: 'Freshly squeezed lime with a cool sweet-salt balance.' },
  { id: 15, name: 'Cold Coffee', category: 'Juices & Beverages', price: 80, image: IMG.coffee, description: 'Creamy chilled coffee blended to smooth perfection.' },
]

const defaultCategories = ['Burgers & Sandwiches', 'Shawarma & Rolls', 'Fried Rice', 'Noodles', 'Parotta & Kothu Parotta', 'Dosa Varieties', 'Chicken Starters', 'French Fries & Snacks', 'Juices & Beverages']
const categories = defaultCategories

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

function Header({ cartCount }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container nav">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark"><UtensilsCrossed size={20} /></span>
          <span>ASHOK <b>FAST FOOD</b></span>
        </Link>
        <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <MenuIcon />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/menu" onClick={() => setOpen(false)}>Menu</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About Us</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
          <NavLink to="/orders" onClick={() => setOpen(false)}>My Orders</NavLink>
        </nav>
        <div className="nav-actions">
          <Link className="cart-link" to="/cart" aria-label="Cart">
            <ShoppingBag size={21} /><span>{cartCount}</span>
          </Link>
          <Link className="button primary nav-order" to="/menu">Order Now</Link>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-mark"><UtensilsCrossed size={20} /></span><span>ASHOK <b>FAST FOOD</b></span></div>
          <p>Freshly prepared fast food for every craving.</p>
        </div>
        <div><h4>Quick links</h4><Link to="/menu">Explore menu</Link><Link to="/about">About us</Link><Link to="/orders">My orders</Link></div>
        <div><h4>Contact</h4><p>Phone: +91 (Demo)</p><p>Address: To be added</p></div>
        <div><h4>Opening hours</h4><p>Hours: To be added</p><span className="demo-tag">Demo website</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Ashok Fast Food</span><span>Demo prices and orders</span><Link className="admin-footer-link" to="/admin/login">Admin Login</Link></div>
    </footer>
  )
}

function FoodCard({ item, onAdd }) {
  return (
    <article className="food-card">
      <div className="food-image"><img src={item.image} alt={item.name} /><span>{item.category}</span></div>
      <div className="food-card-body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="food-card-footer"><strong>₹{item.price}</strong><button className="add-button" onClick={() => onAdd(item)}><Plus size={16} /> Add</button></div>
      </div>
    </article>
  )
}

function HomePage({ menu, onAdd, categories }) {
  const popular = menu.slice(0, 4)
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Fresh • Delicious • Fast</span>
            <h1>Good Food.<br/><em>Great Taste.</em></h1>
            <p>Enjoy delicious, freshly prepared fast food made to satisfy every craving.</p>
            <div className="hero-buttons"><Link className="button primary" to="/menu">Explore Menu <ArrowRight size={17}/></Link><Link className="button secondary" to="/menu">Order Now</Link></div>
          </div>
          <div className="hero-visual"><img src={IMG.hero} alt="Indian fast food"/><div className="hero-badge"><strong>Freshly</strong><span>Prepared</span></div></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Customer favourites</span><h2>Popular Dishes</h2></div><Link to="/menu" className="text-link">View full menu <ArrowRight size={16}/></Link></div>
          <div className="food-grid">{popular.map(item => <FoodCard key={item.id} item={item} onAdd={onAdd}/>)}</div>
        </div>
      </section>
      <section className="offer-section">
        <div className="container offer-content">
          <div><span>House special</span><h2>Fresh flavours, made for every craving.</h2></div>
          <Link className="offer-button" to="/menu">Explore the Menu <ArrowRight size={17}/></Link>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">Taste every mood</span><h2>Our Food Categories</h2></div>
          <div className="category-grid">
            {categories.slice(0, 6).map((cat, i) => (
              <Link className={`category-card ${i % 2 === 0 ? 'selected-category' : ''}`} to={`/menu?category=${encodeURIComponent(cat)}`} key={cat}>
                <img src={[IMG.burger, IMG.shawarma, IMG.rice, IMG.noodles, IMG.parotta, IMG.dosa][i]} alt={cat}/>
                <span>{cat}</span><ChevronRight size={18}/>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">The Ashok promise</span><h2>Why Choose Us?</h2></div>
          <div className="feature-grid">
            <div className="feature"><HeartHandshake/><h3>Made with care</h3><p>Fresh ingredients and thoughtful preparation in every dish.</p></div>
            <div className="feature"><UtensilsCrossed/><h3>Authentic flavours</h3><p>Comforting roadside favourites with a premium touch.</p></div>
            <div className="feature"><Clock3/><h3>Quick service</h3><p>Easy ordering and a smooth, timely dining experience.</p></div>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">Simple & convenient</span><h2>How to Order</h2></div>
          <div className="steps"><div><b>01</b><h3>Choose your dishes</h3><p>Browse our menu and add favourites.</p></div><div><b>02</b><h3>Select service</h3><p>Dine-in, takeaway or home delivery.</p></div><div><b>03</b><h3>Place your order</h3><p>Confirm details and enjoy.</p></div></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">Loved by our guests</span><h2>Customer Reviews</h2></div>
          <div className="review-grid">
            {[
              ['Fresh flavours and great portions. The chicken fried rice is a must-try!', 'A. Kumar'],
              ['Simple ordering and delicious food. A great place for a quick meal.', 'Priya S.'],
              ['Loved the masala dosa and the warm service. Excellent experience.', 'Rahul M.'],
            ].map(([text, name]) => <article className="review" key={name}><div className="stars">★★★★★</div><p>“{text}”</p><strong>{name}</strong></article>)}
          </div>
        </div>
      </section>
    </>
  )
}

function MenuPage({ menu, onAdd, categories }) {
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')
  const filtered = menu.filter(item => (active === 'All' || item.category === active) && item.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <main>
      <section className="page-banner"><div className="container"><span className="eyebrow">Freshly prepared</span><h1>Our Menu</h1><p>Choose your favourites. Prices shown are demo values.</p></div></section>
      <section className="section menu-section">
        <div className="container">
          <div className="service-options">
            <Link to="/checkout?type=Dine-in" className="service-card"><div className="service-icon"><Store/></div><div><h3>Dine-in</h3><p>Enter table number and order.</p></div><ChevronRight/></Link>
            <Link to="/checkout?type=Takeaway" className="service-card"><div className="service-icon"><ShoppingBag/></div><div><h3>Takeaway</h3><p>Choose a convenient pickup time.</p></div><ChevronRight/></Link>
            <Link to="/checkout?type=Home Delivery" className="service-card"><div className="service-icon"><Truck/></div><div><h3>Home Delivery</h3><p>Share your address and receive at home.</p></div><ChevronRight/></Link>
          </div>
          <div className="menu-toolbar"><div className="category-tabs">{['All', ...categories].map(cat => <button className={active === cat ? 'active' : ''} onClick={() => setActive(cat)} key={cat}>{cat}</button>)}</div><label className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes"/></label></div>
          <div className="food-grid">{filtered.map(item => <FoodCard key={item.id} item={item} onAdd={onAdd}/>)}</div>
        </div>
      </section>
    </main>
  )
}

function CartPage({ cart, setCart }) {
  const navigate = useNavigate()
  const changeQty = (id, delta) => setCart(items => items.map(item => item.id === id ? {...item, quantity: Math.max(1, item.quantity + delta)} : item))
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return (
    <main><section className="page-banner compact"><div className="container"><span className="eyebrow">Your selection</span><h1>Shopping Cart</h1></div></section>
      <section className="section"><div className="container cart-layout">
        <div className="cart-items">{cart.length === 0 ? <div className="empty-state"><ShoppingCart/><h2>Your cart is empty</h2><p>Add some delicious dishes to get started.</p><Link className="button primary" to="/menu">Explore Menu</Link></div> : cart.map(item => (
          <article className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><h3>{item.name}</h3><p>₹{item.price} each</p></div><div className="qty"><button onClick={() => changeQty(item.id, -1)}><Minus size={15}/></button><span>{item.quantity}</span><button onClick={() => changeQty(item.id, 1)}><Plus size={15}/></button></div><strong>₹{item.price * item.quantity}</strong><button className="remove" onClick={() => setCart(items => items.filter(i => i.id !== item.id))} aria-label="Remove"><Trash2 size={18}/></button></article>
        ))}</div>
        <aside className="order-summary"><h2>Order Summary</h2><div className="summary-row"><span>Subtotal</span><strong>₹{subtotal}</strong></div><div className="summary-row"><span>Demo delivery charge</span><span>At checkout</span></div><div className="summary-total"><span>Total</span><strong>₹{subtotal}</strong></div><button className="button primary full" disabled={!cart.length} onClick={() => navigate('/checkout')}>Proceed to Checkout</button><Link className="continue" to="/menu">Continue shopping</Link></aside>
      </div></section>
    </main>
  )
}

function CheckoutPage({ cart, setCart, setOrders }) {
  const navigate = useNavigate()
  const params = new URLSearchParams(window.location.search)
  const [type, setType] = useState(params.get('type') || 'Dine-in')
  const [form, setForm] = useState({ name: '', phone: '', table: '', pickup: '', address: '', area: '', pincode: '' })
  const deliveryCharge = type === 'Home Delivery' ? 40 : 0
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal + deliveryCharge
  const update = e => setForm({...form, [e.target.name]: e.target.value})
  const placeOrder = e => {
    e.preventDefault()
    if (!cart.length) return
    const order = { id: `AFF-${Date.now().toString().slice(-6)}`, items: cart, customer: form.name, phone: form.phone, type, table: form.table, pickup: form.pickup, address: form.address, area: form.area, pincode: form.pincode, subtotal, deliveryCharge, total, status: 'Order Received', date: new Date().toISOString() }
    setOrders(previous => [order, ...previous])
    setCart([])
    navigate(`/confirmation/${order.id}`)
  }
  return (
    <main><section className="page-banner compact"><div className="container"><span className="eyebrow">Secure checkout</span><h1>Complete Your Order</h1></div></section>
      <section className="section"><form className="container checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-form">
          <h2>Contact details</h2>
          <div className="form-grid"><label>Customer name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name"/></label><label>Mobile number<input required name="phone" value={form.phone} onChange={update} placeholder="10-digit mobile number"/></label></div>
          <h2>Ordering type</h2>
          <div className="checkout-types">{[['Dine-in', Store], ['Takeaway', ShoppingBag], ['Home Delivery', Truck]].map(([label, Icon]) => <button type="button" className={type === label ? 'active' : ''} onClick={() => setType(label)} key={label}><Icon size={20}/>{label}</button>)}</div>
          {type === 'Dine-in' && <label>Table number<input required name="table" value={form.table} onChange={update} placeholder="e.g. 12"/></label>}
          {type === 'Takeaway' && <label>Preferred pickup time<input required type="time" name="pickup" value={form.pickup} onChange={update}/></label>}
          {type === 'Home Delivery' && <div className="form-grid"><label>Complete address<input required name="address" value={form.address} onChange={update} placeholder="House / street / landmark"/></label><label>Area<input required name="area" value={form.area} onChange={update} placeholder="Area"/></label><label>Pincode<input required name="pincode" value={form.pincode} onChange={update} placeholder="Pincode"/></label></div>}
        </div>
        <aside className="order-summary checkout-summary"><h2>Your Order</h2>{cart.map(item => <div className="checkout-item" key={item.id}><span>{item.quantity} × {item.name}</span><strong>₹{item.price * item.quantity}</strong></div>)}<div className="summary-row"><span>Subtotal</span><strong>₹{subtotal}</strong></div>{type === 'Home Delivery' && <div className="summary-row"><span>Delivery charge</span><strong>₹{deliveryCharge}</strong></div>}<div className="summary-total"><span>Grand total</span><strong>₹{total}</strong></div><button className="button primary full" disabled={!cart.length}>Place Order</button></aside>
      </form></section>
    </main>
  )
}

function ConfirmationPage({ orders }) {
  const id = window.location.pathname.split('/').pop()
  const order = orders.find(o => o.id === id)
  if (!order) return <Navigate to="/orders"/>
  const statuses = ['Order Received', 'Preparing', 'Ready', 'Completed']
  const current = statuses.indexOf(order.status)
  return <main><section className="section confirmation"><div className="container"><div className="confirmation-icon"><PackageCheck/></div><span className="eyebrow">Demo order confirmed</span><h1>Thank you, {order.customer}!</h1><p>Your order has been received successfully.</p><div className="confirmation-card"><div className="confirmation-head"><div><span>Order ID</span><strong>{order.id}</strong></div><div><span>Order type</span><strong>{order.type}</strong></div><div><span>Total bill</span><strong>₹{order.total}</strong></div></div><div className="status-timeline">{statuses.map((status, i) => <div className={i <= current ? 'done' : ''} key={status}><span>{i + 1}</span><p>{status}</p></div>)}</div><div className="confirmed-items">{order.items.map(item => <div key={item.id}><span>{item.quantity} × {item.name}</span><strong>₹{item.price * item.quantity}</strong></div>)}</div></div><Link className="button primary" to="/orders">View My Orders</Link></div></section></main>
}

function OrdersPage({ orders }) {
  return <main><section className="page-banner compact"><div className="container"><span className="eyebrow">Order history</span><h1>My Orders</h1></div></section><section className="section"><div className="container">{orders.length ? orders.map(order => <article className="order-history" key={order.id}><div><span>Order ID</span><strong>{order.id}</strong></div><div><span>Type</span><strong>{order.type}</strong></div><div><span>Items</span><strong>{order.items.reduce((n,i)=>n+i.quantity,0)}</strong></div><div><span>Total</span><strong>₹{order.total}</strong></div><div><span>Status</span><strong className="status-pill">{order.status}</strong></div></article>) : <div className="empty-state"><ShoppingBag/><h2>No demo orders yet</h2><Link className="button primary" to="/menu">Place an order</Link></div>}</div></section></main>
}

function AboutPage() {
  return <main><section className="page-banner about-banner"><div className="container"><span className="eyebrow">About Ashok Fast Food</span><h1>Serving Happiness,<br/>One Plate at a Time.</h1></div></section><section className="section"><div className="container about-grid"><div><img src={IMG.restaurant} alt="Restaurant dining area"/></div><div className="about-copy"><span className="eyebrow">Fresh food, warm moments</span><h2>Made for every craving</h2><p>At Ashok Fast Food, every plate begins with fresh preparation and a passion for delicious fast food.</p><p>We bring familiar roadside favourites to a clean, welcoming experience—serving flavourful dishes that are made to brighten everyday moments and keep customers satisfied.</p><Link className="button primary" to="/menu">Explore Our Menu</Link></div></div></section></main>
}

function ContactPage() {
  const [sent, setSent] = useState(false)
  return <main><section className="page-banner compact"><div className="container"><span className="eyebrow">Get in touch</span><h1>Contact Us</h1></div></section><section className="section"><div className="container contact-grid"><div className="contact-details"><h2>Visit Ashok Fast Food</h2><div className="contact-row"><MapPin/><div><span>Address</span><p>Address placeholder</p></div></div><div className="contact-row"><Phone/><div><span>Phone</span><p>Phone number placeholder</p></div></div><div className="contact-row"><Clock3/><div><span>Business hours</span><p>Business hours placeholder</p></div></div><div className="map-placeholder"><MapPin/><p>Google Maps location placeholder</p></div></div><form className="contact-form" onSubmit={e => {e.preventDefault(); setSent(true)}}><h2>Send a message</h2>{sent && <div className="success-message">Thank you! This is a demo form.</div>}<label>Name<input required placeholder="Your name"/></label><label>Phone number<input required placeholder="Mobile number"/></label><label>Message<textarea required rows="5" placeholder="How can we help?"/></label><button className="button primary">Send Message</button></form></div></section></main>
}

function AdminPage({ menu, setMenu, orders, setOrders }) {
  const [loggedIn, setLoggedIn] = useState(false)
  const [active, setActive] = useState('Dashboard')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', category: categories[0], price: '', description: '', image: IMG.burger })
  const stats = useMemo(() => ({ total: orders.length, sales: orders.reduce((sum,o)=>sum+o.total,0), pending: orders.filter(o=>o.status !== 'Completed').length, completed: orders.filter(o=>o.status === 'Completed').length }), [orders])
  const saveItem = e => { e.preventDefault(); if (editing) setMenu(items => items.map(item => item.id === editing ? {...item, ...form, price: Number(form.price)} : item)); else setMenu(items => [...items, {...form, id: Date.now(), price: Number(form.price)}]); setEditing(null); setForm({ name: '', category: categories[0], price: '', description: '', image: IMG.burger }) }
  if (!loggedIn) return <main className="admin-login"><form onSubmit={e => {e.preventDefault(); setLoggedIn(true)}}><div className="brand"><span className="brand-mark"><UtensilsCrossed/></span><span>ASHOK <b>FAST FOOD</b></span></div><h1>Admin Login</h1><p>Demo access</p><label>Email or username<input required defaultValue="admin@demo.com"/></label><label>Password<input required type="password" defaultValue="demo123"/></label><button className="button primary full">Sign in</button></form></main>
  return <main className="admin"><aside className="admin-sidebar"><div className="brand"><span className="brand-mark"><UtensilsCrossed/></span><span>ASHOK <b>FAST FOOD</b></span></div><nav>{[['Dashboard', LayoutDashboard], ['Orders', ShoppingBag], ['Menu Items', UtensilsCrossed], ['Categories', PackageCheck]].map(([label, Icon]) => <button className={active === label ? 'active' : ''} onClick={() => setActive(label)} key={label}><Icon/> {label}</button>)}</nav><Link to="/" className="admin-back"><ArrowRight/> View website</Link></aside><section className="admin-main"><header><div><span>Admin demo</span><h1>{active}</h1></div><Bell/></header>
    {active === 'Dashboard' && <><div className="stat-grid"><div><span>Total orders</span><strong>{stats.total}</strong></div><div><span>Total sales</span><strong>₹{stats.sales}</strong></div><div><span>Pending orders</span><strong>{stats.pending}</strong></div><div><span>Completed orders</span><strong>{stats.completed}</strong></div></div><h2>Recent orders</h2><div className="admin-table">{orders.slice(0,5).map(order => <div key={order.id}><strong>{order.id}</strong><span>{order.customer}</span><span>{order.type}</span><strong>₹{order.total}</strong><span className="status-pill">{order.status}</span></div>)}</div></>}
    {active === 'Orders' && <div className="admin-table wide">{orders.length ? orders.map(order => <div key={order.id}><strong>{order.id}</strong><span>{order.customer}</span><span>{order.type}</span><strong>₹{order.total}</strong><select value={order.status} onChange={e => setOrders(list => list.map(o => o.id === order.id ? {...o,status:e.target.value}:o))}><option>Order Received</option><option>Preparing</option><option>Ready</option><option>Completed</option></select></div>) : <p>No orders yet.</p>}</div>}
    {active === 'Menu Items' && <><form className="admin-item-form" onSubmit={saveItem}><h2>{editing ? 'Edit food item' : 'Add food item'}</h2><div><input required placeholder="Food name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select><input required type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/><input placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/><button className="button primary">{editing ? 'Save Changes' : 'Add Item'}</button></div></form><div className="admin-table menu-table">{menu.map(item => <div key={item.id}><img src={item.image} alt=""/><strong>{item.name}</strong><span>{item.category}</span><strong>₹{item.price}</strong><button onClick={()=>{setEditing(item.id);setForm({...item,price:String(item.price)})}}>Edit</button><button onClick={()=>setMenu(list=>list.filter(i=>i.id!==item.id))}><Trash2/></button></div>)}</div></>}
    {active === 'Categories' && <div className="category-manager">{categories.map(cat => <div key={cat}><strong>{cat}</strong><span>{menu.filter(i=>i.category===cat).length} items</span></div>)}</div>}
  </section></main>
}

function App() {
  const [menu, setMenu] = useStoredState('ashok-menu', defaultItems)
  const [cart, setCart] = useStoredState('ashok-cart', [])
  const [orders, setOrders] = useStoredState('ashok-orders', [])
  const [categories, setCategories] = useStoredState('ashok-categories', defaultCategories)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const addToCart = item => setCart(items => {
    const found = items.find(i => i.id === item.id)
    return found ? items.map(i => i.id === item.id ? {...i, quantity: i.quantity + 1} : i) : [...items, {...item, quantity: 1}]
  })
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Navigate to="/admin/login" replace/>}/>
        <Route path="/admin/login" element={<AdminLogin/>}/>
        <Route path="/admin/dashboard" element={<AdminDashboard menu={menu} setMenu={setMenu} orders={orders} setOrders={setOrders} categories={categories} setCategories={setCategories}/>}/>
        <Route path="*" element={<><Header cartCount={cartCount}/><Routes>
          <Route path="/" element={<HomePage menu={menu} onAdd={addToCart} categories={categories}/>}/>
          <Route path="/menu" element={<MenuPage menu={menu} onAdd={addToCart} categories={categories}/>}/>
          <Route path="/about" element={<AboutPage/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
          <Route path="/cart" element={<CartPage cart={cart} setCart={setCart}/>}/>
          <Route path="/checkout" element={<CheckoutPage cart={cart} setCart={setCart} setOrders={setOrders}/>}/>
          <Route path="/confirmation/:id" element={<ConfirmationPage orders={orders}/>}/>
          <Route path="/orders" element={<OrdersPage orders={orders}/>}/>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes><Footer/></>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
