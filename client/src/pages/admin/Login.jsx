import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ShieldCheck, Heart } from 'lucide-react';

export default function AdminLogin() {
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
      const user = await login(username, password);
      if (user.role !== 'admin') {
        setError('该账号没有管理员权限哦~');
        return;
      }
      navigate('/admin');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm animate-fadeInUp">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-rose-100 border border-rose-200/50">
            <ShieldCheck size={32} className="text-rose-500" />
          </div>
          <h1 className="text-2xl font-bold gradient-text">管理员登录</h1>
          <p className="text-rose-300 mt-1 flex items-center justify-center gap-1">爱心小厨管理后台 <Heart size={12} fill="currentColor" /></p>
        </div>
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          {error && <div className="text-rose-500 text-sm text-center bg-rose-50 py-2.5 rounded-2xl border border-rose-100">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">管理员账号</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="input-field" placeholder="请输入账号" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-rose-600 mb-1.5">密码</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input-field" placeholder="请输入密码" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mx-auto" /> : '登录 💕'}
          </button>
        </form>
        <p className="text-center text-xs text-rose-300 mt-4">默认管理员: admin / admin123</p>
      </div>
    </div>
  );
}
