const taskRepo = require("../../adapters/repositories/task.repository");

async function getTasksUseCase(filters) {
  return taskRepo.getTasks(filters);
}

module.exports = getTasksUseCase;
