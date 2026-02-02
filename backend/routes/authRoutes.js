const express = require('express');
const authenticationMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const { createUser, login, getUser} = require("../controllers/user");

//create user
router.route("/register").post(createUser);

//login user
router.route("/login").post(login);

//get current user
router.route("/").get(authenticationMiddleware, getUser);

module.exports = router;