import React, { useState } from 'react';
import { getAISuggestion } from '../aiConfig'; // Bilkul sahi naam
import { Sparkles, Wand2, ClipboardCheck, Layout } from 'lucide-react';

const AIToolbox = () => {
  const [jobDesc, setJobDesc] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const generateCoverLetter = async () => {
    if (!jobDesc) return alert("Please paste a job description first!");
    
    setLoading(true);
    try {
      // AI ko instruction dena
      const prompt = `Write a short, professional, and high-impact cover letter for the following job description: ${jobDesc}. Keep it concise.`;
      
      // Gemini API call
      const response = await getAISuggestion(prompt); 
      setResult(response); 
    } catch (error) {
      console.error("AI Error:", error);
      alert("AI is not responding. Please check your API Key in the .env file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold gradient-text uppercase tracking-tighter">AI Career Toolbox</h1>
        <p className="text-slate-400 mt-2 font-light">Generate professional content instantly with Gemini AI.</p>
      </div>

      {/* Grid Layout: Left for Input, Right for Result */}
      <div className="grid md:grid-cols-2 gap-8 items-start">
        
        {/* LEFT BOX: Input Section */}
        <div className="glass p-8 rounded-[2.5rem] border-purple-500/20 shadow-2xl">
          <h2 className="flex items-center gap-2 text-lg font-semibold mb-5 text-purple-300">
            <Layout size={20} /> Job Description
          </h2>
          <textarea 
            className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-5 min-h-[220px] outline-none focus:ring-2 focus:ring-purple-500/50 transition mb-6 text-slate-200 placeholder:text-slate-600"
            placeholder="Paste the job description from LinkedIn/Indeed here..."
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
          />
          <button 
            onClick={generateCoverLetter}
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
              loading ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/40'
            }`}
          >
            {loading ? <Wand2 className="animate-spin" /> : <Sparkles size={18} />}
            {loading ? "AI is Thinking..." : "Generate Cover Letter"}
          </button>
        </div>

        {/* RIGHT BOX: Result Section */}
        <div className="glass p-8 rounded-[2.5rem] border-blue-500/20 bg-blue-600/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Sparkles size={80} />
          </div>

          <h2 className="flex items-center gap-2 text-lg font-semibold mb-5 text-blue-300">
            <ClipboardCheck size={20} /> AI Generated Result
          </h2>
          
          <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-6 min-h-[280px] max-h-[400px] overflow-y-auto text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-serif italic">
            {result ? result : (
              <div className="flex flex-col items-center justify-center h-full mt-10 text-slate-600">
                <Sparkles size={40} className="mb-2 opacity-20" />
                <p>Input a job description and click generate to see the magic!</p>
              </div>
            )}
          </div>

          {result && (
            <div className="mt-6 flex justify-between items-center">
              <button 
                onClick={() => {navigator.clipboard.writeText(result); alert("Copied to clipboard!");}}
                className="text-blue-400 hover:text-white text-xs font-bold transition uppercase tracking-widest px-4 py-2 border border-blue-400/20 rounded-lg hover:bg-blue-400/10"
              >
                Copy Content
              </button>
              <span className="text-[10px] text-slate-500 uppercase">Powered by Gemini Pro</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AIToolbox;