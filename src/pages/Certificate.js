import React, { useRef } from 'react';
import { Download, ArrowLeft, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Certificate = ({ resumeData }) => {
  const certRef = useRef();

  // Certificate download karne ka function
  const downloadCertificate = () => {
    const input = certRef.current;
    html2canvas(input, { scale: 3 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4'); // 'l' for landscape orientation
      pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
      pdf.save(`${resumeData?.personal?.name || 'User'}_Certificate.pdf`);
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] p-8 flex flex-col items-center">
      {/* Navigation Bar */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-10 glass p-4 rounded-2xl border border-white/5">
        <Link to="/editor" className="flex items-center gap-2 text-slate-400 hover:text-white transition">
          <ArrowLeft size={18} /> Back to Editor
        </Link>
        <button 
          onClick={downloadCertificate} 
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition shadow-lg shadow-blue-500/20"
        >
          <Download size={18} /> Download Certificate
        </button>
      </div>

      {/* 🏆 Certificate Design (Auto-filled) */}
      <div 
        ref={certRef}
        className="bg-white w-[842px] h-[595px] p-12 border-[20px] border-slate-100 relative flex flex-col items-center justify-center text-slate-900 shadow-2xl"
      >
        {/* Decorative Borders */}
        <div className="absolute inset-4 border-2 border-blue-900 pointer-events-none"></div>
        
        <Award size={80} className="text-blue-900 mb-6" />
        
        <h1 className="text-5xl font-serif font-black tracking-widest text-blue-900 mb-2">CERTIFICATE</h1>
        <p className="text-lg tracking-[0.3em] font-bold text-slate-400 mb-12 uppercase">Of Completion</p>
        
        <p className="text-xl italic font-serif text-slate-500 mb-4">This is to certify that</p>
        
        {/* Auto-filled Name Section */}
        <div className="w-[80%] border-b-2 border-slate-900 mb-6">
          <h2 className="text-4xl font-black text-center py-2 uppercase font-serif tracking-tight">
            {resumeData?.personal?.name || "Your Full Name"}
          </h2>
        </div>
        
        <p className="text-lg text-center max-w-lg leading-relaxed text-slate-600">
          has successfully completed their professional profile and generated a high-quality resume using 
          <span className="font-bold text-blue-900"> ResumeAI Pro</span>.
        </p>
        
        <div className="mt-16 flex justify-between w-full px-20">
          <div className="text-center">
            <div className="w-40 border-b border-slate-400 mb-2"></div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Issue Date</p>
            <p className="text-xs font-bold">{new Date().toLocaleDateString()}</p>
          </div>
          <div className="text-center">
            <div className="w-40 border-b border-slate-400 mb-2 italic font-serif">ResumeAI Team</div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Official Seal</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;