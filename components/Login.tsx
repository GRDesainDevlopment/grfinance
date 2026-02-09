
import React, { useState, useEffect } from 'react';
import { Lock, User as UserIcon, LogIn, ShieldAlert } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedUsers = localStorage.getItem('gr_users');
    if (!savedUsers) {
      const initialAdmin: User = {
        id: 'admin-1',
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('gr_users', JSON.stringify([initialAdmin]));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const savedUsers: User[] = JSON.parse(localStorage.getItem('gr_users') || '[]');
      const user = savedUsers.find(u => u.username === username && u.password === password);

      if (user) {
        onLoginSuccess(user);
      } else {
        setError('Akses ditolak. Silakan periksa kredensial Anda.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-transparent font-['Inter'] relative overflow-hidden">
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-12 flex flex-col items-center">
            {/* Logo Brand */}
            <div className="flex items-center gap-4 mb-10 group cursor-default">
              <div className="w-20 h-20 bg-[#cc0000] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(204,0,0,0.4)] transition-all duration-500 group-hover:scale-105">
                <span className="text-white font-black italic text-3xl">GR</span>
              </div>
              <div className="flex flex-col items-start">
                <div className="text-white font-black text-4xl italic tracking-tighter leading-none">
                  GR DESAIN
                </div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.4em] mt-2">whatever you want</span>
              </div>
            </div>
            
            <p className="text-zinc-600 font-black uppercase text-[10px] tracking-[0.4em]">Secure Terminal Access</p>
        </div>

        <div className="bg-black/40 backdrop-blur-2xl border border-white/5 p-10 rounded-none shadow-2xl professional-card relative group">
          {/* subtle hover glow line */}
          <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#cc0000] group-hover:w-full transition-all duration-700"></div>
          
          <form onSubmit={handleLogin} className="space-y-8">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-5 flex items-center gap-4 text-rose-500 text-xs font-black uppercase tracking-widest animate-in slide-in-from-top-2">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-1">KREDENSIAL ID</label>
              <div className="relative">
                <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-700" />
                <input
                  type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 text-sm font-black uppercase tracking-widest bg-black/50 border-white/5 text-white outline-none focus:border-[#cc0000] transition-colors"
                  placeholder="USERNAME"
                  autoFocus
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-1">OTORISASI KUNCI</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-700" />
                <input
                  type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 text-sm font-black uppercase tracking-widest bg-black/50 border-white/5 text-white outline-none focus:border-[#cc0000] transition-colors"
                  placeholder="PASSWORD"
                />
              </div>
            </div>

            <button
              type="submit" disabled={isLoading}
              className="w-full bg-[#cc0000] hover:bg-[#990000] text-white font-black py-5 rounded-none transition-all flex items-center justify-center gap-4 active:scale-[0.98] disabled:opacity-50 shadow-[0_0_20px_rgba(204,0,0,0.3)] uppercase tracking-[0.3em] text-xs"
            >
              {isLoading ? <div className="w-5 h-5 border-4 border-white/20 border-t-white rounded-full animate-spin"></div> : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>AUTHORIZE ACCESS</span>
                </>
              )}
            </button>
          </form>
        </div>
        
        <div className="mt-12 flex flex-col items-center space-y-6">
          <div className="h-px w-20 bg-white/5"></div>
          <p className="text-center text-zinc-800 text-[9px] font-black uppercase tracking-[0.6em] hover:text-zinc-600 transition-colors cursor-default">
            © 2025 GR FINANCE SYSTEM
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
