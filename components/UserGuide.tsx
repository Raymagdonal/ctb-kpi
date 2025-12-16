import React from 'react';
import { X, LogIn, Settings, FileJson, Upload, User, MousePointer, Lock, Download, CheckCircle, ChevronRight } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const StepCard = ({ number, title, desc, icon: Icon, children }: any) => (
  <div className="flex gap-4 relative pb-8 last:pb-0">
    <div className="flex flex-col items-center">
      <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm z-10 shadow-md">
        {number}
      </div>
      <div className="w-0.5 bg-gray-200 flex-1 absolute top-8 bottom-0 -ml-[1px] last:hidden"></div>
    </div>
    <div className="flex-1 pb-4">
      <h3 className="font-bold text-black text-lg flex items-center gap-2">
        {Icon && <Icon size={20} className="text-black" />}
        {title}
      </h3>
      <p className="text-gray-600 text-sm mb-3">{desc}</p>
      
      {/* Visual Representation (Mockup) */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-inner">
        {children}
      </div>
    </div>
  </div>
);

const UserGuide: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header - Changed from Blue/White to White/Black */}
        <div className="bg-white text-black px-6 py-4 flex justify-between items-center border-b border-gray-300">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CheckCircle size={24} className="text-black" /> คู่มือขั้นตอนการใช้งาน (User Manual)
            </h2>
            <p className="text-gray-500 text-xs mt-1">ทำตามขั้นตอนง่ายๆ เพื่อการประเมินที่สมบูรณ์</p>
          </div>
          <button onClick={onClose} className="text-black hover:bg-gray-100 p-2 rounded-full transition-all">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-white">
          
          {/* Phase 1: Setup */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-black border-b-2 border-black pb-2 mb-6 uppercase tracking-wider">
              ระยะที่ 1: การเข้าสู่ระบบและเตรียมข้อมูล (Setup)
            </h2>
            
            <StepCard number="1" title="เข้าสู่ระบบ (Login)" desc="ระบุชื่อผู้ใช้งานและรหัสผ่านเพื่อเข้าใช้งาน" icon={LogIn}>
               <div className="flex flex-col gap-2 max-w-xs mx-auto bg-white p-3 rounded border shadow-sm">
                  <div className="h-8 border rounded px-2 flex items-center text-xs text-gray-400">Username</div>
                  <div className="h-8 border rounded px-2 flex items-center text-xs text-gray-400">••••••</div>
                  <div className="h-8 bg-primary rounded flex items-center justify-center text-xs text-white font-bold">เข้าสู่ระบบ</div>
               </div>
            </StepCard>

            <StepCard number="2" title="นำเข้าข้อมูลเดิม (Import)" desc="ไปที่เมนูตั้งค่า > สำรองข้อมูล > นำเข้าข้อมูล เพื่อโหลดข้อมูลเก่า (ถ้ามี)" icon={Upload}>
               <div className="flex items-center gap-2 justify-center">
                  <div className="p-2 bg-gray-200 rounded-full"><Settings size={16} className="text-black" /></div>
                  <ChevronRight size={16} className="text-gray-400" />
                  <div className="px-3 py-1 bg-gray-100 border rounded text-xs font-bold text-black">แท็บ: สำรอง/กู้คืนข้อมูล</div>
                  <ChevronRight size={16} className="text-gray-400" />
                  <div className="px-3 py-1 bg-amber-500 text-white rounded text-xs font-bold flex items-center gap-1">
                     <Upload size={12} /> นำเข้าข้อมูล (.json)
                  </div>
               </div>
            </StepCard>
          </div>

          {/* Phase 2: Evaluation */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-black border-b-2 border-black pb-2 mb-6 uppercase tracking-wider">
              ระยะที่ 2: การประเมินผล (Evaluation Process)
            </h2>

            <StepCard number="3" title="เลือกพนักงาน (Select Employee)" desc="เลือกแผนก และ ชื่อพนักงานที่ต้องการประเมิน" icon={User}>
               <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  <div>
                    <span className="text-[10px] font-bold text-black">แผนก</span>
                    <div className="h-8 border rounded bg-white flex items-center justify-between px-2 text-xs text-black">
                        ฝ่ายสำนักงาน <ChevronRight className="rotate-90" size={12} />
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-black">ชื่อ-นามสกุล</span>
                    <div className="h-8 border rounded bg-white flex items-center justify-between px-2 text-xs text-black">
                        นาย สมชาย ใจดี <ChevronRight className="rotate-90" size={12} />
                    </div>
                  </div>
               </div>
            </StepCard>

            <StepCard number="4" title="ลงคะแนนประเมิน (Scoring)" desc="ให้คะแนนส่วนที่ 1 (KPI) และ ส่วนที่ 2 (Competencies) โดยเลือกคะแนน 1-5" icon={MousePointer}>
               <div className="bg-white border rounded p-3 max-w-sm mx-auto">
                  <div className="text-xs font-bold mb-2 text-black">1. ความสำเร็จของงาน (Work Achievement)</div>
                  <div className="flex justify-end gap-1">
                     <div className="w-6 h-6 rounded border flex items-center justify-center text-xs text-gray-300">1</div>
                     <div className="w-6 h-6 rounded border flex items-center justify-center text-xs text-gray-300">2</div>
                     <div className="w-6 h-6 rounded border flex items-center justify-center text-xs text-gray-300">3</div>
                     <div className="w-6 h-6 rounded bg-blue-600 text-white border-blue-600 flex items-center justify-center text-xs font-bold shadow-sm transform scale-110">4</div>
                     <div className="w-6 h-6 rounded border flex items-center justify-center text-xs text-gray-300">5</div>
                  </div>
               </div>
            </StepCard>

            <StepCard number="5" title="บันทึกการขาด/ลา (Attendance)" desc="กรอกจำนวนวันที่ ลา/สาย/ขาด ในส่วนที่ 3 ระบบจะหักคะแนนอัตโนมัติ" icon={FileJson}>
               <div className="flex justify-center items-center gap-4 bg-white p-2 rounded border max-w-xs mx-auto">
                  <div className="text-xs text-black">ลาป่วย</div>
                  <div className="w-12 h-8 border rounded bg-gray-50 flex items-center justify-center font-mono font-bold text-black">2</div>
                  <div className="text-xs text-red-500 font-bold">-2 คะแนน</div>
               </div>
            </StepCard>

            <StepCard number="6" title="สรุปความคิดเห็น (Feedback)" desc="พิมพ์จุดแข็ง/จุดอ่อน ในส่วนที่ 4 และกดปุ่มล็อคคะแนนเมื่อเสร็จสิ้น" icon={Lock}>
               <div className="space-y-2 max-w-sm mx-auto">
                  <div className="h-16 border rounded bg-white p-2 text-xs text-gray-400 italic">
                     พิมพ์ความคิดเห็นที่นี่...
                  </div>
                  <div className="flex justify-end">
                     <div className="px-3 py-1 bg-white border border-gray-300 rounded text-xs text-gray-600 flex items-center gap-1 font-bold">
                        <Lock size={10} /> ล็อคคะแนน
                     </div>
                  </div>
               </div>
            </StepCard>
          </div>

          {/* Phase 3: Export */}
          <div>
            <h2 className="text-lg font-bold text-black border-b-2 border-black pb-2 mb-6 uppercase tracking-wider">
              ระยะที่ 3: การบันทึกและส่งออก (Save & Export)
            </h2>
            
            <StepCard number="7" title="ส่งออกข้อมูล (Export)" desc="สำคัญมาก! เมื่อประเมินครบทุกคนแล้ว ให้ไปที่ตั้งค่า > สำรองข้อมูล > ส่งออกข้อมูล เพื่อเก็บไฟล์ไว้" icon={Download}>
               <div className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded border border-blue-100 text-center">
                  <p className="text-xs text-gray-600 mb-2">ป้องกันข้อมูลหาย ด้วยการ Export ไฟล์เก็บไว้เสมอ</p>
                  <div className="px-4 py-2 bg-blue-600 text-white rounded shadow-md text-sm font-bold flex items-center gap-2 animate-bounce">
                     <Download size={16} /> ดาวน์โหลดไฟล์ (.json)
                  </div>
               </div>
            </StepCard>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-center">
          <button 
            onClick={onClose}
            className="px-8 py-2 bg-black text-white font-bold rounded-lg shadow hover:bg-gray-800 transition-colors"
          >
            เข้าใจแล้ว เริ่มใช้งาน
          </button>
        </div>

      </div>
    </div>
  );
};

export default UserGuide;
