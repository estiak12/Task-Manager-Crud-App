const express = require("express");

const {
  getTasks,
  getTask,
} = require("../controllers/taskController");

const router = express.Router();

// GET all tasks
router.get("/", getTasks);

// GET task by ID
router.get("/:id", getTask);

module.exports = router;