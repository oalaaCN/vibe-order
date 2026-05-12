import { useState, useEffect } from 'react';
import { api } from '../../api';
import { Clock, CheckCircle2, ChefHat, XCircle, ArrowLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STATUS_MAP = {
  pending: { label: '等待中', color: 'text-amber-600 bg-amber-50 border-amber-200', icon: Clock },
  preparing: { label: '制作中', color: 'text-blue-600 bg-blue-50 border-blue-200', icon: ChefHat },
  completed: { label: '好了哦', color: 'text-green-600 bg-green-50 border-green-200', icon: CheckCircle2 },
  cancelled: { label: '已取消', color: 'text-rose-600 bg-rose-50 border-rose-200', icon: XCircle },
};

function StatusBadge({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.pending;
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${s.color}`}>
      <Icon size={12} />
      {s.label}
    </span>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.myOrders().then(setOrders).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="text-5xl animate-heartbeat">💕</div>
        <p className="text-rose-400">加载中~</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4 animate-fadeInUp">
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-rose-50 text-rose-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold gradient-text">我的订单</h1>
        <Heart size={16} className="text-rose-300" fill="currentColor" />
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 text-rose-300">
          <div className="text-6xl mb-4">📋</div>
          <p className="font-medium">还没有订单哦~</p>
          <p className="text-sm text-rose-200 mt-1">快去点些好吃的吧 💕</p>
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-rose-300">#{order.id}</span>
                <StatusBadge status={order.status} />
              </div>
              <span className="text-sm text-rose-300">
                {new Date(order.created_at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="text-sm text-rose-400">桌号: <span className="font-bold text-rose-600">{order.table_number}</span></div>
            <div className="bg-rose-50/50 rounded-2xl p-3 space-y-1.5">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-rose-500">{item.name} × {item.quantity}</span>
                  <span className="text-rose-400">¥{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            {order.note && <div className="text-sm text-rose-300 flex items-center gap-1">📝 {order.note}</div>}
            <div className="flex justify-between items-center pt-2 border-t border-rose-50">
              <span className="text-sm text-rose-300">共 {order.items.reduce((s, i) => s + i.quantity, 0)} 件</span>
              <span className="font-bold gradient-text text-lg">¥{order.total_price}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
