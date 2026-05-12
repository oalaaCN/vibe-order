import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, UtensilsCrossed, ClipboardList, LogOut, Heart } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/admin', icon: LayoutDashboard, label: '仪表盘', exact: true },
  { to: '/admin/menu', icon: UtensilsCrossed, label: '菜单管理' },
  { to: '/admin/orders', icon: ClipboardList, label: '订单管理' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50/50 via-white to-pink-50/50">
      {/* Top Nav */}
      <header className="glass border-b border-rose-100/50 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2 text-lg font-bold">
            <span className="text-xl">💕</span>
            <span className="gradient-text">爱心小厨</span>
            <span className="text-xs bg-gradient-to-r from-rose-100 to-pink-100 text-rose-600 px-2.5 py-0.5 rounded-full font-medium border border-rose-200/50">管理后台</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-rose-400 flex items-center gap-1">
              <Heart size={14} fill="currentColor" />
              {user?.username}
            </span>
            <button onClick={handleLogout} className="p-2 text-rose-300 hover:text-rose-500 rounded-xl transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-4 flex gap-4">
        {/* Sidebar */}
        <aside className="w-48 flex-shrink-0 hidden md:block">
          <nav className="card p-2 space-y-1 sticky top-20">
            {NAV_ITEMS.map(item => {
              const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to) && location.pathname !== '/admin';
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                    active ? 'bg-gradient-to-r from-rose-50 to-pink-50 text-rose-600 border border-rose-100/50' : 'text-rose-400 hover:bg-rose-50/50 hover:text-rose-500'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-rose-100/50 flex z-40">
          {NAV_ITEMS.map(item => {
            const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to) && location.pathname !== '/admin';
            return (
              <Link key={item.to} to={item.to} className={`flex-1 flex flex-col items-center py-2.5 text-xs transition-colors ${active ? 'text-rose-500' : 'text-rose-300'}`}>
                <item.icon size={20} />
                <span className="mt-0.5">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Main Content */}
        <main className="flex-1 min-w-0 pb-16 md:pb-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
