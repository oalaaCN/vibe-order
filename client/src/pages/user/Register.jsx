import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('两次输入的密码不一致哦~');
      return;
    }
    setLoading(true);
    try {
      await register(username, password);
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
          <div className="text-6xl mb-3">✨</div>
          <h1 className="text-2xl font-bold gradient-text">创建账号</h1>
          <p className="text-rose-300 mt-1">注册后开始美食之旅 💕</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          {error && <div className="text-rose-500 text-sm text-center bg-rose-50 py-2.5 rounded-2xl border border-rose-100">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">用户名</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="input-field" placeholder="至少2个字符" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">密码</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input-field" placeholder="至少4个字符" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">确认密码</label>
            <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} className="input-field" placeholder="再次输入密码" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
            {loading ? <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" /> : <><Sparkles size={16} /> 注册</>}
          </button>
        </form>
        <p className="text-center text-sm text-rose-300 mt-5">
          已有账号？ <Link to="/login" className="text-rose-500 hover:text-rose-600 font-medium underline underline-offset-2">去登录 💕</Link>
        </p>
      </div>
    </div>
  );
}
