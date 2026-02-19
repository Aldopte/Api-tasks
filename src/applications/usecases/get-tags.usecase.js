const tagRepo = require("../../adapters/repositories/tag.repository");

async function getTagsUseCase() {
  return tagRepo.getTagsOrdered();
}

module.exports = getTagsUseCase;
