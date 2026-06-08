const express = require("express");

const router = express.Router();

const { register, login } = require("../controllers/authController");

const { registerValidation } = require("../validations/authValidation");

const validate = require("../middleware/validationMiddleware");

router.post("/register", registerValidation, validate, register);

router.post("/login", login);

module.exports = router;
