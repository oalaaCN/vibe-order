import { useState, useEffect } from 'react';
import { api } from '../../api';
import { ShoppingBag, Clock, ChefHat, CheckCircle2, XCircle, DollarSign } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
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
    return <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-dark">今日概览</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard icon={ShoppingBag} label="总订单" value={stats?.totalOrders || 0} color="bg-primary-100 text-primary-600" />
        <StatCard icon={DollarSign} label="今日营收" value={`¥${stats?.totalRevenue || 0}`} color="bg-green-100 text-green-600" />
        <StatCard icon={Clock} label="待处理" value={stats?.pending || 0} color="bg-yellow-100 text-yellow-600" />
        <StatCard icon={ChefHat} label="制作中" value={stats?.preparing || 0} color="bg-blue-100 text-blue-600" />
        <StatCard icon={CheckCircle2} label="已完成" value={stats?.completed || 0} color="bg-emerald-100 text-emerald-600" />
        <StatCard icon={XCircle} label="已取消" value={stats?.cancelled || 0} color="bg-red-100 text-red-600" />
      </div>
      <div className="card p-6 text-center text-gray-400">
        <p className="text-sm">数据每天零点重置</p>
      </div>
    </div>
  );
}
