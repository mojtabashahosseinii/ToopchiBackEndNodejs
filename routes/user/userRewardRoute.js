const express = require("express");
const router = express.Router();
const userRewardController = require("../../controllers/user/userRewardController");
const auth = require("../../middelwares/auth");
const upload = require("../../middelwares/upload");

router.post("/", auth, userRewardController.create);
router.get("/", auth, userRewardController.getAll);
router.post("/read", auth, userRewardController.read);
// router.post("/update", auth, userRewardController.update);
router.post("/delete", auth, userRewardController._delete);
router.get("/checkAvailblity", auth, userRewardController.checkAvailblity);
router.post("/get", auth, userRewardController.update);

module.exports = router;
