import React from 'react';
import { ShieldCheck, Mail, Calendar } from 'lucide-react';

const Profile = () => {
  return (
    <div className="py-10 max-w-2xl mx-auto">
      <div className="glass p-10 rounded-[3rem] text-center">
        <div className="w-24 h-24 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold">
          U
        </div>
        <h1 className="text-3xl font-bold mb-2">User Name</h1>
        <p className="text-slate-400 mb-8 flex items-center justify-center gap-2"><Mail size={16}/> user@example.com</p>
        
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
            <p className="text-xs text-slate-500 uppercase mb-1">Status</p>
            <p className="font-bold flex items-center gap-2 text-green-400"><ShieldCheck size={16}/> Verified</p>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
            <p className="text-xs text-slate-500 uppercase mb-1">Joined</p>
            <p className="font-bold flex items-center gap-2"><Calendar size={16}/> May 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;