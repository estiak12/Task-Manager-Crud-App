const express = require("express");

const {
  getTasks,
  getTask,
  addTask,
  editTask,
} = require("../controllers/taskController");

const router = express.Router();

// GET all tasks
router.get("/", getTasks);

// GET task by ID
router.get("/:id", getTask);

// CREATE task
router.post("/", addTask);

// UPDATE task
router.put("/:id", editTask);

module.exports = router;