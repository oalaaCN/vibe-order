import { Router } from 'express';
import db from '../db.js';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

// Public: get full menu with categories
router.get('/', (req, res) => {
  const categories = db.getAll('categories').sort((a, b) => a.sort_order - b.sort_order);
  const items = db.getAll('menuItems');
  const menu = categories.map(cat => ({
    ...cat,
    items: items.filter(i => i.category_id === cat.id && i.available)
  }));
  // Include items without a category
  const uncategorized = items.filter(i => !i.category_id && i.available);
  if (uncategorized.length) {
    menu.push({ id: 0, name: '其他', sort_order: 999, items: uncategorized });
  }
  res.json(menu);
});

// Admin: CRUD menu items
router.post('/', authRequired, adminRequired, (req, res) => {
  const { name, description, price, image_url, category_id, available } = req.body;
  if (!name || price == null) {
    return res.status(400).json({ error: '菜品名称和价格不能为空' });
  }
  const item = db.insert('menuItems', {
    name, description: description || '', price: Number(price),
    image_url: image_url || '', category_id: category_id || null,
    available: available !== false
  });
  res.json(item);
});

router.put('/:id', authRequired, adminRequired, (req, res) => {
  const item = db.update('menuItems', Number(req.params.id), req.body);
  if (!item) return res.status(404).json({ error: '菜品不存在' });
  res.json(item);
});

router.delete('/:id', authRequired, adminRequired, (req, res) => {
  if (!db.remove('menuItems', Number(req.params.id))) {
    return res.status(404).json({ error: '菜品不存在' });
  }
  res.json({ ok: true });
});

// Admin: CRUD categories
router.post('/categories', authRequired, adminRequired, (req, res) => {
  const { name, sort_order } = req.body;
  if (!name) return res.status(400).json({ error: '分类名称不能为空' });
  const cat = db.insert('categories', { name, sort_order: sort_order ?? 0 });
  res.json(cat);
});

router.put('/categories/:id', authRequired, adminRequired, (req, res) => {
  const cat = db.update('categories', Number(req.params.id), req.body);
  if (!cat) return res.status(404).json({ error: '分类不存在' });
  res.json(cat);
});

router.delete('/categories/:id', authRequired, adminRequired, (req, res) => {
  if (!db.remove('categories', Number(req.params.id))) {
    return res.status(404).json({ error: '分类不存在' });
  }
  res.json({ ok: true });
});

export default router;
