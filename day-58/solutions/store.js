const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readAll() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (error) {
    console.error('Corrupted data file, starting fresh:', error.message);
    return [];
  }
}

function writeAll(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

function nextId(items) {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

function getById(id) {
  return readAll().find((item) => item.id === id);
}

function addItem(fields) {
  const items = readAll();
  const newItem = { id: nextId(items), ...fields };
  items.push(newItem);
  writeAll(items);
  return newItem;
}

function updateItem(id, fields) {
  const items = readAll();
  const item = items.find((i) => i.id === id);
  if (!item) {
    return null;
  }
  Object.assign(item, fields);
  writeAll(items);
  return item;
}

function removeItem(id) {
  const items = readAll();
  const exists = items.some((item) => item.id === id);
  if (!exists) {
    return false;
  }
  writeAll(items.filter((item) => item.id !== id));
  return true;
}

module.exports = { readAll, writeAll, getById, addItem, updateItem, removeItem };
