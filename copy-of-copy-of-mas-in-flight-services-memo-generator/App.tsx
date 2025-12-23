
import React, { useState } from 'react';
import { MemoData } from './types';
import { INITIAL_MEMO_DATA, COLORS } from './constants';
import MemoForm from './components/MemoForm';
import MemoPreview from './components/MemoPreview';
import { Download, Printer, Share2, Info } from 'lucide-react';

const App: React.FC = () => {
  const [memoData, setMemoData] = useState<MemoData>(INITIAL_MEMO_DATA);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="bg-white border-b sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
               <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
               </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">In-Flight Services</h1>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Memo Generator Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold text-sm shadow-sm"
            >
              <Printer className="w-4 h-4" />
              GENERATE & PRINT
            </button>
            <div className="h-8 w-[1px] bg-gray-200"></div>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Form Column */}
          <div className="space-y-6 no-print">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Draft Your Memo</h2>
                <p className="text-sm text-gray-500">Fill in the information below to update the preview.</p>
              </div>
              <div className="flex gap-2">
                 <span className="flex items-center gap-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                   LIVE PREVIEW
                 </span>
              </div>
            </div>

            <MemoForm 
              data={memoData} 
              onChange={setMemoData} 
            />

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-4">
               <Info className="w-6 h-6 text-blue-500 shrink-0" />
               <div className="text-xs text-blue-700 leading-relaxed">
                 <p className="font-bold mb-1">Airlines Branding Standards</p>
                 <p>This template follows the official Malaysia Airlines communication guidelines (v2.4). Please ensure all "Internal Use" markings are maintained and the REF format follows the department's latest indexing system.</p>
               </div>
            </div>
          </div>

          {/* Preview Column */}
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center justify-between mb-4 no-print">
               <h2 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                 <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                 Final Document View
               </h2>
               <div className="text-[10px] font-bold text-gray-400">A4 STANDARD (210 × 297mm)</div>
            </div>
            
            <div className="origin-top scale-[0.85] xl:scale-100 transition-transform">
              <MemoPreview data={memoData} />
            </div>
          </div>
        </div>
      </main>

      {/* Print Footer */}
      <footer className="mt-20 pb-10 text-center text-gray-400 text-xs no-print">
        <p>© 2024 In-Flight Services Department. All rights reserved.</p>
        <p>Malaysia Airlines Berhad</p>
      </footer>
    </div>
  );
};

export default App;
