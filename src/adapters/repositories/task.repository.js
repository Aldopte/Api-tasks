const db = require("../../utils/mysql/client");

async function createTask(data) {
  const [result] = await db.query(
    "INSERT INTO tasks(title, description, status) VALUES (?, ?, ?)",
    [data.title, data.description, data.status]
  );

  return result.insertId;
}

async function addSingleTagToTask(taskId, tagId) {
  await db.query(
    "INSERT IGNORE INTO task_tags(task_id, tag_id) VALUES (?, ?)",
    [taskId, tagId]
  );
}

async function getTasks(filters) {
  let query = `
    SELECT DISTINCT t.*
    FROM tasks t
    LEFT JOIN task_tags tt ON t.id = tt.task_id
    LEFT JOIN tags tg ON tg.id = tt.tag_id
    WHERE 1=1
  `;

  let params = [];

  if (filters.status) {
    query += " AND t.status = ?";
    params.push(filters.status);
  }

  if (filters.tag) {
    query += " AND tg.name = ?";
    params.push(filters.tag);
  }

  if (filters.q) {
    query += " AND (t.title LIKE ? OR t.description LIKE ?)";
    params.push("%" + filters.q + "%");
    params.push("%" + filters.q + "%");
  }

  const [rows] = await db.query(query, params);
  return rows;
}

async function updateTaskStatus(id, status) {
  const [result] = await db.query(
    "UPDATE tasks SET status=? WHERE id=?",
    [status, id]
  );

  if (result.affectedRows === 0) {
    throw { status: 404, message: "Task not found" };
  }
}

async function deleteTask(id) {
  const [result] = await db.query(
    "DELETE FROM tasks WHERE id=?",
    [id]
  );

  if (result.affectedRows === 0) {
    throw { status: 404, message: "Task not found" };
  }
}

module.exports = {
  createTask,
  addSingleTagToTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
};
