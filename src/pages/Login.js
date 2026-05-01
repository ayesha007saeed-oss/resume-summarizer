import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebaseConfig'; // Rasta (path) confirm karein
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Firebase Real Authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      navigate('/dashboard');
   // handleLogin function ke catch block mein ye likhein:
} catch (error) {
  console.error("Auth Error:", error.code);
  // English Notification
  alert("Invalid Email or Password! Please try again."); 
} finally {
  setLoading(false);
}
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center animate-fade-in">
      <div className="glass p-10 rounded-[2.5rem] w-full max-w-md border-blue-500/20 relative overflow-hidden">
        
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-blue-500/10 rounded-2xl mb-4">
            <Sparkles className="text-blue-400" size={32} />
          </div>
          <h1 className="text-3xl font-bold gradient-text uppercase tracking-tight">Login Now</h1>
          <p className="text-slate-400 mt-2">Access your AI-powered workspace</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition" size={20} />
            <input 
              type="email" required placeholder="Email Address" 
              className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500/50 transition"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition" size={20} />
            <input 
              type={showPass ? "text" : "password"} required placeholder="Password" 
              className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-4 pl-12 pr-12 outline-none focus:ring-2 focus:ring-blue-500/50 transition"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button 
              type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 ${loading ? 'bg-slate-700' : 'bg-blue-600 hover:bg-blue-500'} text-white rounded-2xl font-bold transition shadow-lg shadow-blue-900/40 flex items-center justify-center gap-2`}
          >
            <LogIn size={20} /> {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm border-t border-white/5 pt-6">
          <span className="text-slate-500">Need a professional account? </span>
          <Link to="/signup" className="text-blue-400 font-bold hover:underline underline-offset-4">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;