import { useState, useEffect } from 'react';
import { api } from '../../api';
import { Plus, Pencil, Trash2, X, Check, FolderPlus, Heart } from 'lucide-react';

function CategoryModal({ category, onSave, onClose }) {
  const [name, setName] = useState(category?.name || '');
  const [sortOrder, setSortOrder] = useState(category?.sort_order || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-rose-900/20 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="card w-full max-w-sm p-6 space-y-4 animate-fadeInUp" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-lg gradient-text">{category ? '编辑分类' : '添加分类'}</h3>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="分类名称" className="input-field" />
        <input type="number" value={sortOrder} onChange={e => setSortOrder(Number(e.target.value))} placeholder="排序" className="input-field" />
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="btn-secondary">取消</button>
          <button onClick={() => onSave({ name, sort_order: sortOrder })} className="btn-primary">保存</button>
        </div>
      </div>
    </div>
  );
}

function ItemModal({ item, categories, onSave, onClose }) {
  const [form, setForm] = useState({
    name: item?.name || '',
    description: item?.description || '',
    price: item?.price || '',
    image_url: item?.image_url || '',
    category_id: item?.category_id || '',
    available: item?.available !== false,
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-rose-900/20 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="card w-full max-w-md p-6 space-y-3 animate-fadeInUp" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-lg gradient-text">{item ? '编辑菜品' : '添加菜品'}</h3>
        <input type="text" value={form.name} onChange={e => set('name', e.target.value)} placeholder="菜品名称 *" className="input-field" />
        <textarea value={form.description} onChange={e => set('description', e.target.value)} placeholder="描述" rows={2} className="input-field resize-none" />
        <input type="number" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="价格 *" className="input-field" />
        <input type="text" value={form.image_url} onChange={e => set('image_url', e.target.value)} placeholder="图片URL（可选）" className="input-field" />
        <select value={form.category_id} onChange={e => set('category_id', Number(e.target.value))} className="input-field">
          <option value="">选择分类</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm text-rose-600">
          <input type="checkbox" checked={form.available} onChange={e => set('available', e.target.checked)} className="w-4 h-4 rounded text-rose-500" />
          在售
        </label>
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="btn-secondary">取消</button>
          <button onClick={() => onSave(form)} className="btn-primary">保存</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catModal, setCatModal] = useState(null);
  const [itemModal, setItemModal] = useState(null);

  const load = () => api.getMenu().then(setMenu).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const categories = menu.map(c => ({ id: c.id, name: c.name, sort_order: c.sort_order }));

  const saveCategory = async (data) => {
    try {
      if (catModal?.id) await api.updateCategory(catModal.id, data);
      else await api.createCategory(data);
      setCatModal(null);
      load();
    } catch (e) { alert(e.message); }
  };

  const deleteCategory = async (id) => {
    if (!confirm('确定删除该分类？')) return;
    await api.deleteCategory(id);
    load();
  };

  const saveItem = async (data) => {
    try {
      if (itemModal?.id) await api.updateItem(itemModal.id, data);
      else await api.createItem(data);
      setItemModal(null);
      load();
    } catch (e) { alert(e.message); }
  };

  const deleteItem = async (id) => {
    if (!confirm('确定删除该菜品？')) return;
    await api.deleteItem(id);
    load();
  };

  const toggleAvailable = async (item) => {
    await api.updateItem(item.id, { available: !item.available });
    load();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="text-5xl animate-heartbeat">💕</div>
        <p className="text-rose-400">加载中~</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fadeInUp">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold gradient-text">菜单管理</h1>
          <Heart size={18} className="text-rose-300" fill="currentColor" />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setCatModal({})} className="btn-secondary flex items-center gap-1.5 text-sm">
            <FolderPlus size={16} /> 新分类
          </button>
          <button onClick={() => setItemModal({})} className="btn-primary flex items-center gap-1.5 text-sm">
            <Plus size={16} /> 新菜品
          </button>
        </div>
      </div>

      {menu.map(cat => (
        <div key={cat.id} className="card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-rose-50/50 to-pink-50/50 border-b border-rose-100/30">
            <h2 className="font-bold text-dark flex items-center gap-2">
              <span className="text-rose-400">✨</span> {cat.name}
            </h2>
            <div className="flex gap-1">
              <button onClick={() => setCatModal(cat)} className="p-1.5 text-rose-300 hover:text-rose-500 rounded-lg transition-colors"><Pencil size={14} /></button>
              <button onClick={() => deleteCategory(cat.id)} className="p-1.5 text-rose-300 hover:text-red-500 rounded-lg transition-colors"><Trash2 size={14} /></button>
            </div>
          </div>
          {cat.items.length === 0 ? (
            <div className="p-4 text-sm text-rose-300 text-center">暂无菜品~</div>
          ) : (
            <div className="divide-y divide-rose-50">
              {cat.items.map(item => (
                <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${!item.available ? 'text-rose-300 line-through' : 'text-dark'}`}>{item.name}</span>
                      {!item.available && <span className="text-xs bg-rose-50 text-rose-400 px-1.5 py-0.5 rounded-full">已下架</span>}
                    </div>
                    <p className="text-sm text-rose-300 truncate">{item.description}</p>
                  </div>
                  <span className="gradient-text font-bold flex-shrink-0">¥{item.price}</span>
                  <div className="flex gap-1 flex-shrink-0">
                    <button onClick={() => toggleAvailable(item)} className={`p-1.5 rounded-lg text-sm transition-colors ${item.available ? 'text-green-500 hover:bg-green-50' : 'text-rose-300 hover:bg-rose-50'}`}>
                      {item.available ? <Check size={14} /> : <X size={14} />}
                    </button>
                    <button onClick={() => setItemModal(item)} className="p-1.5 text-rose-300 hover:text-rose-500 rounded-lg transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => deleteItem(item.id)} className="p-1.5 text-rose-300 hover:text-red-500 rounded-lg transition-colors"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {catModal !== null && <CategoryModal category={catModal.id ? catModal : null} onSave={saveCategory} onClose={() => setCatModal(null)} />}
      {itemModal !== null && <ItemModal item={itemModal.id ? itemModal : null} categories={categories} onSave={saveItem} onClose={() => setItemModal(null)} />}
    </div>
  );
}
