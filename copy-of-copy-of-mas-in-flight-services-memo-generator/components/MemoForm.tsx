
import React, { useState } from 'react';
import { MemoData, Section, HighlightItem, TableRow } from '../types';
import { Plus, Trash2, Sparkles, Image as ImageIcon } from 'lucide-react';
import { optimizeMemoContent } from '../services/geminiService';

interface MemoFormProps {
  data: MemoData;
  onChange: (data: MemoData) => void;
}

const MemoForm: React.FC<MemoFormProps> = ({ data, onChange }) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [activeTab, setActiveTab] = useState<'meta' | 'content' | 'footer'>('meta');

  const updateField = (field: keyof MemoData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addSection = (type: Section['type']) => {
    const newSection: Section = {
      id: Date.now().toString(),
      type,
      content: '',
      tableData: type === 'table' ? [{ days: '', time: '' }] : undefined
    };
    updateField('sections', [...data.sections, newSection]);
  };

  const removeSection = (id: string) => {
    updateField('sections', data.sections.filter(s => s.id !== id));
  };

  const handleOptimize = async () => {
    setIsOptimizing(true);
    try {
      const result = await optimizeMemoContent(data);
      const parsed = JSON.parse(result);
      onChange({ ...data, subject: parsed.subject, introText: parsed.intro });
    } catch (e) {
      alert("AI Optimization failed. Check your API key or connection.");
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      <div className="flex border-b">
        {(['meta', 'content', 'footer'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-sm font-bold transition-colors uppercase tracking-widest ${
              activeTab === tab 
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' 
                : 'text-gray-400 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6 max-h-[75vh] overflow-y-auto">
        {activeTab === 'meta' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase mb-1 flex items-center gap-2">
                <ImageIcon className="w-3 h-3" />
                LOGO PNG URL
              </label>
              <input
                type="text"
                placeholder="https://example.com/logo.png"
                value={data.logoUrl}
                onChange={(e) => updateField('logoUrl', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">TO</label>
                <input
                  type="text"
                  value={data.to}
                  onChange={(e) => updateField('to', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">FROM</label>
                <input
                  type="text"
                  value={data.from}
                  onChange={(e) => updateField('from', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">REF NUMBER</label>
                <input
                  type="text"
                  value={data.ref}
                  onChange={(e) => updateField('ref', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">ISSUE DATE</label>
                <input
                  type="text"
                  value={data.date}
                  onChange={(e) => updateField('date', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">EFFECTIVE DATE</label>
                <input
                  type="text"
                  value={data.effective}
                  onChange={(e) => updateField('effective', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">VALIDITY DATE</label>
                <input
                  type="text"
                  value={data.validity}
                  onChange={(e) => updateField('validity', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">CATEGORY</label>
                <select
                  value={data.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="COMPLIANCE">COMPLIANCE</option>
                  <option value="INFORMATION">INFORMATION</option>
                  <option value="SAFETY">SAFETY</option>
                  <option value="OPERATIONAL">OPERATIONAL</option>
                  <option value="GROOMING">GROOMING</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">URGENCY LEVEL</label>
                <select
                  value={data.level}
                  onChange={(e) => updateField('level', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="URGENT">URGENT</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] font-black text-gray-500 uppercase">SUBJECT LINE</label>
                <button
                  onClick={handleOptimize}
                  disabled={isOptimizing}
                  className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 disabled:opacity-50"
                >
                  <Sparkles className="w-3 h-3" />
                  {isOptimizing ? 'POLISHING...' : 'AI ENHANCE'}
                </button>
              </div>
              <textarea
                value={data.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                rows={2}
                className="w-full border rounded px-3 py-2 text-sm font-bold uppercase focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">SALUTATION</label>
              <input
                type="text"
                value={data.salutation}
                onChange={(e) => updateField('salutation', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">INTRODUCTORY PARAGRAPH</label>
              <textarea
                value={data.introText}
                onChange={(e) => updateField('introText', e.target.value)}
                rows={3}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black text-gray-500 uppercase">MAIN SECTIONS (NUMBERED)</label>
              {data.sections.map((section, idx) => (
                <div key={section.id} className="relative p-4 border rounded-lg bg-gray-50 group">
                  <button
                    onClick={() => removeSection(section.id)}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex gap-4 items-start">
                    <span className="font-bold text-gray-400 mt-2">{idx + 1}.</span>
                    <div className="flex-1 space-y-3">
                      {section.type === 'text' && (
                        <textarea
                          placeholder="Type paragraph content..."
                          value={section.content}
                          onChange={(e) => {
                            const newSections = [...data.sections];
                            newSections[idx].content = e.target.value;
                            updateField('sections', newSections);
                          }}
                          className="w-full border rounded px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none min-h-[80px]"
                        />
                      )}
                      {section.type === 'table' && (
                        <div className="space-y-2">
                           {section.tableData?.map((row, ridx) => (
                             <div key={ridx} className="flex gap-2">
                               <textarea
                                 placeholder="Days/Date"
                                 value={row.days}
                                 rows={2}
                                 onChange={(e) => {
                                   const newSections = [...data.sections];
                                   if (newSections[idx].tableData) {
                                     newSections[idx].tableData[ridx].days = e.target.value;
                                     updateField('sections', newSections);
                                   }
                                 }}
                                 className="w-1/2 border rounded px-2 py-1 text-xs resize-none bg-white uppercase"
                               />
                               <textarea
                                 placeholder="Time/Duty"
                                 value={row.time}
                                 rows={2}
                                 onChange={(e) => {
                                   const newSections = [...data.sections];
                                   if (newSections[idx].tableData) {
                                     newSections[idx].tableData[ridx].time = e.target.value;
                                     updateField('sections', newSections);
                                   }
                                 }}
                                 className="w-1/2 border rounded px-2 py-1 text-xs resize-none bg-white uppercase"
                               />
                               <button 
                                 onClick={() => {
                                   const newSections = [...data.sections];
                                   newSections[idx].tableData?.splice(ridx, 1);
                                   updateField('sections', newSections);
                                 }}
                                 className="text-red-400 p-1 hover:text-red-600"
                               >
                                 <Trash2 className="w-3 h-3" />
                               </button>
                             </div>
                           ))}
                           <button
                             onClick={() => {
                               const newSections = [...data.sections];
                               newSections[idx].tableData?.push({ days: '', time: '' });
                               updateField('sections', newSections);
                             }}
                             className="text-[10px] text-blue-600 font-black hover:underline tracking-widest"
                           >
                             + ADD TABLE ROW
                           </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => addSection('text')}
                  className="py-2 border-2 border-dashed border-gray-300 rounded-lg text-xs font-black text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors uppercase tracking-widest"
                >
                  + TEXT BLOCK
                </button>
                <button
                  onClick={() => addSection('table')}
                  className="py-2 border-2 border-dashed border-gray-300 rounded-lg text-xs font-black text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors uppercase tracking-widest"
                >
                  + TABLE BLOCK
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black text-gray-500 uppercase">ADDITIONAL HIGHLIGHTS</label>
              {data.highlights.map((h, idx) => (
                <div key={h.id} className="p-4 border rounded-lg bg-yellow-50/30 space-y-2 relative group">
                   <button
                    onClick={() => updateField('highlights', data.highlights.filter(hi => hi.id !== h.id))}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <input
                    placeholder="Point Title (e.g., Mandatory Documents)"
                    value={h.title}
                    onChange={(e) => {
                      const newH = [...data.highlights];
                      newH[idx].title = e.target.value;
                      updateField('highlights', newH);
                    }}
                    className="w-full border rounded px-3 py-1 text-sm font-bold bg-white"
                  />
                  <textarea
                    placeholder="Full description..."
                    value={h.content}
                    onChange={(e) => {
                      const newH = [...data.highlights];
                      newH[idx].content = e.target.value;
                      updateField('highlights', newH);
                    }}
                    rows={2}
                    className="w-full border rounded px-3 py-1 text-xs bg-white"
                  />
                </div>
              ))}
              <button
                onClick={() => updateField('highlights', [...data.highlights, { id: Date.now().toString(), title: '', content: '' }])}
                className="w-full py-2 border-2 border-dashed border-yellow-200 rounded-lg text-xs font-black text-yellow-700 hover:bg-yellow-50 transition-colors uppercase tracking-widest"
              >
                + NEW HIGHLIGHT
              </button>
            </div>
          </div>
        )}

        {activeTab === 'footer' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">INSTRUCTIONS</label>
              <textarea
                value={data.instructions}
                onChange={(e) => updateField('instructions', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">CCPM INCORPORATION</label>
              <input
                type="text"
                value={data.manualIncorporation}
                onChange={(e) => updateField('manualIncorporation', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">ISSUED BY (NAME)</label>
                <input
                  type="text"
                  value={data.issuedBy}
                  onChange={(e) => updateField('issuedBy', e.target.value)}
                  className="w-full border rounded px-3 py-2 text-sm font-black focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">DESIGNATION</label>
                <textarea
                  value={data.issuedByTitle}
                  onChange={(e) => updateField('issuedByTitle', e.target.value)}
                  rows={2}
                  className="w-full border rounded px-3 py-2 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemoForm;
