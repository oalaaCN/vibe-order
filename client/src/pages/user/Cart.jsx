import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { api } from '../../api';
import { Minus, Plus, Trash2, ArrowLeft, Send } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, total, count } = useCart();
  const [tableNumber, setTableNumber] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!tableNumber.trim()) return alert('请填写桌号');
    if (!items.length) return alert('购物车为空');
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
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-dark mb-2">下单成功!</h2>
        <p className="text-gray-500 mb-1">桌号: <span className="font-bold text-primary-600">{success.table_number}</span></p>
        <p className="text-gray-500 mb-4">总计: <span className="font-bold text-primary-600">¥{success.total_price}</span></p>
        <p className="text-sm text-gray-400 mb-6">订单号 #{success.id}，请耐心等待出餐</p>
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
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-bold text-dark mb-2">购物车是空的</h2>
        <p className="text-gray-400 mb-6">快去挑选美味的菜品吧</p>
        <Link to="/" className="btn-primary">去点菜</Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold">购物车</h1>
        <span className="text-sm text-gray-400">{count} 件</span>
      </div>

      {/* Cart Items */}
      <div className="card divide-y divide-gray-50">
        {items.map(item => (
          <div key={item.menu_item_id} className="flex items-center gap-3 p-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-dark truncate">{item.name}</h3>
              <p className="text-primary-600 font-bold mt-0.5">¥{item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.menu_item_id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-gray-100 hover:bg-primary-100 flex items-center justify-center text-gray-600 hover:text-primary-600 transition-colors">
                <Minus size={14} />
              </button>
              <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.menu_item_id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center text-white transition-colors">
                <Plus size={14} />
              </button>
              <button onClick={() => removeItem(item.menu_item_id)} className="ml-1 p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Table Number & Note */}
      <div className="card p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">桌号 *</label>
          <input type="text" value={tableNumber} onChange={e => setTableNumber(e.target.value)} placeholder="请输入桌号，如: A3" className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
          <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="如：少辣、不要香菜..." rows={2} className="input-field resize-none" />
        </div>
      </div>

      {/* Summary */}
      <div className="card p-4">
        <div className="flex justify-between items-center text-lg">
          <span className="text-gray-600">合计</span>
          <span className="text-2xl font-bold text-primary-600">¥{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Submit */}
      <button onClick={handleSubmit} disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 text-lg">
        {submitting ? (
          <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
        ) : (
          <>
            <Send size={18} />
            提交订单
          </>
        )}
      </button>
    </div>
  );
}
