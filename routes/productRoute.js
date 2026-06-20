const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const auth = require("../middelwares/auth");
const upload = require("../middelwares/upload");

router.post("/", auth, productController.create);
router.post("/buy", auth, productController.buy);
router.get("/", productController.getAll);

module.exports = router;
