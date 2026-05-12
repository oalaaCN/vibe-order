import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { api } from '../../api';
import { Minus, Plus, Trash2, ArrowLeft, Send, Heart } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, total, count } = useCart();
  const [tableNumber, setTableNumber] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!tableNumber.trim()) return alert('请填写桌号哦~');
    if (!items.length) return alert('购物车是空的~');
    setSubmitting(true);
    try {
      const order = await api.createOrder({
        items: items.map(i => ({ menu_item_id: i.menu_item_id, quantity: i.quantity })),
        table_number: tableNumber,
        note
      });
      clearCart();
      setSuccess(order);
    } catch (e) {
      alert(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="text-7xl mb-4 animate-heartbeat">💕</div>
        <h2 className="text-2xl font-bold gradient-text mb-2">下单成功啦！</h2>
        <p className="text-rose-400 mb-1">桌号: <span className="font-bold text-rose-600">{success.table_number}</span></p>
        <p className="text-rose-400 mb-4">总计: <span className="font-bold gradient-text text-xl">¥{success.total_price}</span></p>
        <div className="bg-rose-50 rounded-2xl px-6 py-3 mb-6 border border-rose-100">
          <p className="text-sm text-rose-500">订单号 #{success.id}</p>
          <p className="text-sm text-rose-400 mt-1">请耐心等待出餐，马上就好~ 💕</p>
        </div>
        <div className="flex gap-3">
          <Link to="/orders" className="btn-primary">查看我的订单</Link>
          <Link to="/" className="btn-secondary">继续点菜</Link>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-xl font-bold gradient-text mb-2">购物车空空的~</h2>
        <p className="text-rose-300 mb-6">快去挑选喜欢的菜吧 💕</p>
        <Link to="/" className="btn-primary">去点菜</Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4 animate-fadeInUp">
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-rose-50 text-rose-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold gradient-text">我的购物车</h1>
        <span className="text-sm text-rose-300">{count} 件</span>
        <Heart size={16} className="text-rose-300 animate-heartbeat" fill="currentColor" />
      </div>

      {/* Cart Items */}
      <div className="card divide-y divide-rose-50">
        {items.map(item => (
          <div key={item.menu_item_id} className="flex items-center gap-3 p-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-dark truncate">{item.name}</h3>
              <p className="gradient-text font-bold mt-0.5">¥{item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.menu_item_id, item.quantity - 1)} className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition-colors">
                <Minus size={14} />
              </button>
              <span className="w-7 text-center font-bold text-rose-600">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.menu_item_id, item.quantity + 1)} className="w-8 h-8 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 flex items-center justify-center text-white transition-colors">
                <Plus size={14} />
              </button>
              <button onClick={() => removeItem(item.menu_item_id)} className="ml-1 p-2 text-rose-300 hover:text-rose-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Table Number & Note */}
      <div className="card p-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-rose-600 mb-2">桌号 * 🪑</label>
          <input type="text" value={tableNumber} onChange={e => setTableNumber(e.target.value)} placeholder="请输入桌号，如: A3" className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-rose-600 mb-2">备注 📝</label>
          <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="如：少辣、不要香菜、多点爱~" rows={2} className="input-field resize-none" />
        </div>
      </div>

      {/* Summary */}
      <div className="card p-5">
        <div className="flex justify-between items-center">
          <span className="text-rose-400 font-medium">合计</span>
          <div className="text-right">
            <span className="text-3xl font-bold gradient-text">¥{total.toFixed(2)}</span>
            <p className="text-xs text-rose-300 mt-0.5">含 {count} 道菜 💕</p>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button onClick={handleSubmit} disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg rounded-2xl">
        {submitting ? (
          <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
        ) : (
          <>
            <Send size={18} />
            确认下单 💕
          </>
        )}
      </button>
    </div>
  );
}
