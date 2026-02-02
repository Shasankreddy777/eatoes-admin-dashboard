const MenuItem = require("../models/MenuItem")

const getMenu = async (req, res) => {
  const { q } = req.query

  let filter = {}
  if (q) {
    filter = { $text: { $search: q } }
  }

  const items = await MenuItem.find(filter).sort({ createdAt: -1 })
  res.json(items)
}

const createMenuItem = async (req, res) => {
  const item = await MenuItem.create(req.body)
  res.status(201).json(item)
}

const updateMenuItem = async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  )
  res.json(item)
}

const deleteMenuItem = async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id)
  res.json({ success: true })
}

const toggleAvailability = async (req, res) => {
  const item = await MenuItem.findById(req.params.id)
  item.isAvailable = !item.isAvailable
  await item.save()
  res.json(item)
}

const searchMenu = async (req, res) => {
  const { q } = req.query

  if (!q) {
    return res.json([])
  }

  const items = await MenuItem.find({
    $or: [
      { name: { $regex: q, $options: "i" } },
      { ingredients: { $regex: q, $options: "i" } }
    ]
  })

  res.json(items)

  const items2 = await MenuItem.find({
    $text: { $search: q }
  })

  res.json(items2)
}

module.exports = {
  getMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  toggleAvailability,
  searchMenu,
}
