// pages/Nhanxet.jsx
import React from "react";
import Layout from "../components/Layout";
import { Quote } from "lucide-react";

const Nhanxet = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-4xl mx-auto text-center px-4">
        <h2 className="text-3xl font-bold text-emerald-400 mb-8">Nhận xét tổng quát</h2>
        
        <div className="bg-[#151515] p-8 rounded-2xl border border-white/5 relative">
          <Quote className="absolute top-4 left-4 text-emerald-800 opacity-50" size={40} />
          
          <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-medium mb-6">
            Việc ân xá không phải ngẫu nhiên, mà là <span className="text-emerald-400">biểu hiện sinh động</span> của Chủ nghĩa tư bản độc quyền Nhà nước.
          </p>

          <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-400 mt-8 pt-8 border-t border-white/5">
            <div>
              <span className="block text-emerald-500 font-bold mb-1">Kinh tế</span>
              Phụ thuộc vào tập đoàn lớn.
            </div>
            <div>
              <span className="block text-emerald-500 font-bold mb-1">Chính trị</span>
              Hòa quyện với sức mạnh tài chính.
            </div>
            <div>
              <span className="block text-rose-500 font-bold mb-1">Mâu thuẫn</span>
              Xã hội hóa sx vs Chiếm hữu tư nhân.
            </div>
          </div>
        </div>

        <div className="mt-12 text-slate-500 text-sm">
          Cảm ơn thầy và các bạn chú ý lằng nghe phần thuyết trình.
          Chúng mình chuyển qua phần minigame
        </div>
      </div>
    </Layout>
  );
};

export default Nhanxet;