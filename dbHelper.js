const db = new Map();

function insert(table, record) {
  if (!db.has(table)) db.set(table, []);
  db.get(table).push(record);
  return record;
}

function findAll(table) {
  return db.get(table) || [];
}

function findById(table, id) {
  return (db.get(table) || []).find((r) => r.id === id) || null;
}

function remove(table, id) {
  if (!db.has(table)) return false;
  const records = db.get(table).filter((r) => r.id !== id);
  db.set(table, records);
  return true;
}

module.exports = { insert, findAll, findById, remove };
