import React, { useEffect, useState } from 'react';
import { db } from "../firebaseConfig";
import { collection, query, getDocs, deleteDoc, doc, addDoc, serverTimestamp } from "firebase/firestore";
import { Plus, Edit3, Copy, Trash2, FileText, Layout, Sparkles } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 1. Fetch Resumes from Firestore
  const fetchResumes = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "resumes"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setResumes(data);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchResumes(); }, []);

  // 2. Duplicate Logic
  const handleDuplicate = async (resume) => {
    const { id, ...data } = resume;
    try {
      await addDoc(collection(db, "resumes"), {
        ...data,
        personal: { ...data.personal, name: `${data.personal.name} (Copy)` },
        createdAt: serverTimestamp()
      });
      fetchResumes();
    } catch (e) { console.error(e); }
  };

  // 3. Delete Logic
  const handleDelete = async (id) => {
    if (window.confirm("deleted")) {
      await deleteDoc(doc(db, "resumes", id));
      fetchResumes();
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 p-8">
      {/* Welcome Header */}
      <header className="max-w-7xl mx-auto flex justify-between items-end mb-12">
        <div>
          <h1 className="text-5xl font-black text-white mb-2 tracking-tight selection:bg-blue-500">Welcome Back!</h1>
          <p className="text-slate-400 font-medium">Manage your AI-crafted resumes and career documents.</p>
        </div>
        <Link to="/editor" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
          <Plus size={20} /> Create New Resume
        </Link>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Stats/Tools (Attractive Sidebar) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass p-8 rounded-[2.5rem] border border-white/5 bg-gradient-to-br from-blue-600/10 to-transparent">
            <div className="bg-blue-600/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles className="text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">AI Optimization</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">Use our AI Toolbox to generate professional summaries instantly.</p>
            <Link to="/ai-toolbox" className="text-blue-400 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Try AI Tools <Plus size={16} />
            </Link>
          </div>

          <div className="glass p-8 rounded-[2.5rem] border border-white/5">
             <h3 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-4">Quick Stats</h3>
             <div className="flex justify-between items-end">
                <span className="text-4xl font-black text-white">{resumes.length}</span>
                <span className="text-slate-500 text-xs font-bold pb-1">Total Resumes</span>
             </div>
          </div>
        </div>

        {/* Right: Resume List (The "Live" Grid) */}
        <div className="lg:col-span-8">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6 px-2">Your Saved Resumes</h3>
          
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 glass rounded-[2.5rem] border border-white/5 animate-pulse">
              <p className="text-slate-500 font-bold">Loading your career journey...</p>
            </div>
          ) : resumes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resumes.map((resume) => (
                <div key={resume.id} className="group glass p-6 rounded-[2rem] border border-white/5 hover:border-blue-500/30 transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-white/5 p-4 rounded-2xl text-blue-400">
                      <FileText size={28} />
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => handleDuplicate(resume)} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400" title="Duplicate"><Copy size={16}/></button>
                      <button onClick={() => handleDelete(resume.id)} className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all" title="Delete"><Trash2 size={16}/></button>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">{resume.personal?.name || "Untitled Resume"}</h4>
                  <p className="text-xs text-slate-500 font-medium mb-6 uppercase tracking-wider">{resume.personal?.title || "No Title Set"}</p>
                  
                  <button 
                    onClick={() => navigate(`/editor/${resume.id}`)}
                    className="w-full bg-white/5 group-hover:bg-blue-600 group-hover:text-white py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Edit3 size={16} /> Edit Resume
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass rounded-[2.5rem] border border-dashed border-white/10">
              <p className="text-slate-500 mb-4">No resumes found. Start your journey today!</p>
              <Link to="/editor" className="text-blue-400 font-bold underline">Create your first resume</Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;