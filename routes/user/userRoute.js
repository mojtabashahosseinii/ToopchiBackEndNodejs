const express = require("express");
const router = express.Router();
const userController = require("../../controllers/user/userController");
const auth = require("../../middelwares/auth");

router.post("/register", userController.register);
router.post("/active", userController.active);
router.post("/register-email", userController.registerByEmail);
router.post("/active-email", userController.activeByEmail);
router.post("/profile", auth, userController.updateProfile);
router.post("/addfriend", auth, userController.addFriend);
router.post("/friend", auth, userController.getFriends);
router.post("/authRef", userController.authRef);
router.get("/getUserById/:id", userController.getUserById);

module.exports = router;
