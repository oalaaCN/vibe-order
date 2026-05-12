import { useState, useEffect } from 'react';
import { api } from '../../api';
import { Clock, ChefHat, CheckCircle2, XCircle, RefreshCw, Heart } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: '全部' },
  { value: 'pending', label: '等待中' },
  { value: 'preparing', label: '制作中' },
  { value: 'completed', label: '已完成' },
  { value: 'cancelled', label: '已取消' },
];

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-600 border-amber-200',
  preparing: 'bg-blue-50 text-blue-600 border-blue-200',
  completed: 'bg-green-50 text-green-600 border-green-200',
  cancelled: 'bg-rose-50 text-rose-500 border-rose-200',
};

const STATUS_ICONS = {
  pending: Clock,
  preparing: ChefHat,
  completed: CheckCircle2,
  cancelled: XCircle,
};

const NEXT_STATUS = {
  pending: 'preparing',
  preparing: 'completed',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const load = () => {
    setLoading(true);
    api.allOrders(filter ? { status: filter } : {}).then(setOrders).finally(() => setLoading(false));
  };
  useEffect(load, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await api.updateOrderStatus(id, status);
      load();
    } catch (e) { alert(e.message); }
  };

  return (
    <div className="space-y-4 animate-fadeInUp">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold gradient-text">订单管理</h1>
          <Heart size={18} className="text-rose-300" fill="currentColor" />
        </div>
        <button onClick={load} className="p-2 text-rose-300 hover:text-rose-500 rounded-xl transition-colors">
          <RefreshCw size={18} />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1.5 overflow-x-auto">
        {STATUS_OPTIONS.map(s => (
          <button
            key={s.value}
            onClick={() => setFilter(s.value)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
              filter === s.value
                ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md shadow-rose-200'
                : 'bg-white/60 text-rose-400 hover:bg-rose-50 border border-rose-100/50'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="text-5xl animate-heartbeat">💕</div>
          <p className="text-rose-400">加载中~</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-rose-300">
          <div className="text-6xl mb-4">📋</div>
          <p className="font-medium">暂无订单~</p>
        </div>
      ) : (
        orders.map(order => {
          const StatusIcon = STATUS_ICONS[order.status];
          const nextStatus = NEXT_STATUS[order.status];
          return (
            <div key={order.id} className="card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-dark">#{order.id}</span>
                  <span className="text-sm text-rose-400">{order.username}</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_STYLES[order.status]}`}>
                    <StatusIcon size={12} />
                    {STATUS_OPTIONS.find(s => s.value === order.status)?.label}
                  </span>
                </div>
                <span className="text-xs text-rose-300">
                  {new Date(order.created_at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="text-rose-400">桌号: <span className="font-bold text-rose-600">{order.table_number}</span></span>
                <span className="text-rose-400">总价: <span className="font-bold gradient-text">¥{order.total_price}</span></span>
              </div>

              <div className="bg-rose-50/50 rounded-2xl p-3 space-y-1.5">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-rose-500">{item.name} × {item.quantity}</span>
                    <span className="text-rose-400">¥{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {order.note && <div className="text-sm text-rose-300 flex items-center gap-1">📝 {order.note}</div>}

              <div className="flex gap-2 pt-1">
                {nextStatus && (
                  <button
                    onClick={() => updateStatus(order.id, nextStatus)}
                    className="btn-primary text-sm flex-1"
                  >
                    {nextStatus === 'preparing' ? '开始制作 🍳' : '标记完成 ✅'}
                  </button>
                )}
                {order.status === 'pending' && (
                  <button
                    onClick={() => updateStatus(order.id, 'cancelled')}
                    className="btn-danger text-sm"
                  >
                    取消
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
