
import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

const API = {
  users: '/api/users',
  products: '/api/products',
  orders: '/api/orders',
}

const formatMoney = (value) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)

export default function App() {
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const results = await Promise.all(
        Object.values(API).map(async (url) => {
          const response = await fetch(url)

          if (!response.ok) {
            throw new Error(`Không thể truy cập ${url}: HTTP ${response.status}`)
          }

          const data = await response.json()

          if (!Array.isArray(data)) {
            throw new Error(`Dữ liệu không hợp lệ từ ${url}`)
          }

          return data
        })
      )

      setUsers(results[0])
      setProducts(results[1])
      setOrders(results[2])
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message || 'Không thể tải dữ liệu từ Microservices.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const userById = useMemo(
    () => new Map(users.map((u) => [Number(u.id), u.name])),
    [users]
  )

  const productById = useMemo(
    () => new Map(products.map((p) => [Number(p.id), p])),
    [products]
  )

  const totalRevenue = orders.reduce((total, order) => {
    const product = productById.get(Number(order.product_id))
    return total + Number(product?.price || 0) * Number(order.quantity || 0)
  }, 0)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">LR</div>
          <div>
            <strong>LeDinhVanRon</strong>
            <span>Microservices Dashboard</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className="environment">Docker Microservices Lab</span>
          <button className="refresh-button" onClick={loadData} disabled={loading}>
            {loading ? 'Đang tải...' : '↻ Làm mới dữ liệu'}
          </button>
        </div>
      </header>

      <main className="container">
        <section className="intro">
          <div>
            <p className="eyebrow">REACT 18 • MICROSERVICES</p>
            <h1>Dashboard quản lý hệ thống</h1>
            <p>
              Tích hợp Laravel 13, Node.js 26 và ASP.NET Core 8
              với ba hệ quản trị cơ sở dữ liệu độc lập.
            </p>
          </div>
          <div className="status">
            <span className="status-dot" />
            {loading ? 'Đang đồng bộ dữ liệu' : error ? 'Có lỗi kết nối' : 'Đã tải dữ liệu'}
          </div>
        </section>

        {error && (
          <div className="error-box" role="alert">
            <strong>Lỗi tải dữ liệu:</strong> {error}
            <p>Hãy kiểm tra Docker Compose và Vite Proxy.</p>
          </div>
        )}

        <section className="stats">
          <article className="stat-card">
            <div className="stat-icon users-icon">👥</div>
            <p>Tổng người dùng</p>
            <h2>{users.length}</h2>
            <span>Laravel 13 + MySQL 8</span>
          </article>

          <article className="stat-card">
            <div className="stat-icon products-icon">📦</div>
            <p>Tổng sản phẩm</p>
            <h2>{products.length}</h2>
            <span>Node.js 26 + SQLite</span>
          </article>

          <article className="stat-card">
            <div className="stat-icon orders-icon">🛒</div>
            <p>Tổng đơn hàng</p>
            <h2>{orders.length}</h2>
            <span>ASP.NET Core 8 + SQL Server</span>
          </article>

          <article className="stat-card">
            <div className="stat-icon revenue-icon">💰</div>
            <p>Giá trị đơn hàng mẫu</p>
            <h2 className="money">{formatMoney(totalRevenue)}</h2>
            <span>Tính từ sản phẩm × số lượng</span>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel">
            <div className="panel-header">
              <div>
                <h3>Danh sách người dùng</h3>
                <p>Service 1 · Laravel 13 · MySQL 8</p>
              </div>
              <span className="count-pill">{users.length} bản ghi</span>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>ID</th><th>Họ và tên</th></tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>#{user.id}</td>
                      <td className="primary-cell">{user.name}</td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td colSpan="2" className="empty-cell">Chưa có dữ liệu</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <h3>Danh sách sản phẩm</h3>
                <p>Service 2 · Node.js 26 · SQLite</p>
              </div>
              <span className="count-pill">{products.length} bản ghi</span>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>ID</th><th>Sản phẩm</th><th className="right">Đơn giá</th></tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>#{product.id}</td>
                      <td className="primary-cell">{product.name}</td>
                      <td className="right">{formatMoney(product.price)}</td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr><td colSpan="3" className="empty-cell">Chưa có dữ liệu</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        <section className="panel orders-panel">
          <div className="panel-header">
            <div>
              <h3>Danh sách đơn hàng</h3>
              <p>Service 3 · ASP.NET Core 8 · SQL Server 2022</p>
            </div>
            <span className="count-pill">{orders.length} bản ghi</span>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Người dùng</th>
                  <th>Sản phẩm</th>
                  <th className="right">Số lượng</th>
                  <th className="right">Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => {
                  const product = productById.get(Number(order.product_id))
                  const amount = Number(product?.price || 0) * Number(order.quantity || 0)

                  return (
                    <tr key={`${order.user_id}-${order.product_id}-${index}`}>
                      <td>#{index + 1}</td>
                      <td className="primary-cell">
                        {userById.get(Number(order.user_id)) || `User #${order.user_id}`}
                      </td>
                      <td>{product?.name || `Product #${order.product_id}`}</td>
                      <td className="right">{order.quantity}</td>
                      <td className="right total-cell">{formatMoney(amount)}</td>
                    </tr>
                  )
                })}
                {orders.length === 0 && (
                  <tr><td colSpan="5" className="empty-cell">Chưa có dữ liệu</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          <span>© LeDinhVanRon · Docker Microservices Lab</span>
          <span>
            {lastUpdated
              ? `Cập nhật: ${lastUpdated.toLocaleString('vi-VN')}`
              : 'Chưa đồng bộ'}
          </span>
        </footer>
      </main>
    </div>
  )
}
