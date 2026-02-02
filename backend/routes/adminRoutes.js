const express = require('express');
const authenticationMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { getUsers, getSingleUser, deleteUser, updateUser, createUser, getStorageData } = require("../controllers/admin");

const router = express.Router();

router.route("/users").get(authenticationMiddleware, adminMiddleware , getUsers);
router.route("/users/storage").get(authenticationMiddleware, adminMiddleware, getStorageData);
router.route("/users/:id").get(authenticationMiddleware, adminMiddleware ,getSingleUser).delete(authenticationMiddleware, adminMiddleware , deleteUser);
router.route("/users/:id").patch(authenticationMiddleware, adminMiddleware , updateUser);
router.route("/users/createUser").post(authenticationMiddleware, adminMiddleware, createUser);

module.exports = router;