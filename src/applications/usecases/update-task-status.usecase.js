const taskRepo = require("../../adapters/repositories/task.repository");

async function updateTaskStatusUseCase(id, status) {
  if (!status) {
    throw { status: 400, message: "status is required" };
  }

  return taskRepo.updateTaskStatus(id, status);
}

module.exports = updateTaskStatusUseCase;
