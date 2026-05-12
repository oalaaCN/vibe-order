import bcrypt from 'bcryptjs';
import db from './db.js';

// Create admin account
if (!db.findOne('users', u => u.username === 'admin')) {
  db.insert('users', {
    username: 'admin',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  });
  console.log('✅ Admin account created: admin / admin123');
}

// Create demo user
if (!db.findOne('users', u => u.username === 'demo')) {
  db.insert('users', {
    username: 'demo',
    password: bcrypt.hashSync('demo123', 10),
    role: 'user'
  });
  console.log('✅ Demo user created: demo / demo123');
}

// Create categories
const cats = [
  { name: '招牌推荐', sort_order: 1 },
  { name: '热菜', sort_order: 2 },
  { name: '凉菜', sort_order: 3 },
  { name: '主食', sort_order: 4 },
  { name: '汤品', sort_order: 5 },
  { name: '饮品', sort_order: 6 },
];

const existingCats = db.getAll('categories');
if (existingCats.length === 0) {
  cats.forEach(c => db.insert('categories', c));
  console.log('✅ Categories created');
}

// Create menu items
const existingItems = db.getAll('menuItems');
if (existingItems.length === 0) {
  const allCats = db.getAll('categories');
  const findCat = name => allCats.find(c => c.name === name)?.id;

  const items = [
    { name: '红烧肉', description: '肥而不腻，入口即化', price: 48, category_id: findCat('招牌推荐'), image_url: '' },
    { name: '宫保鸡丁', description: '花生酥脆，鸡肉嫩滑', price: 38, category_id: findCat('招牌推荐'), image_url: '' },
    { name: '麻婆豆腐', description: '麻辣鲜香，下饭神器', price: 28, category_id: findCat('热菜'), image_url: '' },
    { name: '鱼香肉丝', description: '酸甜可口，经典川菜', price: 36, category_id: findCat('热菜'), image_url: '' },
    { name: '水煮牛肉', description: '麻辣浓郁，肉质鲜嫩', price: 58, category_id: findCat('热菜'), image_url: '' },
    { name: '干煸四季豆', description: '香脆入味', price: 26, category_id: findCat('热菜'), image_url: '' },
    { name: '凉拌黄瓜', description: '清脆爽口', price: 16, category_id: findCat('凉菜'), image_url: '' },
    { name: '皮蛋豆腐', description: '清凉开胃', price: 18, category_id: findCat('凉菜'), image_url: '' },
    { name: '口水鸡', description: '红油鲜亮，鸡肉嫩滑', price: 32, category_id: findCat('凉菜'), image_url: '' },
    { name: '蛋炒饭', description: '粒粒分明，蛋香浓郁', price: 18, category_id: findCat('主食'), image_url: '' },
    { name: '担担面', description: '麻辣鲜香，面条劲道', price: 22, category_id: findCat('主食'), image_url: '' },
    { name: '酸辣汤', description: '酸辣开胃', price: 22, category_id: findCat('汤品'), image_url: '' },
    { name: '番茄蛋汤', description: '家常味道', price: 18, category_id: findCat('汤品'), image_url: '' },
    { name: '可乐', description: '冰镇可口可乐 330ml', price: 6, category_id: findCat('饮品'), image_url: '' },
    { name: '柠檬水', description: '鲜榨柠檬水', price: 12, category_id: findCat('饮品'), image_url: '' },
    { name: '酸梅汤', description: '古法熬制', price: 10, category_id: findCat('饮品'), image_url: '' },
  ];

  items.forEach(item => db.insert('menuItems', { ...item, available: true }));
  console.log(`✅ ${items.length} menu items created`);
}

console.log('\n🎉 Seed data ready!');
console.log('   Admin: admin / admin123');
console.log('   User:  demo / demo123');
