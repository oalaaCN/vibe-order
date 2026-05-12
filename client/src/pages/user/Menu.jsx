import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { Plus, Minus, ShoppingCart, ChefHat } from 'lucide-react';

const FOOD_EMOJIS = ['🍲', '🥘', '🍜', '🥗', '🍚', '🥤', '🍖', '🍗', '🥩', '🍳', '🥢', '🍱', '🍛', '🍝', '🥣', '☕'];

function getEmoji(name, idx) {
  // Deterministic emoji based on name
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = ((hash << 5) - hash) + name.charCodeAt(i);
  return FOOD_EMOJIS[Math.abs(hash) % FOOD_EMOJIS.length];
}

function MenuItemCard({ item, quantity, onAdd, onRemove }) {
  return (
    <div className="card group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
            {getEmoji(item.name)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-dark truncate">{item.name}</h3>
            <p className="text-sm text-gray-400 mt-0.5 line-clamp-2">{item.description}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-primary-600 font-bold text-lg">¥{item.price}</span>
              <div className="flex items-center gap-2">
                {quantity > 0 ? (
                  <>
                    <button onClick={onRemove} className="w-7 h-7 rounded-full bg-gray-100 hover:bg-primary-100 flex items-center justify-center text-gray-600 hover:text-primary-600 transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center font-bold text-sm">{quantity}</span>
                    <button onClick={onAdd} className="w-7 h-7 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center text-white transition-colors">
                      <Plus size={14} />
                    </button>
                  </>
                ) : (
                  <button onClick={onAdd} className="w-8 h-8 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-200 transition-all active:scale-90">
                    <Plus size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const { items: cartItems, addItem, removeItem, updateQuantity, total, count } = useCart();
  const { user } = useAuth();
  const categoryRefs = useRef({});

  useEffect(() => {
    api.getMenu().then(data => {
      setMenu(data);
      if (data.length) setActiveCategory(data[0].id);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const getCartQty = (itemId) => cartItems.find(i => i.menu_item_id === itemId)?.quantity || 0;

  const scrollToCategory = (catId) => {
    setActiveCategory(catId);
    categoryRefs.current[catId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!menu.length) {
    return (
      <div className="text-center py-20 text-gray-400">
        <ChefHat size={48} className="mx-auto mb-4 opacity-50" />
        <p className="text-lg">菜单正在准备中...</p>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Category Tabs */}
      <div className="sticky top-14 z-30 bg-cream/90 backdrop-blur-sm border-b border-gray-100">
        <div className="flex gap-1 px-4 py-2 overflow-x-auto scrollbar-hide">
          {menu.map(cat => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-200'
                  : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 pt-2 space-y-6">
        {menu.map(cat => (
          <section key={cat.id} ref={el => categoryRefs.current[cat.id] = el}>
            <h2 className="text-lg font-bold text-dark mb-3 flex items-center gap-2">
              <span className="w-1 h-5 bg-primary-500 rounded-full" />
              {cat.name}
            </h2>
            <div className="grid gap-3">
              {cat.items.map(item => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  quantity={getCartQty(item.id)}
                  onAdd={() => addItem(item)}
                  onRemove={() => {
                    const qty = getCartQty(item.id);
                    if (qty <= 1) removeItem(item.id);
                    else updateQuantity(item.id, qty - 1);
                  }}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Floating Cart Bar */}
      {count > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
          <div className="max-w-4xl mx-auto">
            <Link to={user ? '/cart' : '/login'} className="flex items-center justify-between bg-dark hover:bg-gray-800 text-white rounded-2xl px-5 py-3.5 shadow-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingCart size={22} />
                  <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">{count}</span>
                </div>
                <span className="font-medium">去结算</span>
              </div>
              <span className="text-xl font-bold">¥{total.toFixed(2)}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
