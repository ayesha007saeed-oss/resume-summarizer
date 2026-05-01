import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Templates = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const templates = [
    { id: 'modern', name: 'Modern', desc: 'Clean and professional' },
    { id: 'minimalist', name: 'Minimalist', desc: 'Simple and elegant' },
    { id: 'creative', name: 'Creative', desc: 'Bold and unique' }
  ];

  const handleSelect = (templateId) => {
    setSelected(templateId);
    // Chota sa delay taake user ko blue border nazar aye selection ka
    setTimeout(() => {
      navigate('/editor', { state: { template: templateId } });
    }, 400);
  };

  return (
    <div className="py-10 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black mb-4">Choose Your Style</h1>
        <p className="text-slate-400">Select a template to instantly change your resume look.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {templates.map((tpl) => (
          <div 
            key={tpl.id}
            onClick={() => handleSelect(tpl.id)}
            className={`group cursor-pointer p-1 rounded-[2.5rem] transition-all duration-500 ${
              selected === tpl.id 
              ? 'bg-gradient-to-br from-blue-500 to-purple-600 scale-[1.02] shadow-2xl shadow-blue-500/20' 
              : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            <div className="bg-slate-950 rounded-[2.3rem] p-6 h-full border border-white/5">
              {/* Preview Box */}
              <div className={`h-80 rounded-3xl mb-6 flex items-center justify-center text-xs font-black tracking-[0.2em] transition-all duration-500 ${
                selected === tpl.id ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-900 text-slate-600'
              }`}>
                {tpl.id.toUpperCase()} PREVIEW
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold">{tpl.name}</h3>
                  <p className="text-sm text-slate-500">{tpl.desc}</p>
                </div>
                {selected === tpl.id && (
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-bounce">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// YE LINE SAB SE ZAROORI HAI:
export default Templates;