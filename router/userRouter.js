const express = require("express");
const router = express.Router();
const regLogController = require("../controllers/regLogController");

// Register new user
router.post("/register", regLogController.register);

// Login
router.post("/login", regLogController.login);

module.exports = router;
