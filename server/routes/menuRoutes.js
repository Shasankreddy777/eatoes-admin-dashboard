const express = require("express")
const {
  getMenu,
  searchMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  toggleAvailability
} = require("../controllers/menuController")

const router = express.Router()

router.get("/", getMenu)
router.get("/search", searchMenu)
router.post("/", createMenuItem)
router.put("/:id", updateMenuItem)
router.delete("/:id", deleteMenuItem)
router.patch("/:id/availability", toggleAvailability)

module.exports = router
