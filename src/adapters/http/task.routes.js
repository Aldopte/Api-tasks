const express = require("express");
const router = express.Router();

const createTaskUseCase = require("../../applications/usecases/create-task.usecase");
const getTasksUseCase = require("../../applications/usecases/get-tasks.usecase");
const updateTaskStatusUseCase = require("../../applications/usecases/update-task-status.usecase");
const deleteTaskUseCase = require("../../applications/usecases/delete-task.usecase");

router.post("/", async (req, res) => {
  try {
    const task = await createTaskUseCase(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const tasks = await getTasksUseCase(req.query);
    if (!tasks || !tasks?.length) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json(tasks);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    await updateTaskStatusUseCase(req.params.id, req.body.status);
    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await deleteTaskUseCase(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

module.exports = router;
