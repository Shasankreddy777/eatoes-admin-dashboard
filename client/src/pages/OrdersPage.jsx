import { useEffect, useState } from "react"
import axios from "axios"

const API = "http://localhost:5000/api/orders"

function OrdersPage() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    const res = await axios.get(API)
    setOrders(res.data)
  }

  const updateStatus = async (id, status) => {
    await axios.patch(`${API}/${id}/status`, { status })
    loadOrders()
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>Orders</h2>

      {orders.map(o => (
        <div
          key={o._id}
          style={{
            background: "#fff",
            padding: 15,
            marginBottom: 10,
            borderRadius: 6
          }}
        >
          <strong>{o.orderNumber}</strong>
          <div>Total: ₹{o.totalAmount}</div>

          <select
            value={o.status}
            onChange={e => updateStatus(o._id, e.target.value)}
          >
            <option>Pending</option>
            <option>Preparing</option>
            <option>Ready</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </div>
      ))}
    </div>
  )
}

export default OrdersPage
