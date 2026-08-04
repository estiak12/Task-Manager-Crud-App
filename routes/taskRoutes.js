const express = require("express");

const {
  getTasks,
  getTask,
  addTask,
  editTask,
  removeTask,
} = require("../controllers/taskController");

const router = express.Router();

// Read
router.get("/", getTasks);
router.get("/:id", getTask);

// Create
router.post("/", addTask);

// Update
router.put("/:id", editTask);

// Delete
router.delete("/:id", removeTask);

module.exports = router;