// pages/Tacdong.jsx
import React from "react";
import Layout from "../components/Layout";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Tacdong = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-white mb-10">Tác động hai mặt của sự kết hợp nhà nước – tư bản</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Positives */}
          <div className="p-6 rounded-2xl bg-emerald-900/10 border border-emerald-500/20">
            <h3 className="text-xl font-bold text-emerald-400 mb-6 flex items-center gap-2">
              <CheckCircle2 /> Tác động tích cực
            </h3>
            <ul className="space-y-4">
              {[
                "Khôi phục nhanh niềm tin thị trường.",
                "Ổn định chuỗi sản xuất – xuất khẩu.",
                "Thu hút và thúc đẩy đầu tư lớn.",
                "Góp phần giữ vị thế cạnh tranh của Hàn Quốc trên thị trường toàn cầu."
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-300 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Negatives */}
          <div className="p-6 rounded-2xl bg-rose-900/10 border border-rose-500/20">
            <h3 className="text-xl font-bold text-rose-400 mb-6 flex items-center gap-2">
              <AlertTriangle /> Tác động tiêu cực
            </h3>
            <div className="space-y-6">
              {[
                { t: "Gia tăng bất công xã hội" },
                { t: "Củng cố độc quyền" },
                { t: "Biến dạng lợi ích quốc gia" }
              ].map((item, i) => (
                <div key={i}>
                  <li key={i} className="flex gap-3 text-slate-300 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"/>
                    {item.t}
                  </li>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-8">
          <button onClick={() => navigate('/nhanxet')} className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
            Tiếp tục: {" "}Kết luận <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </Layout >
  );
};

export default Tacdong;