const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "tasks.json");

// Read all tasks
const readTasks = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Write tasks to file
const writeTasks = async (tasks) => {
  try {
    await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
  } catch (error) {
    throw new Error("Failed to write tasks to file.");
  }
};

module.exports = {
  readTasks,
  writeTasks,
};