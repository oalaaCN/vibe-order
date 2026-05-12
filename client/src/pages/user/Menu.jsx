import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { Plus, Minus, Heart, Sparkles } from 'lucide-react';

const FOOD_EMOJIS = ['🍲', '🥘', '🍜', '🥗', '🍚', '🥤', '🍖', '🍗', '🥩', '🍳', '🥢', '🍱', '🍛', '🍝', '🥣', '☕'];
const LOVE_DECORATIONS = ['💕', '💗', '💖', '✨', '🌸', '💝', '🩷'];

function getEmoji(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = ((hash << 5) - hash) + name.charCodeAt(i);
  return FOOD_EMOJIS[Math.abs(hash) % FOOD_EMOJIS.length];
}

function LoveTag({ text }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs bg-rose-50 text-rose-500 px-2 py-0.5 rounded-full border border-rose-100">
      <span className="text-[10px]">💕</span>
      {text}
    </span>
  );
}

function MenuItemCard({ item, quantity, onAdd, onRemove, index }) {
  return (
    <div className="card-hover animate-fadeInUp" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner">
            {getEmoji(item.name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-dark truncate">{item.name}</h3>
              {item.price <= 15 && <LoveTag text="超值" />}
            </div>
            <p className="text-sm text-rose-300 mt-0.5 line-clamp-2">{item.description || '用心制作的美味~'}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="gradient-text font-bold text-lg">¥{item.price}</span>
              <div className="flex items-center gap-2">
                {quantity > 0 ? (
                  <>
                    <button onClick={onRemove} className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition-all duration-200 active:scale-90">
                      <Minus size={14} />
                    </button>
                    <span className="w-7 text-center font-bold text-rose-600 text-lg">{quantity}</span>
                    <button onClick={onAdd} className="w-8 h-8 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-200 transition-all duration-200 active:scale-90">
                      <Plus size={14} />
                    </button>
                  </>
                ) : (
                  <button onClick={onAdd} className="w-9 h-9 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-200 transition-all duration-300 active:scale-90 hover:scale-110">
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
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="text-5xl animate-heartbeat">💕</div>
        <p className="text-rose-400 font-medium">正在准备美味~</p>
      </div>
    );
  }

  if (!menu.length) {
    return (
      <div className="text-center py-20 text-rose-300">
        <div className="text-6xl mb-4">🌸</div>
        <p className="text-lg font-medium">菜单正在精心准备中...</p>
        <p className="text-sm mt-2 text-rose-200">马上就好哦~</p>
      </div>
    );
  }

  return (
    <div className="pb-28">
      {/* Hero Banner */}
      <div className="px-4 pt-4 pb-2">
        <div className="card bg-gradient-to-r from-rose-50 to-pink-50 border-rose-100 p-5 text-center relative overflow-hidden">
          <div className="absolute top-2 left-4 text-2xl opacity-30 animate-float">💕</div>
          <div className="absolute top-3 right-6 text-xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>✨</div>
          <div className="absolute bottom-2 left-1/4 text-lg opacity-20 animate-float" style={{ animationDelay: '0.5s' }}>🌸</div>
          <h1 className="gradient-text text-2xl font-bold mb-1">今天想吃什么呀？</h1>
          <p className="text-rose-300 text-sm">为你精心准备的每一道菜 💕</p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-16 z-30 glass border-b border-rose-100/30">
        <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
          {menu.map(cat => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md shadow-rose-200'
                  : 'bg-white/60 text-rose-400 hover:bg-rose-50 hover:text-rose-500 border border-rose-100/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 pt-3 space-y-6">
        {menu.map((cat, catIdx) => (
          <section key={cat.id} ref={el => categoryRefs.current[cat.id] = el} className="scroll-mt-28">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">✨</span>
              <h2 className="text-lg font-bold text-dark">{cat.name}</h2>
              <span className="text-rose-200 text-sm">·</span>
              <span className="text-rose-300 text-sm">{cat.items.length}道菜</span>
            </div>
            <div className="grid gap-3">
              {cat.items.map((item, idx) => (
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
                  index={catIdx * 3 + idx}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Love message at bottom */}
      <div className="text-center py-8 px-4">
        <p className="text-rose-200 text-sm">— 每一道菜都是满满的爱 💕 —</p>
      </div>

      {/* Floating Cart Bar */}
      {count > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
          <div className="max-w-4xl mx-auto">
            <Link to={user ? '/cart' : '/login'} className="flex items-center justify-between bg-gradient-to-r from-rose-400 via-pink-400 to-rose-400 hover:from-rose-500 hover:via-pink-500 hover:to-rose-500 text-white rounded-2xl px-6 py-4 shadow-2xl shadow-rose-300/50 transition-all duration-300 hover:shadow-rose-400/50">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Heart size={22} fill="white" />
                  <span className="absolute -top-2 -right-2 bg-white text-rose-500 text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold shadow">{count}</span>
                </div>
                <div>
                  <span className="font-bold text-lg">去下单</span>
                  <span className="text-white/80 text-sm ml-2">选好了~</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">¥{total.toFixed(2)}</span>
                <span className="text-xl">💕</span>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
