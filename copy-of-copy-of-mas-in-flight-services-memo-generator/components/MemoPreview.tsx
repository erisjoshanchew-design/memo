
import React from 'react';
import { MemoData, Section, TableRow } from '../types';
import { COLORS } from '../constants';

interface MemoPreviewProps {
  data: MemoData;
}

const MemoPreview: React.FC<MemoPreviewProps> = ({ data }) => {
  return (
    <div className="memo-container bg-white p-8 md:p-12 shadow-2xl mx-auto w-full max-w-[210mm] min-h-[297mm] flex flex-col text-[11pt] text-gray-900 border border-gray-200">
      <style>
        {`
          .memo-body p {
            text-align: justify;
            text-justify: inter-word;
          }
          @media print {
            .memo-container {
              box-shadow: none !important;
              border: none !important;
              padding: 10mm !important;
            }
          }
        `}
      </style>

      {/* Header Info */}
      <div className="flex justify-between items-start mb-2 text-[8pt] text-gray-500 uppercase italic font-bold">
        <span>Internal Use</span>
      </div>

      {/* Title Box */}
      <div className="border-[3.5px] border-black p-4 flex justify-between items-center mb-6 h-24">
        <h1 className="text-3xl font-black italic tracking-tighter leading-none">IN-FLIGHT SERVICES MEMO</h1>
        <div className="flex items-center justify-end h-full max-w-[200px]">
          {data.logoUrl ? (
            <img 
              src={data.logoUrl} 
              alt="Logo" 
              className="max-h-16 w-auto object-contain" 
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          ) : (
             <div className="text-xs font-bold text-gray-300">LOGO INSERTED HERE</div>
          )}
        </div>
      </div>

      {/* Metadata Table */}
      <div className="grid grid-cols-12 border-t-[1.5px] border-black text-[9pt] uppercase">
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center">TO</div>
        <div className="col-span-10 border-b border-l border-r border-black p-2 flex items-center font-medium">{data.to}</div>
        
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center">FROM</div>
        <div className="col-span-10 border-b border-l border-r border-black p-2 flex items-center font-medium">{data.from}</div>
        
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center">REF</div>
        <div className="col-span-10 border-b border-l border-r border-black p-2 flex items-center font-medium">{data.ref}</div>
        
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center">DATE</div>
        <div className="col-span-10 border-b border-l border-r border-black p-2 flex items-center font-medium">{data.date}</div>
        
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center text-[8pt]">EFFECTIVE</div>
        <div className="col-span-4 border-b border-l border-black p-2 flex items-center font-medium">{data.effective}</div>
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center text-[8pt]">VALIDITY</div>
        <div className="col-span-4 border-b border-l border-r border-black p-2 flex items-center font-medium">{data.validity}</div>
        
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center text-[8pt]">CATEGORY</div>
        <div className="col-span-4 border-b border-l border-black p-2 flex items-center font-medium">{data.category}</div>
        <div className="col-span-2 border-b border-l border-black p-2 font-black bg-gray-50 flex items-center text-[8pt]">LEVEL</div>
        <div className="col-span-4 border-b border-l border-r border-black p-2 flex items-center font-medium">{data.level}</div>
      </div>

      {/* Subject */}
      <div className="mt-6 flex items-stretch gap-4 uppercase font-bold text-[10pt]">
        <div className="border border-black px-2 py-2 min-w-[100px] flex items-center justify-center bg-gray-50">SUBJECT</div>
        <div className="border border-black px-4 py-2 flex-1 flex items-center tracking-tight leading-tight">{data.subject}</div>
      </div>

      {/* Body */}
      <div className="mt-8 memo-font memo-body leading-[1.6] text-[10.5pt]">
        <p className="mb-6 font-medium">{data.salutation}</p>
        <p className="mb-6">{data.introText}</p>

        <div className="space-y-6">
          {data.sections.map((section, idx) => (
            <div key={section.id} className="flex gap-4">
              <span className="font-bold min-w-[20px]">{idx + 1}.</span>
              <div className="flex-1">
                {section.type === 'text' && (
                  <p>{section.content}</p>
                )}
                {section.type === 'table' && section.tableData && (
                  <div className="mt-4 mb-6 overflow-hidden border border-black max-w-[600px] mx-auto">
                    <table className="w-full text-[9pt] uppercase text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-100 border-b border-black">
                          <th className="p-3 border-r border-black font-black w-1/2">DAYS</th>
                          <th className="p-3 font-black w-1/2">TIME</th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.tableData.map((row, ridx) => (
                          <tr key={ridx} className="border-b border-black last:border-0">
                            <td className="p-3 border-r border-black whitespace-pre-wrap leading-tight">{row.days}</td>
                            <td className="p-3 whitespace-pre-wrap leading-tight">{row.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Highlights */}
        {data.highlights.length > 0 && (
          <div className="mt-8 pt-4 border-t border-gray-100">
            <h2 className="font-black uppercase mb-4 text-[10pt]">HIGHLIGHT</h2>
            {data.highlights.map((highlight, idx) => (
              <div key={highlight.id} className="mb-4">
                <div className="flex gap-4">
                  <span className="font-bold">{idx + 1}.</span>
                  <div className="flex-1">
                    <p className="font-bold mb-1">{highlight.title}</p>
                    <div className="ml-0 whitespace-pre-wrap text-[10pt]">
                      {highlight.content}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Tables */}
      <div className="mt-auto pt-10 text-[9pt] uppercase">
        <div className="grid grid-cols-12 border-t-[1.5px] border-black">
          <div className="col-span-12 border-b border-l border-r border-black bg-gray-50 p-1.5 font-black text-[8pt]">INSTRUCTIONS</div>
          <div className="col-span-12 border-b border-l border-r border-black p-2 min-h-[24px] font-medium">{data.instructions}</div>
          
          <div className="col-span-12 border-b border-l border-r border-black bg-gray-50 p-1.5 font-black text-[8pt]">MANUAL INCORPORATION</div>
          <div className="col-span-12 border-b border-l border-r border-black p-2 min-h-[24px] font-medium">{data.manualIncorporation}</div>
          
          <div className="col-span-12 border-b border-l border-r border-black bg-gray-50 p-1.5 font-black text-[8pt]">ISSUED BY</div>
          <div className="col-span-12 border-b border-l border-r border-black p-4 min-h-[100px]">
            <p className="font-black text-[11pt] mb-1">{data.issuedBy}</p>
            <p className="whitespace-pre-wrap text-gray-700 italic font-bold">{data.issuedByTitle}</p>
            <p className="mt-6 text-[8.5pt] normal-case italic text-gray-500">(No signature is necessary if issued via e-mail / posted on the bulletin board)</p>
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-6 pt-2 border-t border-gray-300 flex justify-between text-[7.5pt] text-gray-500 font-black uppercase">
        <span>{data.ref}</span>
        <span>INTERNAL CIRCULATION ONLY</span>
        <span>PAGE 1</span>
      </div>
    </div>
  );
};

export default MemoPreview;
