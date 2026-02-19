const express = require("express");
const router = express.Router();

const getTagsUseCase = require("../../applications/usecases/get-tags.usecase");

router.get("/", async (req, res) => {
  try {
    const tags = await getTagsUseCase();
    if (!tags || !tags?.length) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json(tags);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

module.exports = router;
