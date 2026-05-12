import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, UtensilsCrossed, ClipboardList, LogOut } from 'lucide-react';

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
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2 text-lg font-bold text-dark">
            <span className="text-xl">🍜</span>
            <span>美味点餐</span>
            <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-medium">管理后台</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{user?.username}</span>
            <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 rounded-lg transition-colors">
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
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50 hover:text-dark'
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
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-40">
          {NAV_ITEMS.map(item => {
            const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to) && location.pathname !== '/admin';
            return (
              <Link key={item.to} to={item.to} className={`flex-1 flex flex-col items-center py-2 text-xs ${active ? 'text-primary-600' : 'text-gray-400'}`}>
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
