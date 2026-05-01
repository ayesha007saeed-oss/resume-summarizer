import React, { useState, useRef } from 'react';
import { db } from "../firebaseConfig"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore"; 
import { getAISuggestion } from "../aiConfig";
import { Helmet } from "react-helmet"; 
import { Download, ArrowLeft, Plus, Trash2, Briefcase, GraduationCap, User, Mail, MapPin, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Editor = () => {
  const resumeRef = useRef();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [resumeData, setResumeData] = useState({
    personal: { name: 'AYESHA', title: 'Frontend Developer', email: 'admin@gmail.com', phone: '0300-1234567', address: 'Karachi, Pakistan' },
    summary: '',
    education: [{ school: 'DHA SUFFA', degree: 'BSCS', year: '2026' }],
    experience: [{ company: '', role: '', duration: '', desc: '' }],
    skills: ['React.js', 'Firebase', 'Tailwind CSS'],
    projects: [{ title: '', desc: '' }]
  });

  // --- 🛠️ FIRESTORE SAVE LOGIC (Now with English Alerts) ---
  const saveToFirestore = async () => {
    setSaving(true);
    try {
      await addDoc(collection(db, "resumes"), {
        ...resumeData,
        createdAt: serverTimestamp(),
      });
      // Notification updated to English
      alert("Resume Saved Successfully! You can now view it on your Dashboard."); 
      navigate("/dashboard");
    } catch (error) {
      console.error("Error saving document: ", error);
      // Notification updated to English
      alert("Save failed! Please ensure your Firestore Database is set to Test Mode."); 
    } finally {
      setSaving(false);
    }
  };

  // --- 🛠️ LOGIC HANDLERS ---
  const handleInputChange = (section, field, value) => {
    setResumeData({ ...resumeData, [section]: { ...resumeData[section], [field]: value } });
  };

  const handleArrayChange = (index, section, field, value) => {
    const newList = [...resumeData[section]];
    if (field) {
      newList[index][field] = value;
    } else {
      newList[index] = value;
    }
    setResumeData({ ...resumeData, [section]: newList });
  };

  const addItem = (section, template) => {
    setResumeData({ ...resumeData, [section]: [...resumeData[section], template] });
  };

  const removeItem = (section, index) => {
    setResumeData({ ...resumeData, [section]: resumeData[section].filter((_, i) => i !== index) });
  };

  // --- ✨ AI & EXPORT ---
  const handleAISuggest = async () => {
    setLoading(true);
    try {
      const prompt = `Write only a professional 2-line summary for a ${resumeData.personal.title}. Do not include quotes or intro text.`;
      const s = await getAISuggestion(prompt);
      const cleanSummary = s.replace(/Here's.*? summary: /gi, '').replace(/Here is.*? summary: /gi, '').replace(/"/g, '').replace(/\*\*.*?\*\*/g, '').trim();
      setResumeData({...resumeData, summary: cleanSummary});
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };

  const exportPDF = () => {
    const input = resumeRef.current;
    html2canvas(input, { scale: 3, useCORS: true }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      pdf.save(`${resumeData.personal.name || 'Resume'}.pdf`);
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans">
      <Helmet>
        <title>{resumeData.personal.name} | Professional Resume</title>
        <meta name="description" content={`View ${resumeData.personal.name}'s professional profile created on ResumeAI Pro.`} />
      </Helmet>

      <nav className="sticky top-0 z-[100] border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl px-8 py-4 flex justify-between items-center">
        <Link to="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition-all">
          <ArrowLeft size={18} /> <span>Dashboard</span>
        </Link>
        <div className="flex gap-4">
          <button onClick={saveToFirestore} disabled={saving} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all border border-white/5">
            <Save size={18} /> {saving ? "Saving..." : "Save Progress"}
          </button>
          <button onClick={exportPDF} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20">
            <Download size={18} /> Export PDF
          </button>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 p-8">
        
        <div className="lg:col-span-5 space-y-6 overflow-y-auto max-h-[85vh] pr-4 custom-scrollbar">
          
          <section className="glass p-6 rounded-3xl border border-white/5 space-y-4">
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest flex items-center gap-2"><User size={14}/> Personal</h3>
            <div className="grid grid-cols-2 gap-3">
              <input value={resumeData.personal.name} className="input-style" placeholder="Full Name" onChange={(e)=>handleInputChange('personal', 'name', e.target.value)} />
              <input value={resumeData.personal.title} className="input-style" placeholder="Job Title" onChange={(e)=>handleInputChange('personal', 'title', e.target.value)} />
              <input value={resumeData.personal.email} className="input-style" placeholder="Email" onChange={(e)=>handleInputChange('personal', 'email', e.target.value)} />
              <input value={resumeData.personal.address} className="input-style" placeholder="Location" onChange={(e)=>handleInputChange('personal', 'address', e.target.value)} />
            </div>
          </section>

          <section className="glass p-6 rounded-3xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-purple-400 uppercase tracking-widest">Summary</h3>
              <button onClick={handleAISuggest} className="text-[10px] font-bold bg-purple-500/10 text-purple-400 px-3 py-1.5 rounded-lg hover:bg-purple-500/20 transition-all">
                {loading ? "Crafting..." : "✨ AI Suggest"}
              </button>
            </div>
            <textarea value={resumeData.summary} className="input-style w-full h-28 resize-none text-sm" placeholder="Write yourself or use AI..." onChange={(e)=>setResumeData({...resumeData, summary: e.target.value})} />
          </section>

          <section className="glass p-6 rounded-3xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-green-400 uppercase tracking-widest flex items-center gap-2"><GraduationCap size={14} className="text-green-400"/> Education</h3>
              <button onClick={()=>addItem('education', {school:'', degree:'', year:''})} className="p-1.5 bg-white/5 rounded-lg hover:bg-green-400/10 text-green-400"><Plus size={16}/></button>
            </div>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl relative space-y-3 group grid grid-cols-2 gap-3">
                <input placeholder="School/University" className="input-style col-span-2" value={edu.school} onChange={(e)=>handleArrayChange(i, 'education', 'school', e.target.value)} />
                <input placeholder="Degree" className="input-style" value={edu.degree} onChange={(e)=>handleArrayChange(i, 'education', 'degree', e.target.value)} />
                <input placeholder="Year" className="input-style" value={edu.year} onChange={(e)=>handleArrayChange(i, 'education', 'year', e.target.value)} />
                <button onClick={()=>removeItem('education', i)} className="absolute -right-2 -top-2 bg-red-500 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"><Trash2 size={14}/></button>
              </div>
            ))}
          </section>

          <section className="glass p-6 rounded-3xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-orange-400 uppercase tracking-widest flex items-center gap-2"><Briefcase size={14}/> Experience</h3>
              <button onClick={()=>addItem('experience', {company:'', role:'', duration:'', desc:''})} className="p-1.5 bg-white/5 rounded-lg hover:bg-white/10 text-orange-400"><Plus size={16}/></button>
            </div>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl relative space-y-3 group grid grid-cols-2 gap-3">
                <input placeholder="Company" className="input-style" value={exp.company} onChange={(e)=>handleArrayChange(i, 'experience', 'company', e.target.value)} />
                <input placeholder="Duration" className="input-style" value={exp.duration} onChange={(e)=>handleArrayChange(i, 'experience', 'duration', e.target.value)} />
                <input placeholder="Role" className="input-style col-span-2" value={exp.role} onChange={(e)=>handleArrayChange(i, 'experience', 'role', e.target.value)} />
                <textarea placeholder="Description" className="input-style h-24 text-xs col-span-2 resize-none" value={exp.desc} onChange={(e)=>handleArrayChange(i, 'experience', 'desc', e.target.value)} />
                <button onClick={()=>removeItem('experience', i)} className="absolute -right-2 -top-2 bg-red-500 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"><Trash2 size={14}/></button>
              </div>
            ))}
          </section>

          <section className="glass p-6 rounded-3xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-yellow-400 uppercase tracking-widest">Technical Skills</h3>
              <button onClick={()=>addItem('skills', '')} className="text-yellow-400"><Plus size={18}/></button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {resumeData.skills.map((s, i) => (
                <div key={i} className="flex gap-2 group">
                  <input value={s} className="input-style" placeholder="Skill" onChange={(e)=>handleArrayChange(i, 'skills', null, e.target.value)} />
                  <button onClick={()=>removeItem('skills', i)} className="text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={14}/></button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT: PREVIEW (Visual Paper) */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="sticky top-24 w-full">
            <div ref={resumeRef} className="bg-white text-slate-900 w-full min-h-[1050px] shadow-2xl flex font-serif">
              <div className="w-[30%] bg-slate-100 p-8 border-r border-slate-200">
                <h1 className="text-2xl font-black text-blue-900 leading-tight mb-2 tracking-tighter uppercase">{resumeData.personal.name}</h1>
                <p className="text-[10px] font-bold text-blue-600 tracking-widest uppercase mb-10">{resumeData.personal.title}</p>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 tracking-[0.2em] mb-3 border-b border-slate-200 pb-1 uppercase">CONTACT</h4>
                    <p className="text-[10px] font-medium break-all mb-1 flex items-center gap-2"><Mail size={10}/> {resumeData.personal.email}</p>
                    <p className="text-[10px] font-medium flex items-center gap-2"><MapPin size={10}/> {resumeData.personal.address}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 tracking-[0.2em] mb-3 border-b border-slate-200 pb-1 uppercase">Skills</h4>
                    <div className="flex flex-col gap-2">
                      {resumeData.skills.map((s, i) => <p key={i} className="text-[11px] font-bold text-slate-700 leading-none">• {s}</p>)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-[70%] p-12">
                <div className="mb-10">
                  <h4 className="text-[11px] font-black text-blue-900 tracking-[0.2em] mb-4 pb-1 border-b-2 border-blue-900 w-fit uppercase">Profile</h4>
                  <p className="text-[11px] leading-relaxed text-justify text-slate-700">{resumeData.summary || "Click 'AI Suggest' to build your story..."}</p>
                </div>
                <div className="mb-10">
                  <h4 className="text-[11px] font-black text-blue-900 tracking-[0.2em] mb-4 pb-1 border-b-2 border-blue-900 w-fit uppercase">Work Experience</h4>
                  {resumeData.experience.map((exp, i) => (
                    <div key={i} className="mb-6">
                      <div className="flex justify-between items-baseline">
                        <p className="text-[12px] font-bold text-slate-800 uppercase tracking-tight">{exp.role || "Job Role"}</p>
                        <p className="text-[9px] font-bold text-slate-400">{exp.duration}</p>
                      </div>
                      <p className="text-[11px] text-blue-700 font-bold mb-1 uppercase">{exp.company || "Company Name"}</p>
                      <p className="text-[10px] text-slate-600 leading-snug italic text-justify">{exp.desc}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-blue-900 tracking-[0.2em] mb-4 pb-1 border-b-2 border-blue-900 w-fit uppercase">Education</h4>
                  {resumeData.education.map((edu, i) => (
                    <div key={i} className="mb-4">
                      <p className="text-[11px] font-bold text-slate-800 tracking-tight uppercase">{edu.degree}</p>
                      <p className="text-[10px] text-blue-700 font-medium uppercase">{edu.school} | {edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Editor;