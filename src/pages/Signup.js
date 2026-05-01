import React, { useState } from 'react';
import { Mail, Lock, User, LogIn, Sparkles } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';

const Signup = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      navigate('/dashboard');
    } catch (error) {
      alert("Registration Failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center animate-fade-in">
      <div className="glass p-10 rounded-[2.5rem] w-full max-w-md border-purple-500/20 relative overflow-hidden">
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-purple-500/10 rounded-2xl mb-4">
            <User className="text-purple-400" size={32} />
          </div>
          <h1 className="text-3xl font-bold gradient-text uppercase">Create Account</h1>
          <p className="text-slate-400 mt-2">Join the AI Resume Revolution</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-400 transition" size={20} />
            <input 
              type="email" required placeholder="Email Address" 
              className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/50 transition"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-400 transition" size={20} />
            <input 
              type="password" required placeholder="Create Password" 
              className="w-full bg-slate-950/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/50 transition"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl font-bold transition shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2"
          >
            {loading ? "Creating..." : "Register Now"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-slate-500">Already have an account? </span>
          <Link to="/" className="text-purple-400 font-bold hover:underline">Login Here</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;