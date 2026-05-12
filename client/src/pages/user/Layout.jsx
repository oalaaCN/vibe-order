import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { ShoppingCart, ClipboardList, LogIn, LogOut, User } from 'lucide-react';

export default function UserLayout() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-primary-600">
            <span className="text-2xl">🍜</span>
            <span>美味点餐</span>
          </Link>
          <nav className="flex items-center gap-1">
            <Link to="/orders" className={`p-2 rounded-lg transition-colors ${location.pathname === '/orders' ? 'text-primary-500 bg-primary-50' : 'text-gray-500 hover:text-primary-500'}`}>
              <ClipboardList size={20} />
            </Link>
            <Link to="/cart" className={`relative p-2 rounded-lg transition-colors ${location.pathname === '/cart' ? 'text-primary-500 bg-primary-50' : 'text-gray-500 hover:text-primary-500'}`}>
              <ShoppingCart size={20} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold animate-bounce">
                  {count}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center gap-1 ml-1">
                <span className="text-sm text-gray-500 px-2"><User size={14} className="inline mr-1" />{user.username}</span>
                <button onClick={logout} className="p-2 text-gray-400 hover:text-red-500 rounded-lg transition-colors">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="p-2 text-gray-500 hover:text-primary-500 rounded-lg transition-colors">
                <LogIn size={20} />
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
