const { readTasks, writeTasks } = require("../utils/fileHelper");

// Get all tasks
const getAllTasks = async () => {
  return await readTasks();
};

// Get a task by ID
const getTaskById = async (id) => {
  const tasks = await readTasks();
  return tasks.find((task) => task.id === id);
};

// Create a new task
const createTask = async (taskData) => {
  const tasks = await readTasks();

  const newTask = {
    id: Date.now().toString(),
    title: taskData.title,
    description: taskData.description || "",
    status: taskData.status || "To Do",
  };

  tasks.push(newTask);
  await writeTasks(tasks);

  return newTask;
};

// Update an existing task
const updateTask = async (id, updatedData) => {
  const tasks = await readTasks();

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  tasks[index] = {
    ...tasks[index],
    ...updatedData,
  };

  await writeTasks(tasks);

  return tasks[index];
};

// Delete a task
const deleteTask = async (id) => {
  const tasks = await readTasks();

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return null;
  }

  const updatedTasks = tasks.filter((task) => task.id !== id);

  await writeTasks(updatedTasks);

  return task;
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};