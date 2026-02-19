const db = require("../../utils/mysql/client");

async function findOrCreateTag(name) {
  const [rows] = await db.query(
    "SELECT id FROM tags WHERE name = ?",
    [name]
  );

  if (rows.length > 0) {
    return rows[0];
  }

  const [result] = await db.query(
    "INSERT INTO tags(name) VALUES (?)",
    [name]
  );

  return { id: result.insertId };
}

async function getTagsOrdered() {
  const [rows] = await db.query(`
    SELECT tags.id, tags.name, COUNT(task_tags.task_id) AS usage_count
    FROM tags
    LEFT JOIN task_tags ON tags.id = task_tags.tag_id
    GROUP BY tags.id
    ORDER BY usage_count DESC
  `);

  return rows;
}

module.exports = { findOrCreateTag, getTagsOrdered };
