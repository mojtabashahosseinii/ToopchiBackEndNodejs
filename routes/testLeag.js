const express = require("express");
const router = express.Router();
const leageController = require("../controllers/leageController");
const auth = require("../middelwares/auth");

router.post("/", auth, leageController.testUpdate);
router.post("/top10", leageController.top10);
router.get("/top10", leageController.top10);
router.post("/rank", auth, leageController.myRank);
router.get("/rank", auth, leageController.myRank);
router.post("/league", auth, leageController.getWeeklyLeague);
router.get("/league", auth, leageController.getWeeklyLeague);

module.exports = router;
