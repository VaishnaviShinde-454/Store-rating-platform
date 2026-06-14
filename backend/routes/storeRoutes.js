const express = require("express");

const router = express.Router();

const {
  addStore,
  getStores,
  getAverageRating,
} = require("../controllers/storeController");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/add",
  authMiddleware,
  roleMiddleware("admin"),
  addStore
);

router.get("/", getStores);

router.get(
  "/average/:store_id",
  getAverageRating
);

module.exports = router;