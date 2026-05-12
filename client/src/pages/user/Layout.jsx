import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { Heart, ClipboardList, LogIn, LogOut, User } from 'lucide-react';
import FloatingHearts from '../../components/FloatingHearts';

export default function UserLayout() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const location = useLocation();

  return (
    <div className="min-h-screen relative">
      <FloatingHearts />

      {/* Header */}
      <header className="glass sticky top-0 z-40 border-b border-rose-100/50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="text-2xl animate-heartbeat inline-block">💕</span>
            <span className="gradient-text text-xl">爱心小厨</span>
          </Link>
          <nav className="flex items-center gap-1">
            <Link to="/orders" className={`p-2.5 rounded-xl transition-all duration-300 ${location.pathname === '/orders' ? 'text-rose-500 bg-rose-50' : 'text-rose-400 hover:text-rose-500 hover:bg-rose-50/50'}`}>
              <ClipboardList size={20} />
            </Link>
            <Link to="/cart" className={`relative p-2.5 rounded-xl transition-all duration-300 ${location.pathname === '/cart' ? 'text-rose-500 bg-rose-50' : 'text-rose-400 hover:text-rose-500 hover:bg-rose-50/50'}`}>
              <Heart size={20} fill={count > 0 ? 'currentColor' : 'none'} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md shadow-rose-200 animate-bounce">
                  {count}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center gap-1 ml-1">
                <span className="text-sm text-rose-400 px-2 flex items-center gap-1">
                  <User size={14} />
                  {user.username}
                </span>
                <button onClick={logout} className="p-2 text-rose-300 hover:text-rose-500 rounded-xl transition-colors">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="p-2.5 text-rose-400 hover:text-rose-500 rounded-xl transition-colors">
                <LogIn size={20} />
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto relative z-10">
        <Outlet />
      </main>
    </div>
  );
}
