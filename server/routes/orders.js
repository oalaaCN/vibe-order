import { Router } from 'express';
import db from '../db.js';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

// User: create order
router.post('/', authRequired, (req, res) => {
  const { items, table_number, note } = req.body;
  if (!items || !items.length) {
    return res.status(400).json({ error: '请选择至少一个菜品' });
  }
  if (!table_number) {
    return res.status(400).json({ error: '请填写桌号' });
  }

  let totalPrice = 0;
  const orderItems = [];

  for (const { menu_item_id, quantity } of items) {
    const menuItem = db.findById('menuItems', menu_item_id);
    if (!menuItem || !menuItem.available) {
      return res.status(400).json({ error: `菜品 "${menuItem?.name || menu_item_id}" 不可用` });
    }
    const qty = Math.max(1, Number(quantity) || 1);
    totalPrice += menuItem.price * qty;
    orderItems.push({
      menu_item_id,
      name: menuItem.name,
      quantity: qty,
      price: menuItem.price
    });
  }

  const order = db.insert('orders', {
    user_id: req.user.id,
    table_number: String(table_number),
    status: 'pending',
    total_price: Math.round(totalPrice * 100) / 100,
    note: note || ''
  });

  for (const oi of orderItems) {
    db.insert('orderItems', { ...oi, order_id: order.id });
  }

  res.json({ ...order, items: orderItems });
});

// User: my orders
router.get('/mine', authRequired, (req, res) => {
  const orders = db.findMany('orders', o => o.user_id === req.user.id)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const allItems = db.getAll('orderItems');
  const result = orders.map(o => ({
    ...o,
    items: allItems.filter(i => i.order_id === o.id)
  }));
  res.json(result);
});

// Admin: all orders
router.get('/', authRequired, adminRequired, (req, res) => {
  const { status, date } = req.query;
  let orders = db.getAll('orders');
  if (status) orders = orders.filter(o => o.status === status);
  if (date) {
    const d = new Date(date).toDateString();
    orders = orders.filter(o => new Date(o.created_at).toDateString() === d);
  }
  orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  const allItems = db.getAll('orderItems');
  const allUsers = db.getAll('users');
  const result = orders.map(o => ({
    ...o,
    username: allUsers.find(u => u.id === o.user_id)?.username || '未知',
    items: allItems.filter(i => i.order_id === o.id)
  }));
  res.json(result);
});

// Admin: update order status
router.put('/:id/status', authRequired, adminRequired, (req, res) => {
  const { status } = req.body;
  const valid = ['pending', 'preparing', 'completed', 'cancelled'];
  if (!valid.includes(status)) {
    return res.status(400).json({ error: '无效的状态' });
  }
  const order = db.update('orders', Number(req.params.id), { status });
  if (!order) return res.status(404).json({ error: '订单不存在' });
  res.json(order);
});

// Admin: today stats
router.get('/stats/today', authRequired, adminRequired, (req, res) => {
  const today = new Date().toDateString();
  const orders = db.getAll('orders').filter(o => new Date(o.created_at).toDateString() === today);
  const totalRevenue = orders.reduce((s, o) => s + o.total_price, 0);
  res.json({
    totalOrders: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    totalRevenue: Math.round(totalRevenue * 100) / 100
  });
});

export default router;
