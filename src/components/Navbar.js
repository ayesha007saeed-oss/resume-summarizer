import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, PenTool, Sparkles, User, Award, LogOut, Home } from 'lucide-react';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();
  if (!user) return null;

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass h-16 flex items-center justify-between px-8 border-b border-white/10">
      <Link to="/dashboard" className="text-xl gradient-text flex items-center gap-2">
        <Sparkles className="text-blue-400 animate-pulse" /> ResumeAI Pro
      </Link>
      
      <div className="hidden md:flex gap-8 items-center text-sm font-medium">
        <Link to="/dashboard" className="flex items-center gap-2 hover:text-blue-400 transition"><Home size={16}/> Dashboard</Link>
        <Link to="/editor" className="flex items-center gap-2 hover:text-blue-400 transition"><PenTool size={16}/> Builder</Link>
        <Link to="/templates" className="flex items-center gap-2 hover:text-blue-400 transition"><Layout size={16}/> Templates</Link>
        <Link to="/ai-toolbox" className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"><Sparkles size={16}/> AI Tools</Link>
        <Link to="/certificate" className="flex items-center gap-2 hover:text-blue-400 transition"><Award size={16}/> Awards</Link>
      </div>

      <div className="flex gap-4 items-center">
        <Link to="/profile" className="p-2 glass rounded-full hover:border-blue-500 transition"><User size={18}/></Link>
        <button onClick={handleLogout} className="text-red-400 hover:text-red-300 transition"><LogOut size={18}/></button>
      </div>
    </nav>
  );
};
export default Navbar;