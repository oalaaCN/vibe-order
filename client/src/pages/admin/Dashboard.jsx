import { useState, useEffect } from 'react';
import { api } from '../../api';
import { ShoppingBag, Clock, ChefHat, CheckCircle2, XCircle, Heart } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color, borderColor }) {
  return (
    <div className={`card p-4 flex items-center gap-3 border ${borderColor}`}>
      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-sm text-rose-400">{label}</p>
        <p className="text-xl font-bold text-dark">{value}</p>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.todayStats().then(setStats).finally(() => setLoading(false));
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
    <div className="space-y-4 animate-fadeInUp">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold gradient-text">今日概览</h1>
        <Heart size={18} className="text-rose-300 animate-heartbeat" fill="currentColor" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard icon={ShoppingBag} label="总订单" value={stats?.totalOrders || 0} color="bg-rose-50 text-rose-500" borderColor="border-rose-100" />
        <StatCard icon={Heart} label="今日营收" value={`¥${stats?.totalRevenue || 0}`} color="bg-pink-50 text-pink-500" borderColor="border-pink-100" />
        <StatCard icon={Clock} label="待处理" value={stats?.pending || 0} color="bg-amber-50 text-amber-500" borderColor="border-amber-100" />
        <StatCard icon={ChefHat} label="制作中" value={stats?.preparing || 0} color="bg-blue-50 text-blue-500" borderColor="border-blue-100" />
        <StatCard icon={CheckCircle2} label="已完成" value={stats?.completed || 0} color="bg-green-50 text-green-500" borderColor="border-green-100" />
        <StatCard icon={XCircle} label="已取消" value={stats?.cancelled || 0} color="bg-gray-50 text-gray-400" borderColor="border-gray-100" />
      </div>
      <div className="card p-6 text-center text-rose-300">
        <p className="text-sm">数据每天零点重置 💕</p>
      </div>
    </div>
  );
}
