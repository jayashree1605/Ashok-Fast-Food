import { useMemo, useState } from 'react'
import { BarChart3, LayoutDashboard, LogOut, PackageCheck, ShoppingBag, Tags, Users, UtensilsCrossed } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'

const statuses = ['Order Received', 'Preparing', 'Ready', 'Completed']

export default function AdminDashboard({ menu, setMenu, orders, setOrders, categories, setCategories }) {
  const navigate = useNavigate()
  const [section, setSection] = useState('Dashboard')
  const [itemForm, setItemForm] = useState({ name: '', category: categories[0] || '', price: '', description: '', image: '' })
  const [editingId, setEditingId] = useState(null)
  const [categoryForm, setCategoryForm] = useState('')
  const [editingCategory, setEditingCategory] = useState(null)

  if (localStorage.getItem('ashok-admin-auth') !== 'true') return <Navigate to="/admin/login" replace />

  const stats = useMemo(() => ({
    total: orders.length,
    sales: orders.reduce((sum, order) => sum + Number(order.total || 0), 0),
    pending: orders.filter(order => order.status !== 'Completed').length,
    completed: orders.filter(order => order.status === 'Completed').length,
  }), [orders])

  const logout = () => {
    localStorage.removeItem('ashok-admin-auth')
    navigate('/admin/login')
  }

  const uploadImage = event => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setItemForm(form => ({...form, image: reader.result}))
    reader.readAsDataURL(file)
  }

  const saveItem = event => {
    event.preventDefault()
    if (!itemForm.name || !itemForm.category || !itemForm.price) return
    if (editingId) {
      setMenu(items => items.map(item => item.id === editingId ? {...item, ...itemForm, price: Number(itemForm.price)} : item))
    } else {
      setMenu(items => [...items, {...itemForm, id: Date.now(), price: Number(itemForm.price), image: itemForm.image || 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85'}])
    }
    setEditingId(null)
    setItemForm({ name: '', category: categories[0] || '', price: '', description: '', image: '' })
  }

  const editItem = item => {
    setEditingId(item.id)
    setItemForm({ name: item.name, category: item.category, price: String(item.price), description: item.description || '', image: item.image || '' })
  }

  const saveCategory = event => {
    event.preventDefault()
    const name = categoryForm.trim()
    if (!name) return
    if (editingCategory) {
      setCategories(list => list.map(category => category === editingCategory ? name : category))
      setMenu(items => items.map(item => item.category === editingCategory ? {...item, category: name} : item))
    } else if (!categories.includes(name)) {
      setCategories(list => [...list, name])
    }
    setCategoryForm('')
    setEditingCategory(null)
  }

  const customers = useMemo(() => {
    const map = new Map()
    orders.forEach(order => {
      const key = order.phone || order.customer
      if (!map.has(key)) map.set(key, { name: order.customer, phone: order.phone, orders: [] })
      map.get(key).orders.push(order)
    })
    return [...map.values()]
  }, [orders])

  const dailySales = orders.reduce((map, order) => {
    const day = new Date(order.date).toLocaleDateString()
    map.set(day, (map.get(day) || 0) + Number(order.total))
    return map
  }, new Map())

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar-pro">
        <div className="brand admin-side-brand"><span className="brand-mark"><UtensilsCrossed /></span><span>ASHOK <b>FAST FOOD</b></span></div>
        <nav>
          {[['Dashboard', LayoutDashboard], ['Orders', ShoppingBag], ['Food Items', UtensilsCrossed], ['Categories', Tags], ['Customers', Users], ['Reports', BarChart3]].map(([label, Icon]) =>
            <button className={section === label ? 'active' : ''} onClick={() => setSection(label)} key={label}><Icon />{label}</button>
          )}
        </nav>
        <button className="admin-logout" onClick={logout}><LogOut />Logout</button>
      </aside>
      <section className="admin-content">
        <header className="admin-page-header"><div><span>Demo administration</span><h1>{section}</h1></div><button onClick={() => navigate('/')}>View website</button></header>

        {section === 'Dashboard' && <>
          <div className="admin-stats">
            <article><span>Total Orders</span><strong>{stats.total}</strong></article>
            <article><span>Total Sales</span><strong>₹{stats.sales}</strong></article>
            <article><span>Pending Orders</span><strong>{stats.pending}</strong></article>
            <article><span>Completed Orders</span><strong>{stats.completed}</strong></article>
          </div>
          <div className="admin-panel"><div className="admin-panel-head"><h2>Recent orders</h2></div>
            {orders.length ? orders.slice(0, 6).map(order => <div className="admin-order-row" key={order.id}><strong>{order.id}</strong><span>{order.customer}</span><span>{order.type}</span><strong>₹{order.total}</strong><span className="status-pill">{order.status}</span></div>) : <p className="admin-empty">No customer orders yet.</p>}
          </div>
        </>}

        {section === 'Orders' && <div className="admin-panel">
          <div className="admin-panel-head"><h2>Order management</h2><span>{orders.length} orders</span></div>
          {orders.map(order => <article className="order-management-card" key={order.id}>
            <div className="order-card-main"><div><span>Order</span><strong>{order.id}</strong></div><div><span>Customer</span><strong>{order.customer}</strong><small>{order.phone}</small></div><div><span>Type</span><strong>{order.type}</strong></div><div><span>Bill</span><strong>₹{order.total}</strong></div></div>
            <div className="order-card-details"><div>{order.items.map(item => <span key={item.id}>{item.quantity} × {item.name}</span>)}</div><select value={order.status} onChange={e => setOrders(list => list.map(current => current.id === order.id ? {...current, status: e.target.value} : current))}>{statuses.map(status => <option key={status}>{status}</option>)}</select></div>
          </article>)}
          {!orders.length && <p className="admin-empty">No customer orders yet.</p>}
        </div>}

        {section === 'Food Items' && <>
          <form className="admin-item-form-pro" onSubmit={saveItem}>
            <h2>{editingId ? 'Edit food item' : 'Add food item'}</h2>
            <div className="admin-item-fields"><input required placeholder="Food name" value={itemForm.name} onChange={e => setItemForm({...itemForm, name: e.target.value})}/><select value={itemForm.category} onChange={e => setItemForm({...itemForm, category: e.target.value})}>{categories.map(category => <option key={category}>{category}</option>)}</select><input required type="number" min="1" placeholder="Price" value={itemForm.price} onChange={e => setItemForm({...itemForm, price: e.target.value})}/><input placeholder="Short description" value={itemForm.description} onChange={e => setItemForm({...itemForm, description: e.target.value})}/><label className="image-upload">Upload image<input type="file" accept="image/*" onChange={uploadImage}/></label><button className="button primary">{editingId ? 'Save Changes' : 'Add Item'}</button></div>
          </form>
          <div className="admin-panel"><div className="admin-panel-head"><h2>Food menu</h2><span>{menu.length} items</span></div>{menu.map(item => <div className="admin-menu-row" key={item.id}><img src={item.image} alt={item.name}/><div><strong>{item.name}</strong><span>{item.category}</span></div><strong>₹{item.price}</strong><button onClick={() => editItem(item)}>Edit</button><button onClick={() => setMenu(list => list.filter(current => current.id !== item.id))}>Delete</button></div>)}</div>
        </>}

        {section === 'Categories' && <div className="admin-panel">
          <form className="category-form" onSubmit={saveCategory}><input required placeholder="Category name" value={categoryForm} onChange={e => setCategoryForm(e.target.value)}/><button className="button primary">{editingCategory ? 'Save Category' : 'Add Category'}</button></form>
          {categories.map(category => <div className="admin-category-row" key={category}><strong>{category}</strong><span>{menu.filter(item => item.category === category).length} items</span><button onClick={() => {setEditingCategory(category); setCategoryForm(category)}}>Edit</button><button onClick={() => setCategories(list => list.filter(current => current !== category))}>Delete</button></div>)}
        </div>}

        {section === 'Customers' && <div className="admin-panel"><div className="admin-panel-head"><h2>Customer management</h2><span>{customers.length} customers</span></div>{customers.map((customer, index) => <article className="customer-row" key={`${customer.phone}-${index}`}><div className="customer-avatar">{customer.name?.charAt(0) || 'C'}</div><div><strong>{customer.name}</strong><span>{customer.phone || 'Phone unavailable'}</span></div><div><strong>{customer.orders.length}</strong><span>orders</span></div><div>{customer.orders.map(order => <span className="customer-order-id" key={order.id}>{order.id}</span>)}</div></article>)}</div>}

        {section === 'Reports' && <div className="reports-grid"><article><span>Daily sales</span>{[...dailySales.entries()].map(([day, amount]) => <div key={day}><strong>{day}</strong><span>₹{amount}</span></div>)}</article><article><span>Monthly sales</span><strong>₹{stats.sales}</strong><small>All demo orders</small></article><article><span>Order summary</span><div><strong>{stats.completed}</strong><span>Completed</span></div><div><strong>{stats.pending}</strong><span>Pending</span></div></article></div>}
      </section>
    </main>
  )
}
