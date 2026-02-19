const express = require("express");
const router = express.Router();

const getTagsUseCase = require("../../applications/usecases/get-tags.usecase");

router.get("/", async (req, res) => {
  try {
    const tags = await getTagsUseCase();
    res.json(tags);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
