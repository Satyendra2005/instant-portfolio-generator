const express = require("express");
const {
  createPortfolio,
  getUserPortfolios,
  getPortfolio,
  updatePortfolio,
  deletePortfolio,
  getPublicPortfolio,
} = require("../controllers/portfolioController");
const auth = require("../middleware/auth");

const router = express.Router();

// Protect all routes
router.use(auth);

router.route("/").post(createPortfolio).get(getUserPortfolios);

router
  .route("/:id")
  .get(getPortfolio)
  .put(updatePortfolio)
  .delete(deletePortfolio);

// Public route (no auth required)
router.get("/public/:id", getPublicPortfolio);

module.exports = router;
