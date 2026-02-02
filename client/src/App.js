import { useEffect, useState } from "react"
import axios from "axios"
import useDebounce from "./hooks/useDebounce"
import OrdersPage from "./pages/OrdersPage"

const API = "http://localhost:5000/api/menu"

function App() {
  const [view, setView] = useState("menu")

  const [menu, setMenu] = useState([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("Main Course")
  const [search, setSearch] = useState("")

  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    fetchMenu()
  }, [])

  useEffect(() => {
    if (debouncedSearch) {
      searchMenu()
    } else {
      fetchMenu()
    }
  }, [debouncedSearch])

  const fetchMenu = async () => {
    const res = await axios.get(API)
    setMenu(res.data)
  }

  const searchMenu = async () => {
    const res = await axios.get(`${API}/search?q=${debouncedSearch}`)
    setMenu(res.data)
  }

  const addItem = async e => {
    e.preventDefault()
    if (!name || !price) return

    await axios.post(API, { name, price, category })
    setName("")
    setPrice("")
    fetchMenu()
  }

  const toggleAvailability = async id => {
    const prev = [...menu]

    setMenu(menu =>
      menu.map(item =>
        item._id === id
          ? { ...item, isAvailable: !item.isAvailable }
          : item
      )
    )

    try {
      await axios.patch(`${API}/${id}/availability`)
    } catch {
      setMenu(prev)
    }
  }

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 30 }}>
      {/* NAV */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setView("menu")}>Menu</button>
        <button onClick={() => setView("orders")} style={{ marginLeft: 10 }}>
          Orders
        </button>
      </div>

      {/* ROUTING */}
      {view === "menu" ? (
        <>
          <h2>Menu Management</h2>

          <input
            placeholder="Search menu..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: 8, marginBottom: 15 }}
          />

          <form onSubmit={addItem} style={{ marginBottom: 20 }}>
            <input
              placeholder="Item name"
              value={name}
              onChange={e => setName(e.target.value)}
              style={{ width: "100%", padding: 8, marginBottom: 8 }}
            />

            <input
              placeholder="Price"
              type="number"
              value={price}
              onChange={e => setPrice(e.target.value)}
              style={{ width: "100%", padding: 8, marginBottom: 8 }}
            />

            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              style={{ width: "100%", padding: 8, marginBottom: 8 }}
            >
              <option>Appetizer</option>
              <option>Main Course</option>
              <option>Dessert</option>
              <option>Beverage</option>
            </select>

            <button style={{ width: "100%", padding: 10 }}>
              Add Item
            </button>
          </form>

          {menu.map(item => (
            <div
              key={item._id}
              style={{
                background: "#fff",
                padding: 12,
                marginBottom: 10,
                borderRadius: 6,
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <div>
                <strong>{item.name}</strong>
                <div>₹{item.price}</div>
              </div>

              <button onClick={() => toggleAvailability(item._id)}>
                {item.isAvailable ? "Available" : "Unavailable"}
              </button>
            </div>
          ))}
        </>
      ) : (
        <OrdersPage />
      )}
    </div>
  )
}

export default App
