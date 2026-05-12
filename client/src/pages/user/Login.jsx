import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Heart } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <div className="w-full max-w-sm animate-fadeInUp">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3 animate-heartbeat">💕</div>
          <h1 className="text-2xl font-bold gradient-text">欢迎回来~</h1>
          <p className="text-rose-300 mt-1">登录后就可以点餐啦</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          {error && <div className="text-rose-500 text-sm text-center bg-rose-50 py-2.5 rounded-2xl border border-rose-100">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">用户名</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="input-field" placeholder="请输入用户名" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">密码</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input-field" placeholder="请输入密码" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
            {loading ? <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" /> : <><Heart size={16} fill="white" /> 登录</>}
          </button>
        </form>
        <p className="text-center text-sm text-rose-300 mt-5">
          还没有账号？ <Link to="/register" className="text-rose-500 hover:text-rose-600 font-medium underline underline-offset-2">去注册 💕</Link>
        </p>
      </div>
    </div>
  );
}
