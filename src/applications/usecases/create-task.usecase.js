const taskRepo = require("../../adapters/repositories/task.repository");
const tagRepo = require("../../adapters/repositories/tag.repository");

async function createTaskUseCase(data) {
  const title = data.title;
  const description = data.description;
  const tags = data.tags;

  if (!title) {
    throw { status: 400, message: "title is required" };
  }

  const taskId = await taskRepo.createTask({
    title: title,
    description: description,
    status: "todo",
  });

  if (!tags || tags.length === 0) {
    return { id: taskId, title, description, tags: [] };
  }

  let tagIds = [];

  for (let i = 0; i < tags.length; i++) {
    const tag = await tagRepo.findOrCreateTag(tags[i]);
    tagIds.push(tag.id);
  }

  for (let j = 0; j < tagIds.length; j++) {
    await taskRepo.addSingleTagToTask(taskId, tagIds[j]);
  }

  return { id: taskId, title, description, tags };
}

module.exports = createTaskUseCase;
