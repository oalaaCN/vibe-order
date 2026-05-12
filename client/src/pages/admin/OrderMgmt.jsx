import { useState, useEffect } from 'react';
import { api } from '../../api';
import { Clock, ChefHat, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: '全部' },
  { value: 'pending', label: '待处理' },
  { value: 'preparing', label: '制作中' },
  { value: 'completed', label: '已完成' },
  { value: 'cancelled', label: '已取消' },
];

const STATUS_STYLES = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  preparing: 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-dark">订单管理</h1>
        <button onClick={load} className="p-2 text-gray-400 hover:text-primary-500 rounded-lg transition-colors">
          <RefreshCw size={18} />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 overflow-x-auto">
        {STATUS_OPTIONS.map(s => (
          <button
            key={s.value}
            onClick={() => setFilter(s.value)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === s.value ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-4">📋</div>
          <p>暂无订单</p>
        </div>
      ) : (
        orders.map(order => {
          const StatusIcon = STATUS_ICONS[order.status];
          const nextStatus = NEXT_STATUS[order.status];
          return (
            <div key={order.id} className="card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-dark">#{order.id}</span>
                  <span className="text-sm text-gray-500">{order.username}</span>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${STATUS_STYLES[order.status]}`}>
                    <StatusIcon size={12} />
                    {STATUS_OPTIONS.find(s => s.value === order.status)?.label}
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(order.created_at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-500">桌号: <span className="font-bold text-dark">{order.table_number}</span></span>
                <span className="text-gray-500">总价: <span className="font-bold text-primary-600">¥{order.total_price}</span></span>
              </div>

              <div className="bg-gray-50 rounded-xl p-3 space-y-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} × {item.quantity}</span>
                    <span className="text-gray-500">¥{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {order.note && <div className="text-sm text-gray-400">备注: {order.note}</div>}

              <div className="flex gap-2 pt-1">
                {nextStatus && (
                  <button
                    onClick={() => updateStatus(order.id, nextStatus)}
                    className="btn-primary text-sm flex-1"
                  >
                    {nextStatus === 'preparing' ? '开始制作' : '标记完成'}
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
