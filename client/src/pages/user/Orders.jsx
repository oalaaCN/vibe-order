import { useState, useEffect } from 'react';
import { api } from '../../api';
import { Clock, CheckCircle2, ChefHat, XCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STATUS_MAP = {
  pending: { label: '待处理', color: 'text-yellow-600 bg-yellow-50', icon: Clock },
  preparing: { label: '制作中', color: 'text-blue-600 bg-blue-50', icon: ChefHat },
  completed: { label: '已完成', color: 'text-green-600 bg-green-50', icon: CheckCircle2 },
  cancelled: { label: '已取消', color: 'text-red-600 bg-red-50', icon: XCircle },
};

function StatusBadge({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.pending;
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.color}`}>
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
    return <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;
  }

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold">我的订单</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-4">📋</div>
          <p>还没有订单</p>
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">#{order.id}</span>
                <StatusBadge status={order.status} />
              </div>
              <span className="text-sm text-gray-400">
                {new Date(order.created_at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="text-sm text-gray-500">桌号: <span className="font-medium text-dark">{order.table_number}</span></div>
            <div className="space-y-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.name} × {item.quantity}</span>
                  <span className="text-gray-500">¥{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            {order.note && <div className="text-sm text-gray-400">备注: {order.note}</div>}
            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <span className="text-sm text-gray-500">共 {order.items.reduce((s, i) => s + i.quantity, 0)} 件</span>
              <span className="font-bold text-primary-600">¥{order.total_price}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
