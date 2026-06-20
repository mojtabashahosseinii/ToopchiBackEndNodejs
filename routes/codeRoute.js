const express = require("express");
const router = express.Router();
const auth = require("../middelwares/auth");
const codeController = require("../controllers/codeController");


// router.post("/check", auth, codeController.checkCode);
router.post("/create", codeController.createCode);
router.post("/ssx", codeController.getId);

module.exports = router;
  