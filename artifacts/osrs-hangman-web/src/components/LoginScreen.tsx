import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export function LoginScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') await login(username, password);
      else await register(username, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center p-4 bg-[#0d0a06]" style={{ backgroundImage: 'radial-gradient(circle at center, #1a120b 0%, #0d0a06 100%)' }}>
      <div className="w-full max-w-sm osrs-panel p-1 shadow-2xl">
        <div className="bg-[#150d06] border border-[#3a1e08] p-8">
          <div className="text-center mb-8">
            <div className="text-3xl font-bold text-[#ffd700] tracking-widest uppercase mb-1">OSRS</div>
            <div className="text-xl text-[#c8a96e] tracking-wider uppercase">Hangman</div>
            <div className="mt-3 h-px bg-gradient-to-r from-transparent via-[#8b6914] to-transparent" />
          </div>

          <div className="flex mb-6 border border-[#3a1e08]">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm uppercase tracking-wider font-bold transition-colors ${mode === 'login' ? 'bg-[#2a1a08] text-[#ffd700]' : 'bg-[#150d06] text-[#8b6914] hover:text-[#c8a96e]'}`}
            >Login</button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-sm uppercase tracking-wider font-bold transition-colors ${mode === 'register' ? 'bg-[#2a1a08] text-[#ffd700]' : 'bg-[#150d06] text-[#8b6914] hover:text-[#c8a96e]'}`}
            >Register</button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs text-[#8b6914] uppercase tracking-wider mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
                className="w-full bg-[#0d0a06] border border-[#3a1e08] text-[#c8a96e] px-3 py-2 text-sm font-sans focus:outline-none focus:border-[#8b6914] placeholder-[#3a1e08]"
                placeholder="Enter username"
                maxLength={20}
              />
            </div>
            <div>
              <label className="block text-xs text-[#8b6914] uppercase tracking-wider mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="w-full bg-[#0d0a06] border border-[#3a1e08] text-[#c8a96e] px-3 py-2 text-sm font-sans focus:outline-none focus:border-[#8b6914] placeholder-[#3a1e08]"
                placeholder="Enter password"
              />
            </div>

            {error && (
              <div className="text-red-500 text-xs text-center border border-red-900 bg-red-950/30 p-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !username || !password}
              className="osrs-button py-3 text-sm font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
