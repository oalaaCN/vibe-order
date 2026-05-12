import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, 'data.json');

const defaultData = {
  users: [],
  categories: [],
  menuItems: [],
  orders: [],
  orderItems: [],
  nextIds: { users: 1, categories: 1, menuItems: 1, orders: 1, orderItems: 1 }
};

function load() {
  if (!existsSync(DB_PATH)) {
    writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2));
    return { ...defaultData };
  }
  return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
}

function save(data) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

const db = {
  getAll(table) {
    return load()[table] || [];
  },

  findById(table, id) {
    return load()[table].find(r => r.id === id);
  },

  findOne(table, predicate) {
    return load()[table].find(predicate);
  },

  findMany(table, predicate) {
    return load()[table].filter(predicate);
  },

  insert(table, record) {
    const data = load();
    const id = data.nextIds[table]++;
    const newRecord = { id, ...record, created_at: new Date().toISOString() };
    data[table].push(newRecord);
    save(data);
    return newRecord;
  },

  update(table, id, updates) {
    const data = load();
    const idx = data[table].findIndex(r => r.id === id);
    if (idx === -1) return null;
    data[table][idx] = { ...data[table][idx], ...updates };
    save(data);
    return data[table][idx];
  },

  remove(table, id) {
    const data = load();
    const idx = data[table].findIndex(r => r.id === id);
    if (idx === -1) return false;
    data[table].splice(idx, 1);
    save(data);
    return true;
  },

  count(table, predicate) {
    const rows = load()[table] || [];
    return predicate ? rows.filter(predicate).length : rows.length;
  }
};

export default db;
