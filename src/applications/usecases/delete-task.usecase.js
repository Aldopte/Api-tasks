const taskRepo = require("../../adapters/repositories/task.repository");

async function deleteTaskUseCase(id) {
  return taskRepo.deleteTask(id);
}

module.exports = deleteTaskUseCase;
