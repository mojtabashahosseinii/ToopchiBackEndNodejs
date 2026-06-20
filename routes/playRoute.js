const express = require("express");
const router = express.Router();
const playController = require("../controllers/playController");
const auth = require("../middelwares/auth");
const upload = require("../middelwares/upload");

router.post("/bot", auth, playController.viaBot);
router.post("/resultViaBot", auth, playController.resultViaBot);

module.exports = router;
