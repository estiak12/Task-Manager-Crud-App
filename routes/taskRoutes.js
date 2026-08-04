const express = require("express");

const {
  getTasks,
  getTask,
  addTask,
} = require("../controllers/taskController");

const router = express.Router();

// GET all tasks
router.get("/", getTasks);

// GET task by ID
router.get("/:id", getTask);

// CREATE task
router.post("/", addTask);

module.exports = router;