import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  LogOut, 
  User as UserIcon, 
  Mail, 
  Lock, 
  ArrowRight 
} from 'lucide-react';

export default function App() {
  // State for authentication and user data
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  // Check for existing session on load
  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    const token = localStorage.getItem('token');
    if (token && savedName) {
      setUser({ name: savedName });
    }
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(`https://authsystem-da5f.onrender.com${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.name);
        setUser({ name: data.name });
      } else {
        alert(data.message || "Authentication failed");
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setUser(null);
  };

  // Logged In View
  if (user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-slate-100 text-center transform transition-all hover:scale-[1.01]">
          <div className="bg-indigo-600 w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3 shadow-lg shadow-indigo-200">
            <UserIcon className="text-white w-12 h-12 -rotate-3" />
          </div>
          
          <h1 className="text-4xl font-black text-slate-900 mb-2">Hello!</h1>
          <p className="text-2xl font-semibold text-indigo-600 mb-4">{user.name}</p>
          <div className="bg-indigo-50 py-2 px-4 rounded-full inline-block mb-8">
            <p className="text-sm font-bold text-indigo-700">Welcome to your dashboard</p>
          </div>

          <button 
            onClick={logout}
            className="group flex items-center justify-center w-full gap-3 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl transition-all font-bold shadow-lg shadow-red-100"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            Logout Account
          </button>

          <div className="mt-12 pt-8 border-t border-slate-100">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Contact with us</p>
            <div className="flex justify-center gap-8">
              <a href="https://github.com" target="_blank" className="text-slate-400 hover:text-slate-900 transition-colors">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="https://twitter.com" target="_blank" className="text-slate-400 hover:text-sky-500 transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Auth Form View
  return (
    <div className="min-h-screen bg-indigo-700 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl w-full max-w-lg">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-slate-500 font-medium">
            {isLogin ? 'Enter your details to stay connected' : 'Join our community today'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <UserIcon className="absolute left-4 top-4 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Full Name" 
                required
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none font-medium"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none font-medium"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
            <input 
              type="password" 
              placeholder="Password" 
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none font-medium"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-indigo-600 font-bold hover:underline underline-offset-4"
          >
            {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}