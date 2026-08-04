const express = require("express");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

const PORT = 3000;


app.use(express.json());


app.use("/api/tasks", taskRoutes);


app.get("/", (req, res) => {
  res.send("Task Manager API is running...");
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});