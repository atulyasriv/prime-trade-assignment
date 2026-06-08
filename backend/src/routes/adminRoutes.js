const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const { getAllUsers, getAllTasks } = require("../controllers/adminController");

router.get("/users", authMiddleware, roleMiddleware("ADMIN"), getAllUsers);

router.get("/tasks", authMiddleware, roleMiddleware("ADMIN"), getAllTasks);

module.exports = router;
