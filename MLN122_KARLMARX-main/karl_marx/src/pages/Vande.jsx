// pages/Vande.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, TrendingUp, HelpCircle } from "lucide-react";
import Layout from "../components/Layout";

const Vande = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center text-center space-y-8">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <TrendingUp size={14} /> Giai cấp và đấu tranh giai cấp
        </div>

        {/* Hero Text */}
        <h1 className="text-5xl md:text-5xl font-bold bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent leading-tight">
          Nhiều người cho rằng khi xã hội bước vào kỷ nguyên công nghệ cao, “tư duy làm chủ tri thức” thay thế cho đấu tranh giai cấp kiểu cũ. Tuy nhiên, một số nhà nghiên cứu cho rằng bất bình đẳng số đang tạo ra một hình thức phân tầng mới - giữa người có quyền truy cập công nghệ và người bị bỏ lại phía sau.
        </h1>

        {/* The Quote / Context Card */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full mt-8 text-left">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-colors">
            <h3 className="text-emerald-400 font-semibold mb-2 flex items-center gap-2">
              <HelpCircle size={18} /> Gia Cấp
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
             Định nghĩa của giai cấp
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
             Nguồn gốc của giai cấp
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
            Kết cấu xã hội - giai cấp 
            </p>

          </div>

          <div className="p-6 rounded-2xl bg-emerald-900/10 border border-emerald-500/50">
            <h3 className="text-emerald-400 font-semibold mb-2">Đấu tranh giai cấp</h3>
            <h3 className="text-emerald-400 font-semibold mb-2">Đấu tranh giai cấp của giai cấp vô sản</h3>
            <p className="text-emerald-100/80 text-sm italic leading-relaxed">
              Khái niệm và tính tất yếu
            </p>
            <p className="text-emerald-100/80 text-sm italic leading-relaxed">
              Thực chất và vai trò
            </p>
            <p className="text-emerald-100/80 text-sm italic leading-relaxed">
              Hình thức và ý nghĩa hiện nay
            </p>
          </div>
        </div>

        

        {/* CTA */}
        <button
          onClick={() => navigate('/lyluan')}
          className="group mt-8 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-medium transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/20"
        >
          Phân tích  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </Layout>
  );
};

export default Vande;